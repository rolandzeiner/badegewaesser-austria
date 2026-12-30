"""Sensor platform."""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass
from datetime import datetime
from typing import Any

from homeassistant.components.sensor import (
    SensorDeviceClass,
    SensorEntity,
    SensorEntityDescription,
    SensorStateClass,
)
from homeassistant.const import (
    ATTR_LATITUDE,
    ATTR_LONGITUDE,
    UnitOfLength,
    UnitOfTemperature,
)
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback
from homeassistant.helpers.typing import StateType
from homeassistant.util import dt as dt_util

from . import BadegewaesserConfigEntry
from .api import BathingSite
from .const import RATING_STATES
from .entity import BadegewaesserEntity

# The coordinator is domain-wide and fetches once for every entry, so there is
# nothing here to serialise.
PARALLEL_UPDATES = 0


@dataclass(frozen=True, kw_only=True)
class BadegewaesserSensorDescription(SensorEntityDescription):
    """A sensor described by how it reads a bathing water."""

    value_fn: Callable[[BathingSite], StateType | datetime]
    attrs_fn: Callable[[BathingSite], dict[str, Any]] | None = None
    # Unit strings that upstream declares per site rather than us hardcoding.
    unit_fn: Callable[[BathingSite], str | None] | None = None


def _latest_temperature(site: BathingSite) -> float | None:
    sample = site.latest_sample
    return sample.water_temperature if sample else None


def _latest_e_coli(site: BathingSite) -> int | None:
    sample = site.latest_sample
    return sample.e_coli if sample else None


def _latest_enterococci(site: BathingSite) -> int | None:
    sample = site.latest_sample
    return sample.enterococci if sample else None


def _latest_secchi(site: BathingSite) -> float | None:
    sample = site.latest_sample
    return sample.secchi_depth if sample else None


def _latest_sample_time(site: BathingSite) -> datetime | None:
    """Midnight local time on the sampling day.

    Upstream gives a calendar date with no clock time, so any time-of-day
    here would be invented. Midnight is the conventional stand-in and keeps
    the value a real `timestamp`, which is what lets a dashboard render "vor
    3 Wochen" without the integration having to recompute an age.
    """
    sample = site.latest_sample
    return dt_util.start_of_local_day(sample.sampled_on) if sample else None


def _detection_attrs(below: bool) -> Callable[[BathingSite], dict[str, Any]]:
    """Expose whether the published count is a limit rather than a reading."""

    def _attrs(site: BathingSite) -> dict[str, Any]:
        sample = site.latest_sample
        if sample is None:
            return {}
        flag = sample.enterococci_below_limit if below else sample.e_coli_below_limit
        # The state carries the detection limit, not a measured count, when
        # this is true — "<15", not "15". Publishing the number without the
        # flag would overstate contamination at sites that are actually clean,
        # which is 901 of 1362 live E. coli samples.
        return {"below_detection_limit": flag}

    return _attrs


def _quality_state(site: BathingSite) -> str | None:
    """The annual class as a named state rather than a bare letter.

    HA enum states double as translation keys and hassfest enforces
    `[a-z0-9-_]+` on those, so "A" cannot be the state. Naming the class is
    the better answer anyway — "excellent" means something to a reader who has
    never opened the Bathing Water Directive. The letter stays available as
    the `rating_class` attribute.
    """
    return None if site.rating is None else RATING_STATES.get(site.rating)


def _quality_attrs(site: BathingSite) -> dict[str, Any]:
    """Which year the classification is for, and anything unclassifiable."""
    attrs: dict[str, Any] = {
        "rating_year": site.rating_year,
        # The AGES notation, for anyone who reads their publications.
        "rating_class": site.rating,
    }
    if site.rating_raw != site.rating:
        # Upstream carried a letter outside A-D. It is not published as a
        # rating, but discarding it would hide evidence rather than handle it.
        attrs["rating_raw"] = site.rating_raw
        attrs["rating_raw_year"] = site.rating_raw_year
    return attrs


def _season_series(site: BathingSite) -> dict[str, Any]:
    """The season's samples, oldest first, for the card's season track.

    Lives on the temperature sensor because the series it carries is a series
    of temperatures; the other readings ride along so the card can label a
    hovered point without binding to five more entities.

    Excluded from the recorder (see `_unrecorded_attributes`). It is bounded —
    4 to 9 samples per site per season, measured — so this is not about size
    but about meaning: a history of a list-of-samples attribute answers no
    question anybody asks, while the individual readings already have their
    own recorded entities.
    """
    return {
        "season_samples": [
            {
                "date": sample.sampled_on.isoformat(),
                "water_temperature": sample.water_temperature,
                "e_coli": sample.e_coli,
                "e_coli_below_limit": sample.e_coli_below_limit,
                "enterococci": sample.enterococci,
                "enterococci_below_limit": sample.enterococci_below_limit,
                "secchi_depth": sample.secchi_depth,
                "assessment": sample.assessment,
            }
            # Oldest first: the track reads left to right, and reversing in
            # the card would mean every consumer reversing it again.
            for sample in reversed(site.samples)
        ]
    }


def _position(site: BathingSite) -> dict[str, Any]:
    """Where the bathing water is, for maps and for the card's map link.

    On the temperature sensor only. HA's Map dashboard is a map card with
    `show_all`, which draws every entity carrying `latitude` and `longitude`,
    so the pair on all eight entities would stack eight markers on each lake.
    One marker per lake, opening the reading people look for first.

    Nothing at all without a position: an absent pair keeps the site off the
    map, where (0, 0) would put it in the Gulf of Guinea.
    """
    if site.latitude is None or site.longitude is None:
        return {}
    return {ATTR_LATITUDE: site.latitude, ATTR_LONGITUDE: site.longitude}


def _temperature_attrs(site: BathingSite) -> dict[str, Any]:
    """The season series and the bathing water's position."""
    return {**_season_series(site), **_position(site)}


def _sample_attrs(site: BathingSite) -> dict[str, Any]:
    """The per-sample assessment that rides with the newest reading.

    Published as the raw integer, because the available sources disagree about
    what it means and none of them is AGES documentation. The live document
    holds 1 (1282x), 2 (73x) and 3 (7x), and no 4. The AGES page of a site
    shows three categories per measurement, "Ausgezeichnete", "Gute" and
    "Mangelhafte Badegewässerqualität"; a third-party tutorial
    (zeitwesentech.com) says "1=Ausgezeichnet, 4=Baden verboten", so
    four. Putting it into words would mean picking a side.

    Note what is NOT here: a "days since sampling" attribute. It would derive
    from today's date, and this coordinator only writes state when the
    document changes — which out of season it never does. The attribute would
    silently freeze at whatever it was in September. The timestamp state is
    the honest carrier; age is the consumer's to compute.
    """
    sample = site.latest_sample
    return {"sample_assessment": sample.assessment} if sample else {}


SENSORS: tuple[BadegewaesserSensorDescription, ...] = (
    BadegewaesserSensorDescription(
        key="water_temperature",
        translation_key="water_temperature",
        device_class=SensorDeviceClass.TEMPERATURE,
        state_class=SensorStateClass.MEASUREMENT,
        native_unit_of_measurement=UnitOfTemperature.CELSIUS,
        value_fn=_latest_temperature,
        attrs_fn=_temperature_attrs,
    ),
    BadegewaesserSensorDescription(
        key="e_coli",
        translation_key="e_coli",
        state_class=SensorStateClass.MEASUREMENT,
        value_fn=_latest_e_coli,
        attrs_fn=_detection_attrs(below=False),
        unit_fn=lambda site: site.units.e_coli or None,
    ),
    BadegewaesserSensorDescription(
        key="enterococci",
        translation_key="enterococci",
        state_class=SensorStateClass.MEASUREMENT,
        value_fn=_latest_enterococci,
        attrs_fn=_detection_attrs(below=True),
        unit_fn=lambda site: site.units.enterococci or None,
    ),
    BadegewaesserSensorDescription(
        key="secchi_depth",
        translation_key="secchi_depth",
        device_class=SensorDeviceClass.DISTANCE,
        state_class=SensorStateClass.MEASUREMENT,
        native_unit_of_measurement=UnitOfLength.METERS,
        value_fn=_latest_secchi,
    ),
    BadegewaesserSensorDescription(
        key="water_quality",
        translation_key="water_quality",
        device_class=SensorDeviceClass.ENUM,
        options=list(RATING_STATES.values()),
        value_fn=_quality_state,
        attrs_fn=_quality_attrs,
    ),
    BadegewaesserSensorDescription(
        key="last_sample",
        translation_key="last_sample",
        device_class=SensorDeviceClass.TIMESTAMP,
        value_fn=_latest_sample_time,
        attrs_fn=_sample_attrs,
    ),
)


async def async_setup_entry(
    hass: HomeAssistant,
    entry: BadegewaesserConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Set up the sensors for one bathing water."""
    async_add_entities(
        BadegewaesserSensor(entry, description) for description in SENSORS
    )


class BadegewaesserSensor(BadegewaesserEntity, SensorEntity):
    """One reading of one bathing water."""

    entity_description: BadegewaesserSensorDescription

    # The season series is for the card to draw, not for the recorder to keep.
    # The position never changes, so recording it would repeat one pair forever.
    _unrecorded_attributes = frozenset(
        {"season_samples", ATTR_LATITUDE, ATTR_LONGITUDE}
    )

    @property
    def native_value(self) -> StateType | datetime:
        """The current reading, or None when there is nothing to report."""
        site = self.site
        return None if site is None else self.entity_description.value_fn(site)

    @property
    def native_unit_of_measurement(self) -> str | None:
        """Prefer the unit upstream declares for this site."""
        site = self.site
        unit_fn = self.entity_description.unit_fn
        if site is not None and unit_fn is not None:
            return unit_fn(site)
        return super().native_unit_of_measurement

    @property
    def extra_state_attributes(self) -> dict[str, Any] | None:
        """Per-sensor context that the state alone cannot carry."""
        site = self.site
        attrs_fn = self.entity_description.attrs_fn
        if site is None or attrs_fn is None:
            return None
        return attrs_fn(site)

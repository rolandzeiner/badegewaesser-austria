"""Lovelace JS module registration.

Follows the canonical community guide:
https://community.home-assistant.io/t/developer-guide-embedded-lovelace-card-in-a-home-assistant-integration/974909

One static path and one resource serve every entry, so registration belongs to
the HA process, not to a bathing water: `async_setup` does it, and
`async_setup_entry` only again after the last entry took the resource away.
"""

from __future__ import annotations

import asyncio
import logging
from pathlib import Path
from typing import TYPE_CHECKING, cast

from homeassistant.components.http import (  # type: ignore[attr-defined,unused-ignore]
    StaticPathConfig,
)
from homeassistant.core import HomeAssistant
from homeassistant.util.hass_dict import HassKey

from .const import CARD_FILENAME, CARD_URL, CARD_VERSION

# Older HA installs lacked LOVELACE_DATA — fall back to the bare-string key.
# The compound ignore covers `attr-defined` on older HA and `unused-ignore` on
# newer HA where the symbol IS exported.
try:
    from homeassistant.components.lovelace.const import (  # type: ignore[attr-defined,unused-ignore]
        LOVELACE_DATA,
    )
except ImportError:  # pragma: no cover — HA predating LOVELACE_DATA
    LOVELACE_DATA = None  # type: ignore[assignment,unused-ignore]

if TYPE_CHECKING:
    from homeassistant.components.lovelace.resources import ResourceStorageCollection

_LOGGER = logging.getLogger(__name__)

# One lock for every integration that carries this module, so the key is the
# same in all of them. See _async_load_resources.
_RESOURCES_LOCK: HassKey[asyncio.Lock] = HassKey("rz_lovelace_resources_lock")


class JSModuleRegistration:
    """Serve the card bundle and register it as a Lovelace resource."""

    def __init__(self, hass: HomeAssistant) -> None:
        """Look up the Lovelace data, preferring the typed key."""
        self.hass = hass
        if LOVELACE_DATA is not None:
            self.lovelace = self.hass.data.get(LOVELACE_DATA)
        else:
            self.lovelace = self.hass.data.get("lovelace")

    async def async_register(self) -> None:
        """Register the bundle as a resource if Lovelace is in storage mode."""
        if self.lovelace is not None and self._is_storage_mode():
            await self._async_load_resources()
            await self._async_register_module()

    def _is_storage_mode(self) -> bool:
        """Is Lovelace storing its own resources?

        HA renamed the field: `mode` up to 2026.1, `resource_mode` from
        2026.2. Only one exists on any given version, so both are probed.
        Fails closed — in YAML mode the user owns the resource list and this
        integration must not write to it.
        """
        assert self.lovelace is not None
        return any(
            getattr(self.lovelace, attr, None) == "storage"
            for attr in ("resource_mode", "mode")
        )

    async def async_register_path(self) -> None:
        """Serve the card bundle at CARD_URL.

        Called from `async_setup`, never from the started event: a page asks
        for the bundle once, and a 404 leaves the card out until a reload.
        """
        # `http` is a soft dependency through `after_dependencies`, and the test
        # package does not bootstrap it. Skipping is correct in tests and unreachable
        # in production, where http is always loaded.
        if getattr(self.hass, "http", None) is None:
            _LOGGER.debug("http component not available; not serving the card")
            return
        card_path = Path(__file__).parent / "www" / CARD_FILENAME
        if not card_path.is_file():
            _LOGGER.error(
                "Lovelace card bundle missing at %s — the integration will load "
                "but the card cannot render. Reinstall via HACS or run "
                "`npm run build`.",
                card_path,
            )
            return
        try:
            await self.hass.http.async_register_static_paths(
                # cache_headers=True is safe only because the Lovelace resource
                # URL carries `?v={version}` from manifest.json, so a release
                # changes the URL and the long max-age never needs invalidating.
                # The local cost: dev-push writes a rebuilt bundle to the same
                # URL with the same `?v=`, so card iteration needs a hard
                # refresh rather than a plain reload.
                [StaticPathConfig(CARD_URL, str(card_path), True)]
            )
        except RuntimeError:
            # The bundle is served at this path already, which is all this is
            # for: a static path stays registered for the HA process.
            _LOGGER.debug("Static path already registered for %s", CARD_URL)

    async def _async_load_resources(self) -> None:
        """Have Lovelace read its stored resource list.

        HA reads it only when a client first asks for it. Waiting for that
        would give the first page opened after an update the old ``?v=`` URL,
        and with it the old card. HA doesn't guard the read against a second one
        at the same time: the later one puts the stored list back over
        whatever the first caller has changed since, hence the lock.
        """
        assert self.lovelace is not None
        async with self.hass.data.setdefault(_RESOURCES_LOCK, asyncio.Lock()):
            await self.lovelace.resources.async_get_info()

    async def _async_register_module(self) -> None:
        """Create or update this integration's Lovelace resource."""
        assert self.lovelace is not None
        # `async_register` gates this behind `_is_storage_mode()`, so the
        # collection is always the storage variant; the cast narrows the union
        # for mypy without a runtime dependency on the class.
        resources = cast("ResourceStorageCollection", self.lovelace.resources)
        versioned_url = f"{CARD_URL}?v={CARD_VERSION}"

        for item in resources.async_items():
            if str(item.get("url") or "").split("?")[0] != CARD_URL:
                continue
            if item.get("url") == versioned_url:
                return
            try:
                await resources.async_update_item(
                    item["id"], {"res_type": "module", "url": versioned_url}
                )
            except Exception as err:  # noqa: BLE001 — HA shifts the class
                # HA core has moved the concrete exception for this failure
                # across versions. Delete-and-recreate reaches the same
                # observable state whatever the cause.
                _LOGGER.debug(
                    "Updating the Lovelace resource failed (%s); recreating it", err
                )
                await resources.async_delete_item(item["id"])
                await resources.async_create_item(
                    {"res_type": "module", "url": versioned_url}
                )
            _LOGGER.info("Updated Lovelace resource to %s", versioned_url)
            return

        await resources.async_create_item({"res_type": "module", "url": versioned_url})
        _LOGGER.info("Registered Lovelace resource %s", versioned_url)

    async def async_unregister(self) -> None:
        """Drop the Lovelace resource this integration owns."""
        if self.lovelace is None or not self._is_storage_mode():
            return
        resources = cast("ResourceStorageCollection", self.lovelace.resources)
        for item in list(resources.async_items()):
            if str(item.get("url") or "").split("?")[0] == CARD_URL:
                await resources.async_delete_item(item["id"])
                _LOGGER.info("Removed Lovelace resource %s", item.get("url"))

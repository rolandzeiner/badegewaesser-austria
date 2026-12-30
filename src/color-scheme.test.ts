/**
 * The card takes its colour scheme from Home Assistant, not from the OS.
 *
 * Home Assistant writes the active theme's scheme to the document's
 * `<meta name="color-scheme">`, and every element inherits it. A host that
 * declares `color-scheme: light dark` replaces that with the browser's
 * preference, so `light-dark()`, system colours and native controls inside it
 * come out wrong whenever the user's Home Assistant theme and OS disagree.
 *
 * Node does no styling, so the guard is on the CSS text.
 */
import type { CSSResult } from "lit";
import { describe, expect, it } from "vite-plus/test";

import { cardStyles } from "./card-styles";
import { seasonTrackStyles } from "./season-track";

/** Whether a stylesheet declares the property, comments and
 *  `prefers-color-scheme` media queries aside. */
const declaresColorScheme = (styles: unknown): boolean =>
  /(?<![\w-])color-scheme\s*:/.test((styles as CSSResult).cssText.replace(/\/\*[\s\S]*?\*\//g, ""));

describe("colour scheme", () => {
  it("is inherited by the card", () => {
    expect(declaresColorScheme(cardStyles)).toBe(false);
    expect(declaresColorScheme(seasonTrackStyles)).toBe(false);
  });
});

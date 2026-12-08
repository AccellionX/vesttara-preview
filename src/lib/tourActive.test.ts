/** @vitest-environment jsdom */
import { afterEach, describe, expect, it } from "vitest";
import { isTourActive, setTourActive } from "./tourActive";

describe("tour active flag", () => {
  afterEach(() => {
    setTourActive(false);
  });

  it("toggles the document attribute used to block dialog outside closes", () => {
    expect(isTourActive()).toBe(false);
    setTourActive(true);
    expect(isTourActive()).toBe(true);
    expect(document.documentElement.getAttribute("data-tour-active")).toBe(
      "true"
    );
    setTourActive(false);
    expect(isTourActive()).toBe(false);
    expect(document.documentElement.getAttribute("data-tour-active")).toBeNull();
  });
});

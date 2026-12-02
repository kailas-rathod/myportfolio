import React from "react";
import { act } from "react-dom/test-utils";
import { createRoot } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import Headermain from "./index";

describe("mobile navigation accessibility", () => {
  beforeAll(() => {
    global.IS_REACT_ACT_ENVIRONMENT = true;
  });
  let container;
  let root;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    act(() => {
      root.render(
        <MemoryRouter>
          <Headermain />
        </MemoryRouter>
      );
    });
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  test("closes the navigation menu when Escape is pressed", () => {
    const menuButton = container.querySelector(".reference-menu-button");
    expect(menuButton.getAttribute("aria-expanded")).toBe("false");

    act(() => menuButton.click());
    expect(menuButton.getAttribute("aria-expanded")).toBe("true");

    act(() => {
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    });

    expect(menuButton.getAttribute("aria-expanded")).toBe("false");
    expect(container.querySelector("#site-navigation").classList.contains("is-open")).toBe(false);
  });
});

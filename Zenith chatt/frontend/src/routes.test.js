import assert from "node:assert/strict";
import test from "node:test";
import { getScreenName } from "./routes.js";

test("supports both clean and legacy HTML routes", async (t) => {
  const routes = [
    ["/login", "login"],
    ["/login.html", "login"],
    ["/register", "register"],
    ["/register.html", "register"],
    ["/settings", "settings"],
    ["/settings.html", "settings"],
    ["/dashboard", "dashboard"],
    ["/index.html", "dashboard"],
  ];

  for (const [path, expected] of routes) {
    await t.test(path, () => {
      assert.equal(getScreenName(path, true), expected);
    });
  }
});

test("the root route respects the current authentication state", () => {
  assert.equal(getScreenName("/", true), "dashboard");
  assert.equal(getScreenName("/", false), "landing");
});

test("unknown routes fall back to the authenticated screen", () => {
  assert.equal(getScreenName("/unknown", true), "dashboard");
  assert.equal(getScreenName("/unknown", false), "login");
});

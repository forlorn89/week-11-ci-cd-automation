const base = require("@playwright/test");
const UserApi = require("../api/user.api");
const userCredentials = require("../testData/userCredentials.json");

const test = base.test.extend({
  authenticatedPage: async ({ page, request }, use) => {
    const userApi = new UserApi(request);
    const accessToken = await userApi.login(
      userCredentials.user.email,
      userCredentials.user.password,
    );

    await page.addInitScript((token) => {
      window.localStorage.setItem("accessToken", token);
    }, accessToken);

    await page.goto("/dashboard/user/profile");

    await use(page);
  },
});

module.exports = { test, expect: base.expect };

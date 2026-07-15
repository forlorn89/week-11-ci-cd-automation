const { test, expect } = require("../../fixtures/auth.fixture");
const DashBoardPage = require("../../page_objects/DashBoardPage");

test.describe("logout", () => {
  test("Verify user is logged out", async ({ authenticatedPage }) => {
    const dashboard = new DashBoardPage(authenticatedPage);

    await expect(dashboard.userFullName).toHaveText("s m");
    await expect(dashboard.userRole).toHaveText("role: user");

    await dashboard.profileIcon.click();
    await dashboard.userLogOut.click();

    await expect(authenticatedPage).toHaveURL(/auth\/login/);
  });
});

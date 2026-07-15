class DashBoardPage {
  constructor(page) {
    this.page = page;
    this.userFullName = page.locator("h6.MuiTypography-subtitle2");
    this.userRole = page.locator("a p.MuiTypography-body2");
    this.profileIcon = page.locator("header .MuiAvatar-root");
    this.userLogOut = page.getByRole("menuitem", { name: "Logout" });
  }
}

module.exports = DashBoardPage;

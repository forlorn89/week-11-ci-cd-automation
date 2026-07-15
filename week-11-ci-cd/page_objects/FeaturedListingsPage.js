class FeaturedListingsPage {
  constructor(page) {
    this.page = page;
    this.loginLink = page.getByRole("link", { name: "login" });
    this.registerLink = page.getByRole("link", { name: "Register" });
    this.moreInfoLink = page.getByRole("link", { name: "More Info" }).first();
    this.firstListingTitle = page.getByRole("heading", { level: 5 }).first();
  }

  async clickLoginLink() {
    await this.loginLink.click();
  }

  async clickRegisterLink() {
    await this.registerLink.click();
  }

  async clickMoreInfo() {
    await this.moreInfoLink.click();
    await this.page.waitForLoadState("networkidle");
  }

  async getTitle(title) {
    return await this.page.getByRole("heading", { level: 5, name: title }).textContent();
  }

  async getBedrooms(bedroomsCount) {
    return await this.page.getByText(`Bedrooms: ${bedroomsCount}`).first().textContent();
  }

  async waitForListingsToLoad() {
    await this.page.getByRole("heading", { level: 5 }).first().waitFor({ state: "visible" });
  }

  async openListingDetailsByTitle(title) {
    const heading = this.page.getByRole("heading", { level: 5, name: title });
    const card = heading.locator("xpath=ancestor::div[.//a[normalize-space()='More Info']][1]");
    await card.getByRole("link", { name: "More Info" }).click();
    await this.page.waitForLoadState("networkidle");
  }

  async getPrice() {
    const priceLocators = this.page.getByText(/^\$ [\d,]+$/);
    const count = await priceLocators.count();
    const randomIndex = Math.floor(Math.random() * count);
    const priceText = await priceLocators.nth(randomIndex).textContent();
    return parseInt(priceText.replace(/[^0-9]/g, ""));
  }
}

module.exports = FeaturedListingsPage;

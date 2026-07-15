class FeaturedListingsDetailsPage {
  constructor(page) {
    this.page = page;
    this.listingTitle = page.getByRole("heading", { level: 3 });
    this.listingDetailsText = page.getByText(/Asking Price:/).first();
    this.bedroomsLabel = page.getByText("Bedrooms:").first();
    this.bathroomsLabel = page.getByText("Bathrooms:").first();
    this.garageLabel = page.getByText("Garage:").first();
    this.sqftLabel = page.getByText("Square Feet:").first();
  }

  async getTitle() {
    return await this.listingTitle.textContent();
  }

  async getPrice() {
    const text = await this.listingDetailsText.textContent();
    return parseInt(text.replace(/[^0-9]/g, ""));
  }

  async getBedroomCount() {
    const text = await this.bedroomsLabel.textContent();
    return parseInt(text.match(/\d+/)[0]);
  }

  async getBathroomCount() {
    const text = await this.bathroomsLabel.textContent();
    return parseInt(text.match(/\d+/)[0]);
  }

  async getGarageCount() {
    const text = await this.garageLabel.textContent();
    return parseInt(text.match(/\d+/)[0]);
  }

  async getSqft() {
    const text = await this.sqftLabel.textContent();
    return parseInt(text.match(/\d+/)[0]);
  }
}

module.exports = FeaturedListingsDetailsPage;

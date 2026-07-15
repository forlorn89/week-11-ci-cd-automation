class SearchComponent {
  constructor(page) {
    this.page = page;
    this.darkModeCheckbox = page.getByRole('checkbox');
    this.searchField = page.getByRole('textbox', { name: 'Search' });
    this.cityField = page.getByRole('textbox', { name: 'City' });
    this.bedroomDropdownButton = page.getByRole('button', { name: 'Bedrooms' });
    this.searchButton = page.getByRole('button', { name: 'Start Search' });
    this.minPriceThumb = page.locator('input[type="range"][data-index="0"]');
    this.maxPriceThumb = page.locator('input[type="range"][data-index="1"]');
  }

  async toggleDarkMode() {
    await this.darkModeCheckbox.check();
  }

  async searchByKeyword(keyword = '') {
    await this.searchField.fill(keyword);
    await this.searchButton.click();
  }

  async searchByCity(city = '') {
    await this.cityField.fill(city);
    await this.searchButton.click();
  }

  async searchByBedrooms(bedroomsAmount = 1) {
    await this.bedroomDropdownButton.click();
    await this.page.getByRole('option', { name: `${bedroomsAmount}+` }).click();
    await this.searchButton.click();
  }

  async searchByPrice(lowRange = 0, highRange = 10000000) {
    await this.minPriceThumb.fill(String(lowRange));
    await this.maxPriceThumb.fill(String(highRange));
    await this.searchButton.click();
  }
}

module.exports = SearchComponent;

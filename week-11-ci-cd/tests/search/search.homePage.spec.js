const { test, expect } = require("../../fixtures/listing.fixture");
const FeaturedListingsPage = require("../../page_objects/FeaturedListingsPage");
const SearchComponent = require("../../page_objects/SearchComponent");
const FeaturedListingsDetailsPage = require("../../page_objects/FeaturedListingsDetailsPage");

test.describe("Search functionality for home page", () => {
  test.beforeEach(async ({ page }) => {
    const searchComponent = new SearchComponent(page);
    await page.goto("/");
    await searchComponent.toggleDarkMode();
  });

  test("Verify successful search by title", async ({ page, listing }) => {
    const searchComponent = new SearchComponent(page);
    const featuredListingsPage = new FeaturedListingsPage(page);

    await searchComponent.searchByKeyword(listing.title);

    const actualTitle = await featuredListingsPage.getTitle(listing.title);

    expect(actualTitle.trim()).toBe(listing.title);
  });

  test("Verify successful search by bedrooms", async ({ page, listing }) => {
    const searchComponent = new SearchComponent(page);
    const featuredListingsPage = new FeaturedListingsPage(page);
    const filterBedrooms = listing.bedrooms;

    await searchComponent.searchByBedrooms(filterBedrooms);
    await featuredListingsPage.waitForListingsToLoad();

    const actualBedroomsText = await featuredListingsPage.getBedrooms(
      listing.bedrooms,
    );
    expect(actualBedroomsText.trim()).toBe(`Bedrooms: ${listing.bedrooms}`);
  });

  test("Verify successful search by city", async ({ page, listing }) => {
    const searchComponent = new SearchComponent(page);
    const featuredListingsPage = new FeaturedListingsPage(page);
    const featuredListingsDetailsPage = new FeaturedListingsDetailsPage(page);

    await searchComponent.searchByCity(listing.city.toLowerCase());
    await featuredListingsPage.waitForListingsToLoad();

    const listingTitle = listing.title;
    await featuredListingsPage.openListingDetailsByTitle(listingTitle);

    const titleOnDetails = (
      await featuredListingsDetailsPage.getTitle()
    ).trim();
    const priceOnDetails = await featuredListingsDetailsPage.getPrice();
    const bedroomsOnDetails =
      await featuredListingsDetailsPage.getBedroomCount();
    const bathroomsOnDetails =
      await featuredListingsDetailsPage.getBathroomCount();
    const garageOnDetails = await featuredListingsDetailsPage.getGarageCount();
    const sqftOnDetails = await featuredListingsDetailsPage.getSqft();

    expect(titleOnDetails).toBe(listingTitle);
    expect(priceOnDetails).toBe(Number(listing.price));
    expect(bedroomsOnDetails).toBe(Number(listing.bedrooms));
    expect(bathroomsOnDetails).toBe(Number(listing.bathrooms));
    expect(garageOnDetails).toBe(Number(listing.garage));
    expect(sqftOnDetails).toBe(Number(listing.sqft));
  });

  test("Verify randomly picked listing price is within the filtered price range", async ({
    page,
    listing,
  }) => {
    const searchComponent = new SearchComponent(page);
    const featuredListingsPage = new FeaturedListingsPage(page);
    const price = Number(listing.price);
    const priceStep = 100000;
    const lowRange = Math.max(
      0,
      Math.floor((price - priceStep) / priceStep) * priceStep,
    );
    const highRange = Math.ceil((price + priceStep) / priceStep) * priceStep;

    await searchComponent.searchByPrice(lowRange, highRange);

    const actualPrice = await featuredListingsPage.getPrice();

    expect(actualPrice).toBeGreaterThanOrEqual(lowRange);
    expect(actualPrice).toBeLessThanOrEqual(highRange);
  });
});

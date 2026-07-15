const base = require("@playwright/test");
const ListingApi = require("../api/listing.api");
const UserApi = require("../api/user.api");
const userCredentials = require("../testData/userCredentials.json");
const generateListing = require("../testData/generateListing");

const test = base.test.extend({
  listing: async ({ request }, use) => {
    const userApi = new UserApi(request);
    const accessToken = await userApi.login(
      userCredentials.admin.email,
      userCredentials.admin.password,
    );

    const listingApi = new ListingApi(request, accessToken);
    const listing = await listingApi.createListing(generateListing());

    await use(listing);

    await listingApi.deleteListing(listing.id);
  },
});

module.exports = { test, expect: base.expect };

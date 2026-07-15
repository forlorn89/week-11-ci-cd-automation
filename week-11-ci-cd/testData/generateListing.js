const { faker } = require("@faker-js/faker");
const fs = require("fs");

function generateListing(overrides = {}) {
  return {
    images: fs.createReadStream(
      "./testData/modern-beach-house-stockcake.webp",
    ),
    title: faker.commerce.productName(),
    description: faker.lorem.sentence(),
    address: faker.location.streetAddress(),
    city: faker.location.city(),
    state: faker.location.state({ abbreviated: true }),
    zipCode: faker.location.zipCode("#####"),
    price: faker.number.int({ min: 100000, max: 10000000 }),
    bedrooms: faker.number.int({ min: 1, max: 6 }),
    bathrooms: faker.number.int({ min: 1, max: 4 }),
    garage: faker.number.int({ min: 0, max: 3 }),
    sqft: faker.number.int({ min: 800, max: 5000 }),
    lotSize: faker.number.int({ min: 2000, max: 20000 }),
    isPublished: true,
    ...overrides,
  };
}

module.exports = generateListing;

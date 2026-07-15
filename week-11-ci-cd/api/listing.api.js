class ListingApi {
  constructor(request, accessToken) {
    this.request = request;
    this.accessToken = accessToken;
  }

  async createListing(data) {
    const response = await this.request.post("api/estate-objects", {
      multipart: data,
      headers: {
        Authorization: `Bearer ${this.accessToken}`,
      },
    });
    return await response.json();
  }

  async deleteListing(listingId) {
    const response = await this.request.delete(
      `/api/estate-objects/${listingId}`,
      {
        headers: {
          Authorization: `Bearer ${this.accessToken}`,
        },
      },
    );
    return await response.json();
  }
}

module.exports = ListingApi;

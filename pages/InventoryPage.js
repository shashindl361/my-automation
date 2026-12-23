class InventoryPage {
  constructor(page) {
    this.page = page;
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  async addBackpack() {
    await this.page.click('#add-to-cart-sauce-labs-backpack');
  }
}

module.exports = { InventoryPage };
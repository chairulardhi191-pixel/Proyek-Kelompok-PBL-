class InventoryPage {
  constructor(page) {
    this.page = page;
    this.title = page.getByTestId('title');
    this.addBag = page.getByTestId('add-to-cart-sauce-labs-backpack');
    this.removeBag = page.getByTestId('remove-sauce-labs-backpack');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.cartLink = page.getByTestId('shopping-cart-link');
  }
  async add() { await this.addBag.click(); }
  async remove() { await this.removeBag.click(); }
  async openCart() { await this.cartLink.click(); }
}
module.exports = { InventoryPage };

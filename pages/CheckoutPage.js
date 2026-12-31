class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.item = page.getByTestId('inventory-item-name');
    this.checkout = page.getByTestId('checkout');
    this.first = page.getByTestId('firstName');
    this.last = page.getByTestId('lastName');
    this.zip = page.getByTestId('postalCode');
    this.next = page.getByTestId('continue');
    this.finish = page.getByTestId('finish');
    this.complete = page.getByTestId('complete-header');
    this.error = page.getByTestId('error');
    this.subtotal = page.getByTestId('subtotal-label');
    this.price = page.getByTestId('inventory-item-price');
  }
  async start() { await this.checkout.click(); }
  async fill(first, last, zip) {
    await this.first.fill(first);
    await this.last.fill(last);
    await this.zip.fill(zip);
    await this.next.click();
  }
  async buy() { await this.finish.click(); }
}
module.exports = { CheckoutPage };

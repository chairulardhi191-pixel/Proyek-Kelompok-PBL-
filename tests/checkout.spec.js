const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const USER = 'standard_user';
const PASS = 'secret_sauce'; // Kredensial publik khusus demo.
test.beforeEach(async ({page}) => {
  await new LoginPage(page).open();
});
test('UI-01 Login valid', async ({page}) => {
  await new LoginPage(page).login(USER, PASS);
  await expect(page).toHaveURL(/inventory\.html$/);
  await expect(new InventoryPage(page).title).toHaveText('Products');
});
test('UI-02 Login password salah', async ({page}) => {
  const login = new LoginPage(page);
  await login.login(USER, 'wrong_password');
  await expect(login.error).toContainText('Username and password do not match');
});
test('UI-03 Akun terkunci', async ({page}) => {
  const login = new LoginPage(page);
  await login.login('locked_out_user', PASS);
  await expect(login.error).toContainText('locked out');
});
test('UI-04 Tambah dan hapus produk dari keranjang', async ({page}) => {
  await new LoginPage(page).login(USER, PASS);
  const inventory = new InventoryPage(page);
  await inventory.add();
  await expect(inventory.cartBadge).toHaveText('1');
  await inventory.remove();
  await expect(inventory.cartBadge).toHaveCount(0);
});
test('UI-05 Checkout berhasil dan subtotal benar', async ({page}) => {
  await new LoginPage(page).login(USER, PASS);
  const inventory = new InventoryPage(page);
  const checkout = new CheckoutPage(page);
  await inventory.add();
  await inventory.openCart();
  await expect(checkout.item).toHaveText('Sauce Labs Backpack');
  await checkout.start();
  await checkout.fill('Kelompok', 'Lima', '24000');
  await expect(page).toHaveURL(/checkout-step-two\.html$/);
  const price = Number((await checkout.price.innerText()).replace(/[^0-9.]/g, ''));
  const subtotal = Number((await checkout.subtotal.innerText()).replace(/[^0-9.]/g, ''));
  expect(subtotal).toBeCloseTo(price, 2);
  await checkout.buy();
  await expect(checkout.complete).toHaveText('Thank you for your order!');
});
test('UI-06 Checkout tanpa nama depan ditolak', async ({page}) => {
  await new LoginPage(page).login(USER, PASS);
  const inventory = new InventoryPage(page);
  const checkout = new CheckoutPage(page);
  await inventory.add();
  await inventory.openCart();
  await checkout.start();
  await checkout.fill('', 'Lima', '24000');
  await expect(checkout.error).toContainText('First Name is required');
});

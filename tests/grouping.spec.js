import { test, expect } from '@playwright/test'


test.describe('AllMyTests', () => {

    test.beforeEach(async ({ page }) => {

        await page.goto('https://www.saucedemo.com/');
        await page.locator('[data-test="username"]').click();
        await page.locator('[data-test="username"]').fill('standard_user');
        await page.locator('[data-test="password"]').click();
        await page.locator('[data-test="password"]').fill('secret_sauce');
        await page.locator('[data-test="login-button"]').click();

    });

    test.afterEach(async ({ page }) => {
        await page.close();
    });

    test('homepage@smoke', async ({ page }) => {

        // await page.pause();
        await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
        await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
        await page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();
        await page.locator('[data-test="shopping-cart-link"]').click();
        await page.locator('[data-test="remove-sauce-labs-bolt-t-shirt"]').click();
        await page.locator('[data-test="continue-shopping"]').click();

    });
    test('logout', async ({ page }) => {

        // await page.locator('[data-test="shopping-cart-link"]').click();
        // await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
        // await page.locator('[data-test="continue-shopping"]').click();
        await page.getByRole('button', { name: 'Open Menu' }).click();
        await page.locator('[data-test="logout-sidebar-link"]').click();
    });

});
import {test, expect} from '@playwright/test';

test('Login Test', async ({page}) => {

    await page.goto('https://google.com');
    await page.waitForTimeout(10000);
    await page.close();
})

test('Demo blaze Login Test', async ({page}) => {

    await page.goto('https://demoblaze.com/');
    await page.waitForTimeout(10000);
    await page.close();
})

test('Orange HRM Login Test', async ({page}) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.waitForTimeout(10000);
    await page.close();
})
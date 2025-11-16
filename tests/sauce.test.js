const{test, expect} = require('@playwright/test');
test('SauceDemo automation test', async({page})=>
    {
        await page.goto('https://www.saucedemo.com/');
        await page.fill('#user-name', 'standard_user');
        await page.fill('#password', 'secret_sauce');
        await page.click('#login-button');

        const fstPdct = page.locator('.inventory_item_name').first();
        const pdctName = await fstPdct.innerText();
        await fstPdct.click();
        await page.click('button.btn_primary');

        await page.click('.shopping_cart_link');

        const cartPdctName = await page.locator('.inventory_item_name').innerText();
        expect(cartPdctName).toBe(pdctName);
        await page.click('#react-burger-menu-btn');
        await page.click('#logout_sidebar_link');
});
import {test,expect} from '@playwright/test'

test('assertionDemo',async({page})=>{

    await page.goto('https://kitchen.applitools.com/');
    // await page.pause();
    await expect(page.getByRole('heading', { name: 'The Kitchen' })).toBeDisabled();



})
import {test,chromium} from '@playwright/test'

test('slow motion video recording', async () => {

    const browser = await chromium.launch({
        slowMo :500,
        headless:false
    });

    const context = await browser.newContext({

        recordVideo:{
            dir: './videos',
            size : {width: 1280, height: 720}
        }
    });

    const page = await context.newPage();
    await page.goto('https://kitchen.applitools.com/');
    await context.close();
  





});
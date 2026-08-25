import {test} from '@playwright/test'

test('testcase', async ({page, context}) => {

    await context.tracing.start({ screenshots: true, snapshots: true });
    await context.tracing.stop({path: 'test-results/codegen-test-chromium/trace.zip'});


})

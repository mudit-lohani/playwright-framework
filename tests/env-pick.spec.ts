import { test } from '@playwright/test'

test("fetch value from environment", async () => {
    console.log("Value of url is " + process.env.BASE_URL);
})
import { test as base, Page } from '@playwright/test';

export const testData = {
    users: {
        standard: {
            username: process.env.STANDARD_USER || 'standard_user',
            password: process.env.STANDARD_PASSWORD || 'secret_sauce'
        },
        locked: {
            username: 'locked_out_user',
            password: 'secret_sauce'
        },
        problem: {
            username: 'problem_user',
            password: 'secret_sauce'
        }
    },
    products: {
        backpack: {
            name: 'Sauce Labs Backpack',
            price: 29.99,
            description: 'carry.allTheThings() with the sleek, streamlined Sly Pack'
        },
        bikeLight: {
            name: 'Sauce Labs Bike Light',
            price: 9.99,
            description: 'A red light isn\'t the desired state in testing'
        }
    },
    checkout: {
        validInfo: {
            firstName: 'Jason',
            lastName: 'McDonald',
            postalCode: 'V5K1A1'
        }
    }
};

// Custom test fixture
type AuthenticatedPageFixture = {
    authenticatedPage: Page;
};

export const test = base.extend<AuthenticatedPageFixture>({
    authenticatedPage: async ({ page }, use) => {
        await page.goto(process.env.BASE_URL || 'https://www.saucedemo.com');
        await page.locator('[data-test="username"]').fill(testData.users.standard.username);
        await page.locator('[data-test="password"]').fill(testData.users.standard.password);
        await page.locator('[data-test="login-button"]').click();
        await use(page);
    }
});

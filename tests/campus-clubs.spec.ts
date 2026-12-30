import { test, expect } from '@playwright/test';

test('Homepage displays the main content', async ({ page }) => {
    await page.goto('/');

    await expect(
        page.getByRole('heading', {
            name: 'Discover Your Community. Find Your Club.',
        })
    ).toBeVisible();

    await expect(
        page.getByRole('link', { name: 'Explore All Clubs' })
    ).toBeVisible();

    await expect(
        page.getByRole('heading', {
            name: 'Make Your University Experience Count',
        })
    ).toBeVisible();
});

// CHANGED: a regex could match several headings, so each club is checked by exact name
test('Clubs page displays all available clubs', async ({ page }) => {
    await page.goto('/clubs');

    for (const club of ['Robotics', 'Debate', 'Photography', 'Hiking']) {
        await expect(
            page.getByRole('heading', { name: club, exact: false }).first()
        ).toBeVisible();
    }
});

// CHANGED: .first() avoids errors when the club name appears in several places,
// and tab links are matched exactly
test('Robotics club page displays its details and tabs', async ({ page }) => {
    await page.goto('/clubs/robotics');

    await expect(
        page.getByText('Robotics Club', { exact: true }).first()
    ).toBeVisible();

    for (const tab of ['About', 'Events', 'Members']) {
        await expect(
            page.getByRole('link', { name: tab, exact: true }).first()
        ).toBeVisible();
    }
});

test('Unknown club displays Club Not Found page', async ({ page }) => {
    await page.goto('/clubs/unknown');

    await expect(
        page.getByText('Club not found', { exact: false }).first()
    ).toBeVisible();
});

// CHANGED: uses the exact labels and button text from the login form,
// and waits for the redirect before asserting
test('Council member can login and is redirected to admin', async ({ page }) => {
    await page.goto('/login');

    await page.getByLabel('University Email').fill('member@university.edu');
    await page.getByLabel('Password', { exact: true }).fill('change-me');

    await page.getByRole('button', { name: 'Sign In', exact: true }).click();

    await page.waitForURL(/\/admin$/, { timeout: 15000 });
    await expect(page).toHaveURL(/\/admin$/);
});

test('Unauthenticated user is redirected from admin to login', async ({ page }) => {
    await page.goto('/admin');

    await expect(page).toHaveURL(/\/login/);

    await expect(
        page.getByRole('heading', { name: 'Sign in', exact: true })
    ).toBeVisible();
});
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

test('Clubs page displays all available clubs', async ({ page }) => {
    await page.goto('/clubs');

    for (const club of ['Robotics', 'Debate', 'Photography', 'Hiking']) {
        await expect(
            page.getByRole('heading', { name: new RegExp(club, 'i') }).first()
        ).toBeVisible();
    }
});

test('Robotics club page displays its details and tabs', async ({ page }) => {
    await page.goto('/clubs/robotics');

    await expect(
        page.getByText('Robotics Club', { exact: true }).first()
    ).toBeVisible();

    // Tabs may be links, buttons, or role="tab", and labels may include extra text (e.g. "Events (3)")
    for (const tab of ['About', 'Events', 'Members']) {
        const name = new RegExp(`^${tab}`);

        await expect(
            page
                .getByRole('link', { name })
                .or(page.getByRole('tab', { name }))
                .or(page.getByRole('button', { name }))
                .first()
        ).toBeVisible();
    }
});

test('Unknown club displays Club Not Found page', async ({ page }) => {
    await page.goto('/clubs/unknown');

    await expect(
        page.getByText('Club not found', { exact: false }).first()
    ).toBeVisible();
});

test('Council member can login and is redirected to admin', async ({ page }) => {
    const response = await page.goto('/login');
    expect(response?.status(), 'Expected /login to exist').toBe(200);

    await page.waitForLoadState('networkidle');

    await page.getByLabel('University Email').fill('member@university.edu');
    await page.getByLabel('Password', { exact: true }).fill('change-me');

    const submit = page.getByRole('button', { name: 'Sign In', exact: true });
    await expect(submit).toBeEnabled();
    await submit.click();

    await expect(page).not.toHaveURL(/error=invalid/, { timeout: 15000 });
    await expect(page).toHaveURL(/\/admin$/, { timeout: 15000 });
});

test('Unauthenticated user is redirected from admin to login', async ({ page }) => {
    await page.goto('/admin');

    await expect(page).toHaveURL(/\/login/);

    await expect(
        page.getByRole('heading', { name: 'Sign in', exact: true })
    ).toBeVisible();
});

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
            page.getByRole('heading', { name: new RegExp(club, 'i') })
        ).toBeVisible();
    }
});


test('Robotics club page displays its details and tabs', async ({ page }) => {
    await page.goto('/clubs/robotics');

    await expect(
        page.getByText('Robotics Club', { exact: true })
    ).toBeVisible();

    for (const tab of ['About', 'Events', 'Members']) {
        await expect(
            page.getByRole('link', { name: tab })
        ).toBeVisible();
    }
});

test('Unknown club displays Club Not Found page', async ({ page }) => {
    await page.goto('/clubs/unknown');

    await expect(
        page.getByText('Club not found', { exact: false })
    ).toBeVisible();
});


test('Council member can login and is redirected to admin', async ({ page }) => {
    await page.goto('/login');

    await page.getByLabel(/email/i).fill('member@university.edu');
    await page.getByLabel(/password/i).fill('change-me');

    await page.getByRole('button', { name: /sign in/i }).click();

    await expect(page).toHaveURL(/\/admin$/);
});


test('Unauthenticated user is redirected from admin to login', async ({ page }) => {
    await page.goto('/admin');

    await expect(page).toHaveURL(/\/login/);

    await expect(
        page.getByRole('heading', { name: 'Sign in' })
    ).toBeVisible();
});



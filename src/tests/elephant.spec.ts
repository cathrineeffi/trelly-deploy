import { expect, test } from '@playwright/test';

test('игра открывается слон есть', async ({ page }) => {
    await page.goto('http://localhost:5173/');
    const button = page.getByRole('button', { name: /Покажи слона/ })
    await expect(button).toBeVisible();
    await button.click();
    await button.click();
    await button.click();
    await button.click();
    await button.click();
    const elephant = page.getByText('🐘');
    await expect(elephant).toBeVisible();
});

test('еда полезная', async ({ page }) => {
    await page.goto('http://localhost:5173/');
    const button = page.getByRole('button', { name: /Покажи слона/ })
    await expect(button).toBeVisible();
    await button.click();
    await button.click();
    await button.click();
    await button.click();
    await button.click();
    const elephant = page.getByText('🐘');
    await expect(elephant).toBeVisible();
    const goodButton = page.getByRole('button', { name: /полезной/ })
    await goodButton.click();
    expect(elephant).toHaveCSS('font-size', '120px');
});
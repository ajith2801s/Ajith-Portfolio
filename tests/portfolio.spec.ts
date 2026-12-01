import { test, expect } from '@playwright/test';

const VIEWPORTS = [
  { name: '360x800', width: 360, height: 800, isMobile: true },
  { name: '390x844', width: 390, height: 844, isMobile: true },
  { name: '412x915', width: 412, height: 915, isMobile: true },
  { name: '430x932', width: 430, height: 932, isMobile: true },
  { name: '768x1024', width: 768, height: 1024, isMobile: true },
  { name: '1366x768', width: 1366, height: 768, isMobile: false },
  { name: '1920x1080', width: 1920, height: 1080, isMobile: false },
];

test.describe('Ajith Sethuraman Cinematic Portfolio — Sticky Track & ScrollTrigger Suite', () => {
  for (const vp of VIEWPORTS) {
    test(`renders cleanly, advances at 25%/50%/75%/100%, and transitions to Portfolio at ${vp.name}`, async ({
      page,
    }) => {
      const errors: string[] = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') errors.push(msg.text());
      });
      page.on('pageerror', (err) => errors.push(err.message));

      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/', { waitUntil: 'networkidle' });
      await page.waitForTimeout(350);

      // 1. Ensure sticky stage fills full viewport height with zero white gap
      const stageRect = await page.evaluate(() => {
        const el = document.querySelector('.cinematic-stage');
        return el ? el.getBoundingClientRect() : null;
      });
      expect(stageRect).not.toBeNull();
      expect(stageRect!.height).toBeGreaterThanOrEqual(vp.height - 2);

      // 2. Ensure zero horizontal overflow inside internal scroller
      const overflow = await page.evaluate(() => {
        const scroller = document.getElementById('app-scroll-container');
        return scroller ? scroller.scrollWidth > scroller.clientWidth : true;
      });
      expect(overflow).toBe(false);

      // 3. Verify 0%, 25%, 50%, 75%, 100% scroll progress advances scenes, timestamp & stays sticky
      const distance = vp.height * 8;

      const initialTimecode = await page.locator('.cinematic-stage').innerText();
      expect(initialTimecode).toContain('00:00:00');

      await page.evaluate((y) => {
        document.getElementById('app-scroll-container')?.scrollTo(0, y);
      }, Math.round(distance * 0.25));
      await page.waitForTimeout(250);
      const rect25 = await page.evaluate(() =>
        document.querySelector('.cinematic-stage')?.getBoundingClientRect()
      );
      expect(Math.abs(rect25!.top)).toBeLessThanOrEqual(2);
      await expect(page.locator('.cinematic-stage')).not.toContainText('00:00:00');

      await page.evaluate((y) => {
        document.getElementById('app-scroll-container')?.scrollTo(0, y);
      }, Math.round(distance * 0.5));
      await page.waitForTimeout(250);
      const rect50 = await page.evaluate(() =>
        document.querySelector('.cinematic-stage')?.getBoundingClientRect()
      );
      expect(Math.abs(rect50!.top)).toBeLessThanOrEqual(2);

      await page.evaluate((y) => {
        document.getElementById('app-scroll-container')?.scrollTo(0, y);
      }, Math.round(distance * 0.75));
      await page.waitForTimeout(250);
      const rect75 = await page.evaluate(() =>
        document.querySelector('.cinematic-stage')?.getBoundingClientRect()
      );
      expect(Math.abs(rect75!.top)).toBeLessThanOrEqual(2);

      // 4. Scroll to 98% of track to verify FinalScene
      await page.evaluate((y) => {
        document.getElementById('app-scroll-container')?.scrollTo(0, y);
      }, Math.round(distance * 0.98));
      await page.waitForTimeout(350);

      await expect(
        page.locator('[data-scene="final"]').getByRole('heading', { name: 'AJITH S', exact: true })
      ).toBeVisible();
      await expect(
        page.locator('[data-scene="final"]').getByText('Building Beyond Code. Engineering What Comes Next.')
      ).toBeVisible();
      await expect(page.getByRole('button', { name: 'Explore portfolio' })).toBeVisible();

      // 5. Reverse scroll test back to 0% restores 00:00:00 and forward to 98%
      await page.evaluate(() => {
        document.getElementById('app-scroll-container')?.scrollTo(0, 0);
      });
      await expect(page.locator('.cinematic-stage')).toContainText('00:00:00');
      await page.evaluate((y) => {
        document.getElementById('app-scroll-container')?.scrollTo(0, y);
      }, Math.round(distance * 0.98));
      await page.waitForTimeout(350);
      await expect(
        page.locator('[data-scene="final"]').getByRole('heading', { name: 'AJITH S', exact: true })
      ).toBeVisible();
      await expect(
        page.locator('[data-scene="final"]').getByText('Building Beyond Code. Engineering What Comes Next.')
      ).toBeVisible();

      // 6. Verify all portfolio sections
      await page.locator('#about').scrollIntoViewIfNeeded();
      await page.waitForTimeout(250);
      await expect(page.locator('#about')).toContainText('Ajith Sethuraman');
      await expect(page.locator('#about')).toContainText('Kumbakonam, Tamil Nadu, India');
      await expect(page.locator('#about')).toContainText('Cybersecurity');
      await expect(page.locator('#services')).toContainText('Cloud Computing & Cloud Security');
      await expect(page.locator('#stack')).toContainText('21 TECHNOLOGIES');
      await expect(page.locator('#process')).toContainText('Iterate');
      await expect(page.locator('#projects')).toContainText('CleverKeyboard');
      await expect(page.locator('#projects')).toContainText('Transaction Tracker');
      await expect(page.locator('#projects')).toContainText('Linux Shell');
      await expect(page.locator('#crearemind')).toContainText('CREAREMIND DIGITAL SOLUTIONS');
      await expect(page.locator('#recognition')).toContainText(
        'No verified professional certifications currently provided.'
      );

      // 7. Verify contact links & absence of old identity strings
      const bodyText = await page.locator('body').innerText();
      expect(bodyText.toUpperCase()).not.toContain('GOWTHAMAN');
      expect(bodyText).not.toContain('5 YEARS');
      await expect(page.locator('a[href="mailto:ajith2801.me@gmail.com"]').first()).toBeVisible();
      await expect(
        page.locator('a[href="https://www.linkedin.com/in/ajith-sethuraman-745b71416"]')
      ).toBeVisible();
      await expect(page.locator('a[href="https://github.com/ajith2801p-pixel"]')).toBeVisible();
      await expect(page.locator('a[href="https://www.instagram.com/ajith2817s/"]')).toBeVisible();
      await expect(page.locator('a[href="https://www.crearemind.in/"]').first()).toBeVisible();

      expect(errors).toEqual([]);
    });
  }

  test('verifies case study dialog and replay button', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(350);

    const distance = 900 * 8;
    await page.evaluate((y) => {
      document.getElementById('app-scroll-container')?.scrollTo(0, y);
    }, Math.round(distance * 0.98));
    await page.waitForTimeout(350);

    // Open and close a Project Case Study modal dialog
    await page.locator('#projects').scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    await page.getByRole('button', { name: 'View case study · Linux Shell' }).click();
    const dialog = page.locator('dialog.case-study-dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText('fork()');
    await page.getByRole('button', { name: 'Close Linux Shell case study' }).click();
    await expect(dialog).not.toBeVisible();

    // Test replay button
    await page.evaluate((y) => {
      document.getElementById('app-scroll-container')?.scrollTo(0, y);
    }, Math.round(distance * 0.98));
    await page.waitForTimeout(250);
    await page.getByRole('button', { name: 'Replay introduction' }).click();
    await expect
      .poll(
        async () =>
          page.evaluate(() => document.getElementById('app-scroll-container')?.scrollTop ?? 999),
        { timeout: 4000 }
      )
      .toBeLessThan(100);
  });
});

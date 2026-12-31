import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Accessibilité (axe-core, clavier & reduced-motion)', () => {
  test('audit axe-core sur les vues principales de l’application', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('modor_onboarding_accepted', 'true');
    });

    for (const hash of ['#timeline', '#garments', '#quiz', '#favorites']) {
      await page.goto(`/${hash}`);
      await page.waitForLoadState('networkidle');

      // Le changement de hash ne recharge pas la page : l'onglet actif de la
      // QuickNavBar anime ses couleurs (transition-all). On attend la fin des
      // transitions CSS pour que axe-core mesure les contrastes de l'état final
      // et non des couleurs intermédiaires.
      // Les animations infinies (pulsations décoratives) sont ignorées.
      await page.waitForFunction(() =>
        document
          .getAnimations()
          .filter((animation) => animation.effect?.getTiming().iterations !== Infinity)
          .every((animation) => animation.playState !== 'running'),
      );

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa'])
        .analyze();

      const seriousOrCritical = results.violations.filter(
        (v) => v.impact === 'serious' || v.impact === 'critical',
      );
      expect(
        seriousOrCritical,
        `Violations serious/critical sur ${hash}: ${JSON.stringify(seriousOrCritical.map((v) => ({ id: v.id, nodes: v.nodes.length })))}`,
      ).toEqual([]);
    }
  });

  test('audit axe-core sur la landing page', async ({ page }) => {
    await page.goto('/landing/');
    await page.waitForLoadState('networkidle');

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();

    const seriousOrCritical = results.violations.filter(
      (v) => v.impact === 'serious' || v.impact === 'critical',
    );
    expect(
      seriousOrCritical,
      `Violations serious/critical sur /landing/: ${JSON.stringify(seriousOrCritical.map((v) => ({ id: v.id, nodes: v.nodes.length })))}`,
    ).toEqual([]);
  });

  test('modales accessibles au clavier (Échap), focus et prefers-reduced-motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');

    // Onboarding modal visible au premier lancement, fermable avec Échap
    const onboarding = page.getByRole('dialog', { name: /Guide de démarrage et mentions légales/i });
    await expect(onboarding).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(onboarding).toBeHidden();

    // Paramètres système fermables avec Échap
    await page.getByRole('button', { name: /Paramètres système et mises à jour/i }).click();
    const settings = page.getByRole('dialog', { name: /Paramètres système/i });
    await expect(settings).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(settings).toBeHidden();

    // Vérifier que prefers-reduced-motion désactive effectivement la durée d'animation
    const transitionDuration = await page.evaluate(() => {
      const btn = document.querySelector('button');
      return btn ? getComputedStyle(btn).transitionDuration : '0s';
    });
    expect(parseFloat(transitionDuration)).toBeLessThanOrEqual(0.01);
  });
});

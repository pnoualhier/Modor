import { test, expect } from '@playwright/test';

test.describe('PWA & comportement hors-ligne', () => {
  test('enregistrement SW, cache, navigation hors-ligne, rechargement, persistance et reconnexion', async ({ page, context }) => {
    await page.addInitScript(() => {
      localStorage.setItem('modor_onboarding_accepted', 'true');
    });

    // 1. Premier chargement en ligne et attente du Service Worker actif
    await page.goto('/');
    const swStatus = await page.evaluate(async () => {
      if (!('serviceWorker' in navigator)) return { supported: false, ready: false, caches: [] as string[] };
      const reg = await navigator.serviceWorker.ready;
      const cacheNames = await caches.keys();
      return {
        supported: true,
        ready: Boolean(reg.active),
        scope: reg.scope,
        caches: cacheNames,
      };
    });

    expect(swStatus.supported).toBe(true);
    expect(swStatus.ready).toBe(true);
    expect(swStatus.caches.length).toBeGreaterThan(0);

    // Ajouter un favori avant passage hors-ligne
    await page.goto('/#garments');
    await page.getByRole('heading', { name: /Vertugadin/i }).first().click();
    const modal = page.getByRole('dialog', { name: /Détails du vêtement/i });
    await modal.getByRole('button', { name: /Ajouter aux favoris/i }).click();
    await modal.getByRole('button', { name: /Fermer la fiche/i }).click();

    // 2. Passage hors-ligne
    await context.setOffline(true);

    // 3. Rechargement complet hors-ligne et vérification des images en cache
    await page.reload();
    await expect(page.getByRole('heading', { name: /Catalogue des Vêtements & Structures/i })).toBeVisible();

    const firstImgLoaded = await page.evaluate(async () => {
      const img = document.querySelector('img');
      if (!img) return false;
      if (!img.complete) {
        await new Promise((resolve) => {
          img.addEventListener('load', resolve, { once: true });
          img.addEventListener('error', resolve, { once: true });
        });
      }
      return img.naturalWidth > 0;
    });
    expect(firstImgLoaded).toBe(true);

    // 4. Navigation hors-ligne vers les favoris et vérification de la persistance locale
    await page.goto('/#favorites');
    await expect(page.getByRole('heading', { name: /Vos Favoris & Sauvegardes/i })).toBeVisible();
    await expect(page.getByText(/Vertugadin/i).first()).toBeVisible();

    // 5. Reconnexion et vérification du cycle de mise à jour dans les paramètres système
    await context.setOffline(false);
    await page.getByRole('button', { name: /Paramètres système et mises à jour/i }).click();
    const settingsDialog = page.getByRole('dialog', { name: /Paramètres système/i });
    await expect(settingsDialog).toBeVisible();
    await settingsDialog.getByRole('button', { name: /Vérifier les mises à jour/i }).click();
    await expect(
      settingsDialog.getByText(/Votre application Modor est déjà à jour|nouvelle version a été téléchargée|Vérification effectuée/i),
    ).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(settingsDialog).toBeHidden();
  });
});

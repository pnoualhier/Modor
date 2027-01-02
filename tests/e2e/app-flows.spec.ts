import { test, expect } from '@playwright/test';

test.describe('Parcours essentiels de Modor', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('modor_onboarding_accepted', 'true');
    });
  });

  test('navigation entre les 8 univers et synchronisation par hash', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { level: 1 }).or(page.getByRole('heading', { name: /Frise|Chronologie|Modor/i }).first())).toBeVisible();

    const routes: Array<{ hash: string; text: RegExp }> = [
      { hash: '#comparator', text: /Comparateur de Silhouettes/i },
      { hash: '#anatomy', text: /Anatomie du Costume|Dissection/i },
      { hash: '#garments', text: /Catalogue des Vêtements & Structures/i },
      { hash: '#designers', text: /Panthéon|Créateurs/i },
      { hash: '#gallery', text: /Galerie/i },
      { hash: '#quiz', text: /Le Grand Quiz de la Mode Française/i },
      { hash: '#favorites', text: /Vos Favoris & Sauvegardes/i },
      { hash: '#timeline', text: /Modor/i },
    ];

    for (const route of routes) {
      await page.goto(`/${route.hash}`);
      await expect(page.getByText(route.text).first()).toBeVisible();
    }
  });

  test('filtre du vestiaire par public (femme, homme, enfant)', async ({ page }) => {
    await page.goto('/#garments');
    const group = page.getByRole('group', { name: /Filtrer par public/i });
    await expect(group).toBeVisible();

    await group.getByRole('button', { name: /^Homme/ }).click();
    await expect(page.getByText(/^53$/).first()).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Pourpoint' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Corset' })).toHaveCount(0);

    await group.getByRole('button', { name: /^Enfant/ }).click();
    await expect(page.getByRole('heading', { name: /Costume marin/ })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Pourpoint' })).toHaveCount(0);

    await group.getByRole('button', { name: /^Tous/ }).click();
    await expect(page.getByText(/^141$/).first()).toBeVisible();
  });

  test('recherche globale (Ctrl+K) et ouverture d’une fiche', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('button', { name: /Recherche/i }).first()).toBeVisible();

    await page.keyboard.press('Control+k');
    const dialog = page.getByRole('dialog', { name: /Recherche dans l'encyclopédie/i });
    await expect(dialog).toBeVisible();

    const input = dialog.locator('input[type="text"]');
    await input.fill('Crinoline');

    await expect(dialog.getByText(/Crinoline/i).first()).toBeVisible();
    await dialog.getByRole('button', { name: /Crinoline/i }).first().click();

    await expect(dialog).toBeHidden();
    await expect(page.getByText(/Crinoline/i).first()).toBeVisible();
  });

  test('persistance des favoris et notes personnelles après rechargement', async ({ page }) => {
    await page.goto('/#garments');
    await expect(page.getByRole('heading', { name: /Catalogue des Vêtements & Structures/i })).toBeVisible();

    // Ouvrir la première fiche vêtement et l'ajouter aux favoris
    await page.getByRole('heading', { name: /Vertugadin/i }).first().click();
    const modal = page.getByRole('dialog', { name: /Détails du vêtement/i });
    await expect(modal).toBeVisible();

    await modal.getByRole('button', { name: /Ajouter aux favoris/i }).click();
    await modal.getByRole('button', { name: /Fermer la fiche/i }).click();
    await expect(modal).toBeHidden();

    // Enregistrer une note locale via le schéma modor_user_data_v1
    await page.evaluate(() => {
      const raw = localStorage.getItem('modor_user_data_v1');
      const data = raw ? JSON.parse(raw) : { periodIds: [], garmentIds: [], designerIds: [], notes: {}, quizHistory: [] };
      data.notes = {
        ...(data.notes || {}),
        GAR_VERTUGADIN: 'Armature rigide en tambour du XVIe siècle.',
      };
      localStorage.setItem('modor_user_data_v1', JSON.stringify(data));
    });

    await page.reload();
    await page.goto('/#favorites');

    await expect(page.getByRole('heading', { name: /Vos Favoris & Sauvegardes/i })).toBeVisible();
    await expect(page.getByText(/Vertugadin/i).first()).toBeVisible();
    await expect(page.getByText(/Armature rigide en tambour du XVIe siècle\./i)).toBeVisible();
  });

  test('parcours du Grand Quiz : réponse, explication et question suivante', async ({ page }) => {
    await page.goto('/#quiz');
    await expect(page.getByRole('heading', { name: /Le Grand Quiz de la Mode Française/i })).toBeVisible();
    await expect(page.getByText(/Question 1 sur 18/i)).toBeVisible();

    // Sélectionner la première proposition dans la carte du quiz et valider
    const quizCard = page.locator('div.bg-white').filter({ hasText: /Question 1 sur 18/i }).first();
    await quizCard.locator('button').first().click();
    await quizCard.getByRole('button', { name: /Valider la réponse/i }).click();

    await expect(page.getByText(/Explication Historique/i)).toBeVisible();
    await page.getByRole('button', { name: /Question suivante/i }).click();
    await expect(page.getByText(/Question 2 sur 18/i)).toBeVisible();
  });

  test('accès à la landing page officielle et chargement des images', async ({ page }) => {
    await page.goto('/landing/');

    await expect(page).toHaveTitle(/Modor/i);
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/Cinq siècles de mode en France/i);

    // Vérifier qu'aucune image visible ne reste cassée
    const brokenImages = await page.evaluate(async () => {
      const imgs = Array.from(document.querySelectorAll('img'));
      imgs.forEach((img) => img.setAttribute('loading', 'eager'));
      await Promise.all(
        imgs.map((img) =>
          img.complete
            ? Promise.resolve()
            : new Promise((resolve) => {
                img.addEventListener('load', resolve, { once: true });
                img.addEventListener('error', resolve, { once: true });
              }),
        ),
      );
      return imgs.filter((img) => img.naturalWidth === 0).map((img) => img.getAttribute('src'));
    });

    expect(brokenImages).toEqual([]);
    await expect(page.getByRole('link', { name: /Lancer l'application interactive Modor/i })).toHaveAttribute('href', '/');
  });
});

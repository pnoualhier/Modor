import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { HISTORICAL_PERIODS } from '../data/periods';
import { HISTORICAL_GARMENTS } from '../data/garments';
import { HISTORICAL_DESIGNERS } from '../data/designers';
import { VALID_IMAGE_LICENSES } from '../services/validation';
import { ImageCredit } from '../types';

describe('Audit automatisé des ressources visuelles & provenance historique', () => {
  const allImages: { parent: string; image: ImageCredit }[] = [
    ...HISTORICAL_PERIODS.flatMap((p) => (p.images || []).map((img) => ({ parent: `Period ${p.id}`, image: img }))),
    ...HISTORICAL_GARMENTS.flatMap((g) => (g.images || []).map((img) => ({ parent: `Garment ${g.id}`, image: img }))),
    ...HISTORICAL_DESIGNERS.flatMap((d) => (d.images || []).map((img) => ({ parent: `Designer ${d.id}`, image: img }))),
  ];

  it('doit référencer exactement 226 ressources locales vérifiées (22 périodes + 162 vêtements + 42 créateurs)', () => {
    expect(allImages).toHaveLength(226);
  });

  it('chaque image référencée doit exister physiquement dans /public sans fichier vide', () => {
    const missingFiles: string[] = [];

    allImages.forEach(({ parent, image }) => {
      const relativePath = image.imageUrl.replace(/^\//, '');
      const fullPath = path.resolve(process.cwd(), 'public', relativePath);

      if (!fs.existsSync(fullPath)) {
        missingFiles.push(`${parent} -> ${image.imageUrl} (id: ${image.id})`);
      } else {
        const stats = fs.statSync(fullPath);
        if (stats.size < 100) {
          missingFiles.push(`${parent} -> ${image.imageUrl} (fichier vide ou trop petit: ${stats.size}b)`);
        }
      }
    });

    expect(missingFiles).toEqual([]);
  });

  it('chaque image doit posséder des métadonnées complètes, une licence normalisée et un sourceUrl précis', () => {
    const incompleteMetadata: string[] = [];
    const allowedLicenses = new Set<string>(VALID_IMAGE_LICENSES);

    allImages.forEach(({ parent, image }) => {
      const missing: string[] = [];
      if (!image.id) missing.push('id');
      if (!image.title?.trim()) missing.push('title');
      if (!image.author?.trim()) missing.push('author');
      if (!image.year?.trim()) missing.push('year');
      if (!image.institution?.trim()) missing.push('institution');
      if (!image.license?.trim() || !allowedLicenses.has(image.license)) {
        missing.push(`license("${image.license}")`);
      }
      if (!image.sourceUrl?.trim() || !/^https?:\/\//.test(image.sourceUrl)) {
        missing.push('sourceUrl');
      }
      if (!image.caption?.trim()) missing.push('caption');

      if (missing.length > 0) {
        incompleteMetadata.push(`${parent} (${image.id}): ${missing.join(', ')}`);
      }
    });

    expect(incompleteMetadata).toEqual([]);
  });

  it('chaque image doit avoir un type éditorial valide et résider sous /images/historical/', () => {
    allImages.forEach(({ image }) => {
      expect(['patrimoine', 'schema', 'reconstitution']).toContain(image.type);
      expect(image.imageUrl.startsWith('/images/historical/')).toBe(true);
    });
  });

  it('toutes les images du corpus doivent avoir des empreintes SHA-256 uniques et aucun fichier orphelin ne doit subsister sur disque', () => {
    const historicalDir = path.resolve(process.cwd(), 'public', 'images', 'historical');
    const filesOnDisk = fs.readdirSync(historicalDir).sort();
    const referencedFiles = allImages.map(({ image }) => path.basename(image.imageUrl)).sort();

    // Aucune ressource orpheline dans public/images/historical/
    expect(filesOnDisk).toEqual(referencedFiles);

    // Zéro doublon cryptographique SHA-256
    const hashToFiles = new Map<string, string[]>();
    for (const file of filesOnDisk) {
      const content = fs.readFileSync(path.join(historicalDir, file));
      const sha = crypto.createHash('sha256').update(content).digest('hex');
      const group = hashToFiles.get(sha) || [];
      group.push(file);
      hashToFiles.set(sha, group);
    }
    const duplicates = Array.from(hashToFiles.values()).filter((g) => g.length > 1);
    expect(duplicates).toEqual([]);
  });

  it('les schémas pédagogiques SVG doivent être syntaxiquement valides', () => {
    const svgSchemas = allImages.filter(({ image }) => image.imageUrl.endsWith('.svg'));
    expect(svgSchemas.length).toBeGreaterThanOrEqual(3);

    svgSchemas.forEach(({ image }) => {
      const fullPath = path.resolve(process.cwd(), 'public', image.imageUrl.replace(/^\//, ''));
      const content = fs.readFileSync(fullPath, 'utf-8');
      expect(content).toContain('<svg');
      expect(content).toContain('</svg>');
      expect(content).toContain('viewBox=');
    });
  });
});



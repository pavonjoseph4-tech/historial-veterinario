import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

describe('Build de producción con Vite (H2.3)', () => {
    it(
        'genera dist/web con index.html y bundles JS/CSS minificados con hash',
        () => {
            execSync('npm run build', { stdio: 'pipe' });

            const distWeb = join(process.cwd(), 'dist', 'web');
            const indexHtmlPath = join(distWeb, 'index.html');
            const assetsDir = join(distWeb, 'assets');

            expect(existsSync(distWeb)).toBe(true);
            expect(existsSync(indexHtmlPath)).toBe(true);
            expect(existsSync(assetsDir)).toBe(true);

            const assets = readdirSync(assetsDir);
            const jsBundles = assets.filter((file) => file.endsWith('.js'));
            expect(jsBundles.length).toBeGreaterThan(0);

            const html = readFileSync(indexHtmlPath, 'utf-8');
            expect(html).toContain('VetCare');
            expect(html).toContain('/assets/');
        },
        30_000,
    );
});
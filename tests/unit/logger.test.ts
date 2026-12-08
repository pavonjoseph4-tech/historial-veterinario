import { afterEach, describe, expect, it, vi } from 'vitest';
import { loadConfig } from '../../src/shared/config.ts';
import { isDebugEnabled, logger } from '../../src/shared/logger.ts';

const originalNodeEnv = process.env.NODE_ENV;
const originalDebug = process.env.DEBUG;
const originalDbUrl = process.env.DATABASE_URL;

afterEach(() => {
    process.env.NODE_ENV = originalNodeEnv;
    process.env.DEBUG = originalDebug;
    process.env.DATABASE_URL = originalDbUrl;
    vi.restoreAllMocks();
});

describe('Configuración por entorno y modo DEBUG (H2.2)', () => {
    it('emite logs de depuración en desarrollo cuando DEBUG=true', () => {
        process.env.NODE_ENV = 'development';
        process.env.DEBUG = 'true';
        const spy = vi.spyOn(console, 'log').mockImplementation(() => { });

        expect(isDebugEnabled()).toBe(true);
        logger.debug('Consulta clínica GET /api/pets');

        expect(spy).toHaveBeenCalledOnce();
        expect(spy.mock.calls[0]?.[0]).toContain('DEBUG Consulta clínica GET /api/pets');
    });

    it('no emite ningún log de depuración en producción aunque DEBUG=true', () => {
        process.env.NODE_ENV = 'production';
        process.env.DEBUG = 'true';
        process.env.DATABASE_URL = 'postgres://app:app@localhost:5433/app';
        const spy = vi.spyOn(console, 'log').mockImplementation(() => { });

        const cfg = loadConfig();
        expect(cfg.isProduction).toBe(true);
        expect(cfg.debug).toBe(false);
        expect(isDebugEnabled()).toBe(false);

        logger.debug('Traza sensible que no debe verse en producción');
        expect(spy).not.toHaveBeenCalled();
    });

    it('no emite logs de depuración cuando DEBUG=false', () => {
        process.env.NODE_ENV = 'development';
        process.env.DEBUG = 'false';
        const spy = vi.spyOn(console, 'log').mockImplementation(() => { });

        logger.debug('Mensaje silenciado');
        expect(spy).not.toHaveBeenCalled();
    });
});
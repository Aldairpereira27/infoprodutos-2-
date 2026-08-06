import { describe, expect, it } from 'vitest';
import { captureAttribution } from './capture';
import { appendAttributionToUrl } from './checkout';
import { createMemoryAttributionStorage } from './storage';

describe('preservacao de UTM na navegacao', () => {
  it('persiste a atribuicao do primeiro contato', () => {
    const storage = createMemoryAttributionStorage();
    const searchParams = new URLSearchParams('utm_source=meta&utm_campaign=lancamento');

    const snapshot = captureAttribution(searchParams, storage, { path: '/' });

    expect(snapshot.params).toEqual({ utm_source: 'meta', utm_campaign: 'lancamento' });
    expect(storage.get()).toEqual(snapshot);
  });

  it('preserva a atribuicao original ao navegar para uma pagina sem UTMs', () => {
    const storage = createMemoryAttributionStorage();
    const firstVisit = new URLSearchParams('utm_source=meta&utm_campaign=lancamento');
    captureAttribution(firstVisit, storage, { path: '/' });

    const secondVisit = new URLSearchParams('');
    const snapshot = captureAttribution(secondVisit, storage, { path: '/oferta' });

    expect(snapshot.params).toEqual({ utm_source: 'meta', utm_campaign: 'lancamento' });
    expect(snapshot.entryPath).toBe('/');
  });

  it('nao sobrescreve a atribuicao original mesmo se novos UTMs aparecerem sem override', () => {
    const storage = createMemoryAttributionStorage();
    captureAttribution(new URLSearchParams('utm_source=meta'), storage, { path: '/' });

    const snapshot = captureAttribution(new URLSearchParams('utm_source=google'), storage, {
      path: '/oferta',
    });

    expect(snapshot.params.utm_source).toBe('meta');
  });

  it('sobrescreve a atribuicao quando overrideExisting e true e ha novos parametros', () => {
    const storage = createMemoryAttributionStorage();
    captureAttribution(new URLSearchParams('utm_source=meta'), storage, { path: '/' });

    const snapshot = captureAttribution(new URLSearchParams('utm_source=google'), storage, {
      path: '/oferta',
      overrideExisting: true,
    });

    expect(snapshot.params.utm_source).toBe('google');
  });

  it('anexa os parametros de atribuicao preservados a URL de checkout', () => {
    const storage = createMemoryAttributionStorage();
    const snapshot = captureAttribution(
      new URLSearchParams('utm_source=meta&utm_campaign=lancamento&fbclid=abc123'),
      storage,
      { path: '/' },
    );

    const checkoutUrl = appendAttributionToUrl(
      'https://checkout.example.com/el-secreto-de-la-insulina',
      snapshot,
    );

    const url = new URL(checkoutUrl);
    expect(url.searchParams.get('utm_source')).toBe('meta');
    expect(url.searchParams.get('utm_campaign')).toBe('lancamento');
    expect(url.searchParams.get('fbclid')).toBe('abc123');
  });

  it('retorna a URL original quando nao ha snapshot de atribuicao', () => {
    const checkoutUrl = appendAttributionToUrl(
      'https://checkout.example.com/el-secreto-de-la-insulina',
      null,
    );

    expect(checkoutUrl).toBe('https://checkout.example.com/el-secreto-de-la-insulina');
  });
});

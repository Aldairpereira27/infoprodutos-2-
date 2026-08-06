import { describe, expect, it } from 'vitest';
import { parseAttributionParams } from './utm';

describe('parseAttributionParams', () => {
  it('extrai todos os parametros de atribuicao reconhecidos de uma URL', () => {
    const searchParams = new URLSearchParams(
      'utm_source=meta&utm_medium=cpc&utm_campaign=lancamento&utm_content=video1&utm_term=emagrecer&fbclid=abc123&src=ig&sck=xyz',
    );

    const result = parseAttributionParams(searchParams);

    expect(result).toEqual({
      utm_source: 'meta',
      utm_medium: 'cpc',
      utm_campaign: 'lancamento',
      utm_content: 'video1',
      utm_term: 'emagrecer',
      fbclid: 'abc123',
      src: 'ig',
      sck: 'xyz',
    });
  });

  it('preserva parametros parciais sem exigir todos os campos', () => {
    const searchParams = new URLSearchParams('utm_source=google');

    const result = parseAttributionParams(searchParams);

    expect(result).toEqual({ utm_source: 'google' });
  });

  it('ignora parametros desconhecidos e nao reconhecidos', () => {
    const searchParams = new URLSearchParams('utm_source=meta&ref=friend&random=1');

    const result = parseAttributionParams(searchParams);

    expect(result).toEqual({ utm_source: 'meta' });
  });

  it('retorna objeto vazio quando nao ha nenhum parametro de atribuicao', () => {
    const searchParams = new URLSearchParams('');

    const result = parseAttributionParams(searchParams);

    expect(result).toEqual({});
  });
});

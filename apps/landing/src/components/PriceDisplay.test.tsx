import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { PriceTag } from '@el-secreto/ui';

describe('renderizacao do preco', () => {
  it('exibe o preco formatado recebido via props', () => {
    render(<PriceTag formattedPrice="US$ 5,90" />);

    expect(screen.getByText('US$ 5,90')).toBeInTheDocument();
  });
});

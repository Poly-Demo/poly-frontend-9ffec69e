import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Navbar from './Navbar';
import PromoBanner from './PromoBanner';

describe('Navbar', () => {
  it('renders the promo banner', () => {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    const banner = screen.getByTestId('promo-banner');
    expect(banner.textContent?.replace(/\s+/g, ' ').trim()).toBe(
      'Free shipping on all orders over $50! Shop now and save.'
    );
  });
});

describe('PromoBanner', () => {
  it('renders the provided message', () => {
    render(<PromoBanner message="Hello world" />);

    expect(screen.getByTestId('promo-banner').textContent).toContain(
      'Hello world'
    );
  });
});

import { render, screen } from '@testing-library/react';
import Footer from './Footer';
import { navLinks, siteConfig } from '../config/site';

describe('Footer', () => {
  it('shows who to contact and how', () => {
    render(<Footer />);

    expect(screen.getByText(siteConfig.name)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: siteConfig.phone.display })).toHaveAttribute(
      'href',
      `tel:${siteConfig.phone.e164}`
    );
    expect(screen.getByText(siteConfig.address.postcode)).toBeInTheDocument();
  });

  it('links to every page', () => {
    render(<Footer />);

    navLinks.forEach(({ href, label }) => {
      expect(screen.getByRole('link', { name: label })).toHaveAttribute('href', href);
    });
  });

  it('renders the tagline and copyright line', () => {
    render(<Footer />);

    expect(
      screen.getByText(/Thoughtful design for everyday life. © \d{4} WD, Wales Design. All Rights Reserved./i)
    ).toBeInTheDocument();
  });
});

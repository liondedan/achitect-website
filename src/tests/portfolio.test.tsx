import { render, screen } from '@testing-library/react';
import PortfolioPage from '../pages/portfolio';

jest.mock('next/head', () => jest.requireActual('./helpers/mockHead'));

describe('PortfolioPage', () => {
  it('renders the heading and each project type', () => {
    render(<PortfolioPage />);

    expect(screen.getByRole('heading', { level: 1, name: /My Work/i })).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 2 }).length).toBeGreaterThanOrEqual(3);
  });

  it('gives every image alt text and links through to contact', () => {
    render(<PortfolioPage />);

    screen.getAllByRole('img').forEach((image) => {
      expect(image.getAttribute('alt')).toBeTruthy();
    });
    expect(screen.getByRole('link', { name: /Get in touch/i })).toHaveAttribute('href', '/contact');
  });
});

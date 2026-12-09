import { render, screen } from '@testing-library/react';
import AboutPage from '../pages/about';

jest.mock('next/head', () => jest.requireActual('./helpers/mockHead'));

describe('AboutPage', () => {
  it('renders the page header', () => {
    render(<AboutPage />);

    const heading = screen.getByRole('heading', { name: /about me/i, level: 1 });
    expect(heading).toBeInTheDocument();
    expect(heading.parentElement?.classList.contains('page-header')).toBe(true);
  });

  it('sets the title, description and Open Graph tags', () => {
    render(<AboutPage />);

    expect(document.title).toBe('About Me: Architectural Designer | Wales Design');
    expect(document.head.querySelector('meta[name="description"]')).toHaveAttribute(
      'content',
      expect.stringContaining('architectural designer')
    );
    expect(document.head.querySelector('meta[property="og:title"]')).toHaveAttribute(
      'content',
      'About Me: Architectural Designer | Wales Design'
    );
  });

  it('does not describe the designer with the protected title "architect"', () => {
    render(<AboutPage />);

    const description = document.head
      .querySelector('meta[name="description"]')
      ?.getAttribute('content');

    expect(document.title).not.toMatch(/\barchitect\b/i);
    expect(description).not.toMatch(/\barchitect\b/i);
  });
});

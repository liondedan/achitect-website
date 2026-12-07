import { render, screen } from '@testing-library/react';
import ContactPage from '../pages/contact';
import { siteConfig } from '../config/site';

jest.mock('next/head', () => jest.requireActual('./helpers/mockHead'));

describe('ContactPage', () => {
  it('renders a heading and the contact form', () => {
    render(<ContactPage />);

    expect(screen.getByRole('heading', { level: 1, name: /Contact Me/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/Name/i)).toBeInTheDocument();
  });

  it('makes the phone number a tappable link', () => {
    render(<ContactPage />);

    expect(screen.getByRole('link', { name: siteConfig.phone.display })).toHaveAttribute(
      'href',
      `tel:${siteConfig.phone.e164}`
    );
  });
});

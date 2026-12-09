import { render, screen } from '@testing-library/react';
import Home from '../pages/index';
import { processSteps } from '../data/process';
import { servicesData } from '../data/services';

jest.mock('next/head', () => jest.requireActual('./helpers/mockHead'));

describe('Home', () => {
  it('renders the hero with calls to action', () => {
    render(<Home />);

    expect(
      screen.getByRole('heading', { level: 1, name: /Architectural Designer in Pembrokeshire/i })
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Start a conversation/i })).toHaveAttribute('href', '/contact');
    expect(screen.getByRole('link', { name: /See my work/i })).toHaveAttribute('href', '/portfolio');
  });

  it('summarises the services and the process', () => {
    render(<Home />);

    servicesData.serviceSections.forEach((section) => {
      expect(screen.getByRole('heading', { level: 3, name: section.title })).toBeInTheDocument();
    });
    processSteps.forEach((step) => {
      expect(screen.getByText(step.title)).toBeInTheDocument();
    });
  });

  it('publishes business structured data without placeholder values', () => {
    render(<Home />);

    const script = document.querySelector('script[type="application/ld+json"]');
    expect(script).not.toBeNull();
    const schema = JSON.parse(script!.innerHTML);

    expect(schema['@type']).toBe('ProfessionalService');
    expect(schema.name).toBe('Wales Design');
    expect(JSON.stringify(schema)).not.toMatch(/your|example\.com|placeholder/i);
  });
});

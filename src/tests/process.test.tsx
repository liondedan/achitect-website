import { render, screen } from '@testing-library/react';
import ProcessPage from '../pages/process';
import { faqs, processSteps } from '../data/process';

jest.mock('next/head', () => jest.requireActual('./helpers/mockHead'));

describe('ProcessPage', () => {
  it('renders a heading', () => {
    render(<ProcessPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: /How I Work/i })
    ).toBeInTheDocument();
  });

  it('renders the process steps and common questions', () => {
    render(<ProcessPage />);

    processSteps.forEach((step) => {
      expect(screen.getByText(step.title)).toBeInTheDocument();
    });
    faqs.forEach((faq) => {
      expect(screen.getByText(faq.question)).toBeInTheDocument();
    });
  });
});

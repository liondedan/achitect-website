import { Faq, ProcessStep } from '../types/process';

export const processSteps: ProcessStep[] = [
  {
    title: 'Initial Chat',
    description: 'A free, informal conversation, in person or by phone, to explore your ideas, your budget and what might be possible.',
  },
  {
    title: 'Site Visit & Brief',
    description: 'I visit the site, get to know your aspirations and what you need, then prepare a detailed brief to guide the design.',
  },
  {
    title: 'Concept Design',
    description: 'I prepare sketches and ideas for your project. We refine them together until the brief works and feels right.',
  },
  {
    title: 'Planning & Permissions',
    description: 'I prepare and submit drawings for planning or listed building consent, and liaise with the local authority, ecologists and engineers on your behalf.',
  },
  {
    title: 'Detailed Design',
    description: 'I prepare technical drawings for building regulations and coordinate with engineers and specialists as needed, so the project is ready for construction.',
  },
  {
    title: 'On-site Support',
    description: 'I can help with choosing builders and reviewing quotes, and stay involved during the build, as much or as little as you need.',
  },
];

// Answers only restate what the rest of the site already says. Questions on
// fees and timescales are worth adding once the wording is agreed.
export const faqs: Faq[] = [
  {
    question: 'What does the first conversation cost?',
    answer:
      'Nothing. The initial chat is free and informal, in person or by phone.',
  },
  {
    question: 'Do I need planning permission?',
    answer:
      'It depends on the project and the site. Some work falls under permitted development, while listed buildings and sites in a National Park or Conservation Area need more care. I can advise early on, and prepare a lawful development certificate, planning or listed building consent application where one is needed.',
  },
  {
    question: 'Can you help with a listed building or a site in the National Park?',
    answer:
      'Yes. I prepare listed building consent applications and heritage impact statements, and liaise with the local authority, National Park and conservation officers on your behalf.',
  },
  {
    question: 'Do you stay involved once building work starts?',
    answer:
      'As much or as little as you need. I can help with choosing builders and reviewing quotes, and stay involved during the build through to completion.',
  },
  {
    question: 'Where do you work?',
    answer: 'Across Pembrokeshire and West Wales.',
  },
  {
    question: 'Can we work in Welsh?',
    answer: 'Yes. I’m a fluent Welsh speaker and happy to work in either Welsh or English.',
  },
];

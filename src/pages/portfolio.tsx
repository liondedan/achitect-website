import type { NextPage } from 'next';
import Seo from '../components/Seo';
import PortfolioSection from '../components/PortfolioSection';
import CallToAction from '../components/CallToAction';

const portfolioSections = [
  {
    title: 'Homes & Extensions',
    text: [
      'From modest additions to full new-builds, I design homes around how you live now and how that might change in future.',
    ],
    imageUrl: '/architect-wales-planning.jpg',
    imageAlt: 'Two sheep resting on a misty hillside above a valley',
  },
  {
    title: 'Barn Conversions & Rural Projects',
    text: [
      'Converting traditional stone barns and agricultural outbuildings to new uses, while respecting the landscape, the history and the fabric of the original building.',
    ],
    imageUrl: '/wales-architect-designs.jpg',
    imageAlt: 'Hands sketching a floor plan at a wooden desk',
  },
  {
    title: 'Listed Buildings & Conservation Areas',
    text: [
      'Design for listed buildings and sites in conservation areas. This includes working with conservation officers, preparing listed building consent applications, and detailing that respects the building’s heritage.',
    ],
    imageUrl: '/wales-architect-interior-design.jpg',
    imageAlt: 'Timber-lined interior with a full-height window looking out to trees and water',
  },
];

const PortfolioPage: NextPage = () => {
  return (
    <div className="page-container">
      <Seo
        title="Portfolio: Architectural Design Work"
        description="The kinds of projects I work on as an architectural designer: homes and extensions, barn conversions and rural projects, listed buildings and conservation areas."
        path="/portfolio"
      />

      <main className="main-content">
        <div className="page-header">
          <h1>My Work</h1>
          <div className="page-intro">
            <p>Over the past 30 years I’ve worked on a broad mix of projects, from commercial and rural community buildings to traditional renovations and modern homes. Each one is different, but I approach them all the same way: practically, and with an understanding of how people really use their space.</p>
            <p>Here are some of the project types I’ve worked on:</p>
          </div>
        </div>
        {portfolioSections.map((section) => (
          <PortfolioSection key={section.title} {...section} />
        ))}
        <CallToAction
          title="Ask for examples"
          text="If you’d like to know more about any of these types of projects, or discuss something specific you have in mind, I’d be happy to chat and provide some examples that I’ve worked on in the last few years."
        />
      </main>
    </div>
  );
};

export default PortfolioPage;

import type { NextPage } from 'next';
import Seo from '../components/Seo';
import ServicesContent from '../components/ServicesContent';
import CallToAction from '../components/CallToAction';
import { servicesData } from '../data/services';

const ServicesPage: NextPage = () => {
  return (
    <div className="page-container">
      <Seo
        title="Architectural Design Services"
        description="Architectural design, planning applications, listed building consent, measured surveys and co-ordination of the design and construction process."
        path="/services"
      />

      <main className="main-content">
        <ServicesContent data={servicesData} />
        <CallToAction />
      </main>
    </div>
  );
};

export default ServicesPage;

import type { NextPage } from 'next';
import Seo from '../components/Seo';
import AboutMeContent from '../components/AboutMeContent';
import CallToAction from '../components/CallToAction';
import { personSchema } from '../config/site';
import { aboutMeData } from '../data/about';

const AboutPage: NextPage = () => {
  const mainImage = aboutMeData.contentBlocks.find((block) => block.type === 'image');
  const mainImageUrl = mainImage?.type === 'image' ? mainImage.url : undefined;

  return (
    <div className="page-container">
      <Seo
        title="About Me: Architectural Designer"
        description="About me: a Welsh-speaking architectural designer with over 30 years of experience in Pembrokeshire and West Wales."
        path="/about"
        image={mainImageUrl}
        jsonLd={[personSchema(mainImageUrl)]}
      />

      <main className="main-content">
        <div className="page-header">
          <h1>About Me</h1>
        </div>
        <AboutMeContent data={aboutMeData} />
        <CallToAction />
      </main>
    </div>
  );
};

export default AboutPage;

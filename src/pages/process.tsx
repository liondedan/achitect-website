import type { NextPage } from 'next';
import Seo from '../components/Seo';
import ProcessTimeline from '../components/ProcessTimeline';
import CallToAction from '../components/CallToAction';
import { faqs, processSteps } from '../data/process';
import styles from '../styles/Process.module.css';

const ProcessPage: NextPage = () => {
  return (
    <div className="page-container">
      <Seo
        title="My Process: Initial Ideas to Final Details"
        description="How I work: a free initial chat, site visit and brief, concept design, planning permission, detailed design and support on site."
        path="/process"
      />

      <main className="main-content">
        <div className="page-header">
          <h1>How I Work</h1>
          <div className="page-intro">
            <p>A practical, supportive approach, from initial ideas to final details.</p>
            <p>Every project is different. But whether you’re planning a small extension or a full new-build, the process should be clear, and we work through it together.</p>
            <p>With over 30 years of experience, and strong working relationships with local authorities, consultants and trades, I am able to guide clients through the process step by step, keeping things on track and stress to a minimum.</p>
            <p>Here’s how I typically work:</p>
          </div>
        </div>

        <ProcessTimeline steps={processSteps} />

        <section className={`${styles.faq} section`} aria-labelledby="faq-title">
          <h2 id="faq-title">Common questions</h2>
          <dl className={styles.faqList}>
            {faqs.map((faq) => (
              <div key={faq.question} className={`${styles.faqItem} grid`}>
                <dt className="margin-col">{faq.question}</dt>
                <dd className="content-col">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="section grid">
          <p className={`${styles.closing} content-col`}>
            No two projects are the same, but my aim is always to keep things clear and practical, and to build the project around you.
          </p>
        </section>

        <CallToAction
          title="At the start of a project?"
          text="If you’re at the start of a project, or even just thinking about what’s possible, feel free to get in touch."
        />
      </main>
    </div>
  );
};

export default ProcessPage;

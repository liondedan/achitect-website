import Link from 'next/link';
import { siteConfig } from '../config/site';
import styles from './CallToAction.module.css';

interface CallToActionProps {
  title?: string;
  text?: string;
}

const CallToAction = ({
  title = 'Talk to me about your project',
  text = 'The first conversation is free and informal, in person or by phone. We can talk through your ideas, your budget and what might be possible.',
}: CallToActionProps) => {
  return (
    <section className={`${styles.cta} grid`} aria-labelledby="cta-title">
      <h2 id="cta-title" className="margin-col">{title}</h2>
      <div className="content-col">
        <p>{text}</p>
        <div className={`${styles.actions} button-row`}>
          <Link href="/contact" className="button">Get in touch</Link>
          <a href={`tel:${siteConfig.phone.e164}`} className="button button-secondary">
            Call {siteConfig.phone.display}
          </a>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;

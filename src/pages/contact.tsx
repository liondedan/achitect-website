import type { NextPage } from 'next';
import Seo from '../components/Seo';
import ContactForm from '../components/ContactForm';
import { businessSchema, siteConfig } from '../config/site';
import styles from '../styles/Contact.module.css';

const ContactPage: NextPage = () => {
  const { phone, email, address } = siteConfig;

  return (
    <div className="page-container">
      <Seo
        title="Contact Me"
        description="Get in touch about alterations, extensions, renovations and new homes across Pembrokeshire and West Wales."
        path="/contact"
        jsonLd={[businessSchema()]}
      />

      <main className="main-content">
        <div className="page-header">
          <h1>Contact Me</h1>
          <div className="page-intro">
            <p>If you have a project in mind, or a question about my work, please get in touch by phone or with the form below.</p>
          </div>
        </div>

        <div className="section grid">
          <address className={`${styles.details} margin-col`}>
            <p>
              <span className={styles.label}>Telephone</span>
              <a href={`tel:${phone.e164}`}>{phone.display}</a>
            </p>
            {email && (
              <p>
                <span className={styles.label}>Email</span>
                <a href={`mailto:${email}`}>{email}</a>
              </p>
            )}
            <p>
              <span className={styles.label}>Address</span>
              {address.street}
              <br />
              {address.locality}, {address.region}
              <br />
              {address.postcode}
            </p>
          </address>
          <div className="content-col">
            <ContactForm />
          </div>
        </div>
      </main>
    </div>
  );
};

export default ContactPage;

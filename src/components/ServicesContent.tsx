import React from 'react';
import { ServicesPageData } from '../types/services';
import styles from './ServicesContent.module.css';

interface ServicesContentProps {
  data: ServicesPageData;
}

const ServicesContent: React.FC<ServicesContentProps> = ({ data }) => {
  return (
    <>
      <div className="page-header">
        <h1>{data.intro.title}</h1>
        <div className="page-intro">
          <p>{data.intro.content}</p>
        </div>
      </div>
      {data.serviceSections.map((section) => (
        <section key={section.title} className="section grid">
          <h2 className="margin-col">{section.title}</h2>
          <div className="content-col">
            <p>{section.description}</p>
            <ul className={styles.serviceList}>
              {section.services.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </>
  );
};

export default ServicesContent;

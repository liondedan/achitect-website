import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './Hero.module.css';
import heroImage from '../../public/wales-architect.jpg';

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className="grid">
        <h1 className={styles.title}>
          Architectural Designer{' '}
          <span className={styles.place}>in Pembrokeshire & West Wales</span>
        </h1>
        <div className={`${styles.lead} content-col`}>
          <p className={styles.subtitle}>
            I’m a Welsh-speaking architectural designer with over 30 years of experience, including three decades as a director of a Wales-based architecture practice.
          </p>
          <div className="button-row">
            <Link href="/contact" className="button">Start a conversation</Link>
            <Link href="/portfolio" className="button button-secondary">See my work</Link>
          </div>
        </div>
      </div>
      <div className={styles.imageFrame}>
        <Image
          src={heroImage}
          alt="Pastel-coloured harbourside houses and boats reflected in wet sand at low tide"
          className={styles.image}
          sizes="(max-width: 1240px) 100vw, 1240px"
          fill
          priority
          placeholder="blur"
        />
      </div>
      <div className="grid">
        <div className={`${styles.body} content-col`}>
          <p>
            I’ve worked across the UK, but the work I enjoy most is designing homes for the people who live and work in them. I now work independently, concentrating on alterations, extensions, renovations and one-off homes.
          </p>
          <p>
            I know the area well and have long-standing working relationships across the region, and I stay hands-on from initial ideas to completion.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;

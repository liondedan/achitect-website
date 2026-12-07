import Link from "next/link";
import styles from "@/styles/Home.module.css";
import Hero from "@/components/Hero";
import Seo from "@/components/Seo";
import CallToAction from "@/components/CallToAction";
import { businessSchema } from "@/config/site";
import { servicesData } from "@/data/services";
import { processSteps } from "@/data/process";

export default function Home() {
  return (
    <>
      <Seo
        fullTitle
        title="Architectural Designer in Pembrokeshire & West Wales | Wales Design"
        description="Welsh-speaking architectural designer in Pembrokeshire and West Wales, specialising in alterations, extensions, renovations and planning permission. Contact Wales Design for a free initial chat."
        path="/"
        jsonLd={[businessSchema()]}
      />
      <main className="main-content">
        <Hero />

        <section className="section grid" aria-labelledby="home-services">
          <div className="margin-col">
            <h2 id="home-services">What I can help with</h2>
            <p className={styles.more}>
              <Link href="/services">All services</Link>
            </p>
          </div>
          <ul className={`${styles.services} content-col`}>
            {servicesData.serviceSections.map((section) => (
              <li key={section.title}>
                <h3>{section.title}</h3>
                <p>{section.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="section grid" aria-labelledby="home-process">
          <div className="margin-col">
            <h2 id="home-process">How I work</h2>
            <p className={styles.more}>
              <Link href="/process">The full process</Link>
            </p>
          </div>
          <ol className={`${styles.steps} content-col`}>
            {processSteps.map((step, index) => (
              <li key={step.title}>
                <span className={styles.stepNumber} aria-hidden="true">{index + 1}</span>
                <span>{step.title}</span>
              </li>
            ))}
          </ol>
        </section>

        <CallToAction />
      </main>
    </>
  );
}

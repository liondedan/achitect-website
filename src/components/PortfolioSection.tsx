import Image from 'next/image';
import styles from './PortfolioSection.module.css';

interface PortfolioSectionProps {
  title: string;
  text: string[];
  imageUrl: string;
  imageAlt: string;
}

const PortfolioSection: React.FC<PortfolioSectionProps> = ({ title, text, imageUrl, imageAlt }) => {
  return (
    <section className="section grid">
      <div className="margin-col">
        <h2 className={styles.title}>{title}</h2>
        {text.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
      <div className={`${styles.imageFrame} content-col`}>
        <Image
          src={imageUrl}
          alt={imageAlt}
          sizes="(max-width: 899px) 100vw, 800px"
          className={styles.image}
          fill
        />
      </div>
    </section>
  );
};

export default PortfolioSection;

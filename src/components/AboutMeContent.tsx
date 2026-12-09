import Image from 'next/image';
import { AboutMe } from '../types/about';
import styles from './AboutMeContent.module.css';

interface AboutMeContentProps {
  data: AboutMe;
}

/**
 * The first image is the portrait and sits in the margin column. The text
 * runs beside it in the order it is written, and any further images follow
 * the text.
 */
const AboutMeContent: React.FC<AboutMeContentProps> = ({ data }) => {
  const images = data.contentBlocks.filter((block) => block.type === 'image');
  const paragraphs = data.contentBlocks.filter((block) => block.type === 'text');
  const [portrait, ...otherImages] = images;

  return (
    <div className={`${styles.container} grid`}>
      {portrait && (
        <div className={`${styles.portrait} margin-col`}>
          <Image
            src={portrait.url}
            alt={portrait.altText}
            width={portrait.width}
            height={portrait.height}
            sizes="(max-width: 899px) 100vw, 380px"
            className={styles.portraitImage}
            priority
          />
        </div>
      )}
      <div className={`${styles.text} content-col`}>
        {paragraphs.map((block, index) => (
          <p key={index} className={index === 0 ? styles.lead : undefined}>
            {block.content}
          </p>
        ))}
        {otherImages.map((image) => (
          <div key={image.url} className={styles.figure}>
            <Image
              src={image.url}
              alt={image.altText}
              sizes="(max-width: 899px) 100vw, 800px"
              className={styles.figureImage}
              fill
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default AboutMeContent;

import { ProcessStep } from '../types/process';
import styles from './ProcessStepCard.module.css';

interface ProcessStepCardProps {
  step: ProcessStep;
  /** Position in the sequence, shown beside the title. */
  number?: number;
}

const ProcessStepCard: React.FC<ProcessStepCardProps> = ({ step, number }) => {
  return (
    <div className={`${styles.step} grid`}>
      <h3 className={`${styles.heading} margin-col`}>
        {number !== undefined && (
          <span className={styles.number} aria-hidden="true">{number}</span>
        )}
        <span>{step.title}</span>
      </h3>
      <p className="content-col">{step.description}</p>
    </div>
  );
};

export default ProcessStepCard;

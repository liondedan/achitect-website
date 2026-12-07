import { ProcessStep } from '../types/process';
import ProcessStepCard from './ProcessStepCard';
import styles from './ProcessTimeline.module.css';

interface ProcessTimelineProps {
  steps: ProcessStep[];
}

const ProcessTimeline: React.FC<ProcessTimelineProps> = ({ steps }) => {
  return (
    <ol className={styles.timeline}>
      {steps.map((step, index) => (
        <li key={step.title} className={styles.item}>
          <ProcessStepCard step={step} number={index + 1} />
        </li>
      ))}
    </ol>
  );
};

export default ProcessTimeline;

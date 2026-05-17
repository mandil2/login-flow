import styles from './ProgressBar.module.css';

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

export function ProgressBar({ currentStep, totalSteps }: ProgressBarProps) {
  const progress = `${(currentStep / totalSteps) * 100}%`;

  return (
    <div className={styles.wrapper} role="progressbar" aria-valuenow={currentStep} aria-valuemin={1} aria-valuemax={totalSteps}>
      <span className={styles.fill} style={{ width: progress }} />
    </div>
  );
}

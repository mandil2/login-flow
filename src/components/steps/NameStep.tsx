import type { StepProps } from '../../types';
import styles from './steps.module.css';

interface NameStepProps extends StepProps {}

function sanitizeName(value: string) {
  // Allow letters plus common name separators, while stripping numbers and symbols.
  return value.replace(/[^\p{L}\s'-]/gu, '');
}

export function NameStep({ formData, updateForm, errors, clearError }: NameStepProps) {
  return (
    <div className={styles.stepContent}>
      <h2 className={styles.panelTitle}>What is your name?</h2>

      <div className={styles.fieldGroup}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="firstName">
            First Name
          </label>
          <div className={styles.inputWrapper}>
            <input
              id="firstName"
              type="text"
              className={`${styles.input} ${errors.firstName ? styles.inputError : formData.firstName.trim() ? styles.inputSuccess : ''}`}
              value={formData.firstName}
              onChange={(e) => {
                updateForm({ firstName: sanitizeName(e.target.value) });
                clearError('firstName');
              }}
              placeholder="First Name"
              autoComplete="given-name"
              autoFocus
            />
            {formData.firstName.trim() && !errors.firstName && (
              <span className={styles.inputIcon}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--success-color)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </span>
            )}
          </div>
          {errors.firstName && (
            <p className={styles.errorMessage} role="alert">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              {errors.firstName}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="lastName">
            Last Name
          </label>
          <div className={styles.inputWrapper}>
            <input
              id="lastName"
              type="text"
              className={`${styles.input} ${errors.lastName ? styles.inputError : formData.lastName.trim() ? styles.inputSuccess : ''}`}
              value={formData.lastName}
              onChange={(e) => {
                updateForm({ lastName: sanitizeName(e.target.value) });
                clearError('lastName');
              }}
              placeholder="Last Name"
              autoComplete="family-name"
            />
            {formData.lastName.trim() && !errors.lastName && (
              <span className={styles.inputIcon}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--success-color)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </span>
            )}
          </div>
          {errors.lastName && (
            <p className={styles.errorMessage} role="alert">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              {errors.lastName}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

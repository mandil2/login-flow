import { useState } from 'react';
import type { StepProps } from '../../types';
import styles from './steps.module.css';

interface PasswordStepProps extends StepProps {}

export function PasswordStep({ formData, updateForm, errors, clearError }: PasswordStepProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const EyeIcon = ({ visible }: { visible: boolean }) => (
    visible ? (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </svg>
    ) : (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    )
  );

  return (
    <div className={styles.stepContent}>
      <h2 className={styles.panelTitle}>Create Password for your account</h2>

      <div className={styles.fieldGroup}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="password">
            Enter new password
          </label>
          <div className={styles.inputWrapper}>
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              className={`${styles.input} ${styles.inputWithAction} ${errors.password ? styles.inputError : ''}`}
              value={formData.password}
              onChange={(e) => {
                updateForm({ password: e.target.value });
                clearError('password');
              }}
              placeholder="Enter new password"
              autoComplete="new-password"
              autoFocus
            />
            <button
              type="button"
              className={styles.eyeBtn}
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              <EyeIcon visible={showPassword} />
            </button>
          </div>
          <p className={styles.helperText}>Must be atleast 6 characters</p>

          {errors.password && (
            <p className={styles.errorMessage} role="alert">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              {errors.password}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="confirmPassword">
            Confirm password
          </label>
          <div className={styles.inputWrapper}>
            <input
              id="confirmPassword"
              type={showConfirm ? 'text' : 'password'}
              className={`${styles.input} ${styles.inputWithAction} ${errors.confirmPassword ? styles.inputError : formData.confirmPassword && formData.password === formData.confirmPassword ? styles.inputSuccess : ''}`}
              value={formData.confirmPassword}
              onChange={(e) => {
                updateForm({ confirmPassword: e.target.value });
                clearError('confirmPassword');
              }}
              placeholder="Confirm password"
              autoComplete="new-password"
            />
            <button
              type="button"
              className={styles.eyeBtn}
              onClick={() => setShowConfirm((v) => !v)}
              aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
            >
              <EyeIcon visible={showConfirm} />
            </button>
          </div>
          <p className={styles.helperText}>Both passwords must match</p>
          {errors.confirmPassword && (
            <p className={styles.errorMessage} role="alert">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              {errors.confirmPassword}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

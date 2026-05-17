import type { StepProps } from '../../types';
import styles from './steps.module.css';

interface MobileNumberStepProps extends StepProps {}

function limitMobileNumber(value: string) {
  return value.replace(/\D/g, '').slice(0, 10);
}

export function MobileNumberStep({
  formData,
  updateForm,
  errors,
  clearError,
}: MobileNumberStepProps) {
  const hasError = !!errors.mobileNumber;

  return (
    <div className={styles.stepContent}>
      <h2 className={styles.panelTitle}>OTP Verification</h2>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="mobileNumber">
          Mobile Number
        </label>
        <div className={styles.phoneRow}>
          <select
            className={styles.countrySelect}
            value={formData.countryCode}
            onChange={(e) => updateForm({ countryCode: e.target.value })}
            aria-label="Country code"
          >
            <option value="+91">+91</option>
            <option value="+1">+1</option>
            <option value="+44">+44</option>
          </select>
          <input
            id="mobileNumber"
            type="tel"
            inputMode="numeric"
            className={`${styles.input} ${hasError ? styles.inputError : ''}`}
            value={formData.mobileNumber}
            onChange={(e) => {
              // Keep the mobile number numeric and capped at the 10 digits shown in the design.
              updateForm({ mobileNumber: limitMobileNumber(e.target.value) });
              clearError('mobileNumber');
            }}
            placeholder="8123456789"
            maxLength={10}
            autoComplete="tel-national"
            autoFocus
          />
        </div>
        {hasError && (
          <p className={styles.errorMessage} role="alert">
            {errors.mobileNumber}
          </p>
        )}
      </div>
    </div>
  );
}

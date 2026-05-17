import { useRef, useEffect, useCallback } from 'react';
import type { StepProps } from '../../types';
import styles from './steps.module.css';

interface OTPStepProps extends StepProps {}

const OTP_LENGTH = 4;

export function OTPStep({ formData, updateForm, errors, clearError }: OTPStepProps) {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    // Focus the first empty OTP box so users can continue from a partially entered code.
    const firstEmpty = formData.otp.findIndex((d) => d === '');
    const focusIdx = firstEmpty === -1 ? OTP_LENGTH - 1 : firstEmpty;
    inputRefs.current[focusIdx]?.focus();
  }, []);

  const handleChange = useCallback((index: number, value: string) => {
    // Accept only the last typed digit. This also handles mobile keyboards cleanly.
    const digit = value.replace(/\D/g, '').slice(-1);
    const newOtp = [...formData.otp];
    newOtp[index] = digit;
    updateForm({ otp: newOtp });
    clearError('otp');

    // Move forward after a valid digit to keep the OTP entry fast.
    if (digit && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  }, [formData.otp, updateForm, clearError]);

  const handleKeyDown = useCallback((index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    // Backspace clears the current box first, then moves backward through the code.
    if (e.key === 'Backspace') {
      if (formData.otp[index]) {
        const newOtp = [...formData.otp];
        newOtp[index] = '';
        updateForm({ otp: newOtp });
      } else if (index > 0) {
        inputRefs.current[index - 1]?.focus();
        const newOtp = [...formData.otp];
        newOtp[index - 1] = '';
        updateForm({ otp: newOtp });
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  }, [formData.otp, updateForm]);

  const handlePaste = useCallback((e: React.ClipboardEvent) => {
    e.preventDefault();
    // Support pasting the whole OTP into any box by distributing digits left to right.
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, OTP_LENGTH);
    if (!pasted) return;
    const newOtp = [...formData.otp];
    pasted.split('').forEach((char, i) => { newOtp[i] = char; });
    updateForm({ otp: newOtp });
    clearError('otp');
    const nextFocus = Math.min(pasted.length, OTP_LENGTH - 1);
    inputRefs.current[nextFocus]?.focus();
  }, [formData.otp, updateForm, clearError]);

  const handleResend = () => {
    // Reset the UI state for a newly requested code.
    updateForm({ otp: ['', '', '', ''] });
    clearError('otp');
    inputRefs.current[0]?.focus();
  };

  const hasError = !!errors.otp;

  return (
    <div className={styles.stepContent}>
      <h2 className={styles.panelTitle}>OTP Verification</h2>
      <p className={styles.otpSubcopy}>
        An OTP has been sent to your mobile number
      </p>

      <div className={styles.otpRow} onPaste={handlePaste}>
        {formData.otp.map((digit, i) => (
          <input
            key={i}
            ref={(el) => { inputRefs.current[i] = el; }}
            className={`${styles.otpInput} ${digit ? styles.otpFilled : ''} ${hasError ? styles.otpError : ''}`}
            type="tel"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            onFocus={(e) => e.target.select()}
            aria-label={`OTP digit ${i + 1}`}
          />
        ))}
      </div>

      {hasError && (
        <p className={styles.errorMessage} role="alert">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          {errors.otp}
        </p>
      )}

      <div className={styles.resendRow}>
        <p className={styles.resendTimer}>
          Did not receive OTP?{' '}
          <button className={styles.resendBtn} onClick={handleResend} type="button">
            Resend OTP
          </button>
        </p>
      </div>
    </div>
  );
}

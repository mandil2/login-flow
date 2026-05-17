import type { ReactNode } from 'react';
import type { FormData } from '../../types';
import styles from './SuccessModal.module.css';

interface SuccessModalProps {
  formData: FormData;
  onDashboard: () => void;
}

export function SuccessModal({ formData, onDashboard }: SuccessModalProps) {
  const fullName = `${formData.firstName} ${formData.lastName}`.trim();
  const mobileNumber = `${formData.countryCode} ${formData.mobileNumber}`.trim();

  const rows: { label: string; value: string; icon: ReactNode }[] = [
    {
      label: 'Account Type',
      value: formData.accountType === 'personal' ? 'Personal' : 'Business',
      icon: (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {formData.accountType === 'personal' ? (
            <>
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </>
          ) : (
            <>
              <rect x="2" y="7" width="20" height="14" rx="2" />
              <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
            </>
          )}
        </svg>
      ),
    },
    {
      label: 'Name',
      value: fullName || '—',
      icon: (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      ),
    },
    {
      label: 'Mobile Number',
      value: mobileNumber || '—',
      icon: (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.64A2 2 0 012.18 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.18 6.18l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 15z" />
        </svg>
      ),
    },
  ];

  return (
    <div className={styles.overlay}>
      <div className={styles.modal} role="dialog" aria-modal="true" aria-labelledby="success-title">
        {/* Icon */}
        <div className={styles.iconWrap}>
          <div className={styles.iconBg}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
        </div>

        <h2 className={styles.title} id="success-title">You're all set!</h2>
        <p className={styles.subtitle}>Here's a quick summary of your account details</p>

        {/* Summary */}
        <div className={styles.summary}>
          {rows.map(({ label, value, icon }) => (
            <div key={label} className={styles.summaryRow}>
              <div className={styles.summaryLabel}>
                <span className={styles.summaryIcon}>{icon}</span>
                {label}
              </div>
              <span className={styles.summaryValue}>{value}</span>
            </div>
          ))}
        </div>

        <p className={styles.successNote}>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
            <path d="m9 12 2 2 4-4" />
          </svg>
          Your account is secured with bank-grade security
        </p>

        <button className={styles.dashBtn} onClick={onDashboard} type="button">
          Go To Dashboard
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
      </div>
    </div>
  );
}

import type { StepProps } from "../../types";
import type { AccountType } from "../../types";
import type { ReactNode } from "react";
import styles from "./steps.module.css";

interface AccountTypeStepProps extends StepProps {}

const options: {
  value: AccountType;
  label: string;
  description: string;
  icon: ReactNode;
}[] = [
  {
    value: "personal",
    label: "Personal",
    description: "For individual use and personal projects",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    value: "business",
    label: "Business",
    description: "For teams and organizations",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
        <line x1="12" y1="12" x2="12" y2="16" />
        <line x1="10" y1="14" x2="14" y2="14" />
      </svg>
    ),
  },
];

export function AccountTypeStep({
  formData,
  updateForm,
  errors,
  clearError,
}: AccountTypeStepProps) {
  const handleSelect = (value: AccountType) => {
    updateForm({ accountType: value });
    clearError("accountType");
  };

  return (
    <div className={styles.stepContent}>
      <p className={styles.accountIntro}>
        To join us tell us what type of account you are opening
      </p>

      <div className={styles.optionGrid}>
        {options.map((opt) => {
          const isSelected = formData.accountType === opt.value;
          return (
            <button
              key={opt.value}
              className={`${styles.optionCard} ${isSelected ? styles.optionSelected : ""}`}
              onClick={() => handleSelect(opt.value)}
              aria-pressed={isSelected}
              type="button"
            >
              <div
                className={`${styles.optionIcon} ${isSelected ? styles.optionIconSelected : ""}`}
              >
                {opt.icon}
              </div>
              <div className={styles.optionText}>
                <span className={styles.optionLabel}>{opt.label}</span>
                <span className={styles.optionDescription}>
                  {opt.description}
                </span>
              </div>
              <div
                className={`${styles.radio} ${isSelected ? styles.radioSelected : ""}`}
              >
                {isSelected && <div className={styles.radioDot} />}
              </div>
            </button>
          );
        })}
      </div>

      {errors.accountType && (
        <p className={styles.errorMessage} role="alert">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          {errors.accountType}
        </p>
      )}
    </div>
  );
}

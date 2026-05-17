import { useMultiStep } from './hooks/useMultiStep';
import { ProgressBar } from './components/ProgressBar';
import { Illustration } from './components/Illustration';
import { AccountTypeStep } from './components/steps/AccountTypeStep';
import { MobileNumberStep } from './components/steps/MobileNumberStep';
import { OTPStep } from './components/steps/OTPStep';
import { NameStep } from './components/steps/NameStep';
import { PasswordStep } from './components/steps/PasswordStep';
import { SuccessModal } from './components/SuccessModal';
import styles from './App.module.css';

export default function App() {
  const {
    step,
    totalSteps,
    formData,
    errors,
    isLoading,
    isSuccess,
    updateForm,
    clearError,
    goNext,
    goBack,
    reset,
  } = useMultiStep();

  // Every step receives the same form contract, keeping individual step components small.
  const stepProps = { formData, updateForm, errors, clearError };

  return (
    <div className={styles.page}>
      <main className={styles.shell}>
        <section className={styles.left} aria-label="Create your account">
          <div className={styles.header}>
            <p className={styles.tag}>Let's get started</p>
            <h1 className={styles.title}>Create your account</h1>
            <p className={styles.subtitle}>Follow the steps to create your account</p>
          </div>
          <Illustration />
        </section>

        <section className={styles.formPanel} aria-label="Account creation form">
          <div className={styles.progressWrap}>
            <ProgressBar currentStep={step} totalSteps={totalSteps} />
          </div>
          <div className={styles.formArea} key={step}>
            {/* The key remounts each step so autofocus and entry animations run consistently. */}
            {step === 1 && <AccountTypeStep {...stepProps} />}
            {step === 2 && <MobileNumberStep {...stepProps} />}
            {step === 3 && <OTPStep {...stepProps} />}
            {step === 4 && <NameStep {...stepProps} />}
            {step === 5 && <PasswordStep {...stepProps} />}
          </div>

          <div className={styles.nav}>
            <button
              className={styles.backBtn}
              onClick={goBack}
              disabled={step === 1 || isLoading}
              type="button"
            >
              Back
            </button>
            <button
              className={`${styles.nextBtn} ${isLoading ? styles.nextBtnLoading : ''}`}
              onClick={goNext}
              disabled={isLoading}
              type="button"
            >
              {isLoading ? (
                <span className={styles.spinner} aria-hidden="true" />
              ) : null}
              {isLoading ? 'Creating...' : step === totalSteps ? 'Finish' : 'Continue'}
            </button>
          </div>
        </section>
      </main>

      {isSuccess && (
        <SuccessModal formData={formData} onDashboard={reset} />
      )}
    </div>
  );
}

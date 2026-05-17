import { useState, useCallback } from 'react';
import type { FormData, Step } from '../types';

const TOTAL_STEPS = 5;

// Keep every field in one object so each step can preserve previously entered data.
const initialFormData: FormData = {
  accountType: null,
  countryCode: '+91',
  mobileNumber: '',
  otp: ['', '', '', ''],
  firstName: '',
  lastName: '',
  password: '',
  confirmPassword: '',
};

const NAME_PATTERN = /^[\p{L}]+(?:[\s'-][\p{L}]+)*$/u;

export function useMultiStep() {
  const [step, setStep] = useState<Step>(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const updateForm = useCallback((updates: Partial<FormData>) => {
    setFormData((prev) => ({ ...prev, ...updates }));
  }, []);

  // Clear only the field the user is actively fixing, leaving unrelated errors visible.
  const clearError = useCallback((field: string) => {
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }, []);

  const validate = useCallback((): boolean => {
    const newErrors: Record<string, string> = {};

    // Each step validates only the fields currently visible in the form.
    if (step === 1) {
      if (!formData.accountType) {
        newErrors.accountType = 'Please select an account type';
      }
    }

    if (step === 2) {
      // Store the formatted value, but validate against digits only.
      const digitsOnly = formData.mobileNumber.replace(/\D/g, '');
      if (!digitsOnly) {
        newErrors.mobileNumber = 'Please enter your mobile number';
      } else if (digitsOnly.length < 10) {
        newErrors.mobileNumber = 'Please enter a valid mobile number';
      } else if (digitsOnly.length > 10) {
        newErrors.mobileNumber = 'Mobile number must be 10 digits';
      }
    }

    if (step === 3) {
      // The OTP is stored as separate boxes for UI control, then joined for validation.
      const otpStr = formData.otp.join('');
      if (otpStr.length < 4) {
        newErrors.otp = 'Please enter the complete 4-digit code';
      } else if (!/^\d{4}$/.test(otpStr)) {
        newErrors.otp = 'OTP must contain only numbers';
      }
    }

    if (step === 4) {
      if (!formData.firstName.trim()) {
        newErrors.firstName = 'First name is required';
      } else if (formData.firstName.trim().length < 2) {
        newErrors.firstName = 'First name must be at least 2 characters';
      } else if (!NAME_PATTERN.test(formData.firstName.trim())) {
        newErrors.firstName = 'First name can contain letters only';
      }
      if (!formData.lastName.trim()) {
        newErrors.lastName = 'Last name is required';
      } else if (formData.lastName.trim().length < 2) {
        newErrors.lastName = 'Last name must be at least 2 characters';
      } else if (!NAME_PATTERN.test(formData.lastName.trim())) {
        newErrors.lastName = 'Last name can contain letters only';
      }
    }

    if (step === 5) {
      if (!formData.password) {
        newErrors.password = 'Password is required';
      } else if (formData.password.length < 6) {
        newErrors.password = 'Password must be at least 6 characters';
      }
      if (!formData.confirmPassword) {
        newErrors.confirmPassword = 'Please confirm your password';
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [step, formData]);

  const goNext = useCallback(async () => {
    if (!validate()) return;

    if (step < TOTAL_STEPS) {
      setStep((s) => (s + 1) as Step);
    } else {
      // Simulate the final submit before showing the success summary modal.
      setIsLoading(true);
      await new Promise((res) => setTimeout(res, 1500));
      setIsLoading(false);
      setIsSuccess(true);
    }
  }, [step, validate]);

  const goBack = useCallback(() => {
    if (step > 1) {
      setStep((s) => (s - 1) as Step);
      setErrors({});
    }
  }, [step]);

  const reset = useCallback(() => {
    setStep(1);
    setFormData(initialFormData);
    setErrors({});
    setIsSuccess(false);
  }, []);

  return {
    step,
    totalSteps: TOTAL_STEPS,
    formData,
    errors,
    isLoading,
    isSuccess,
    updateForm,
    clearError,
    goNext,
    goBack,
    reset,
  };
}

export type AccountType = 'personal' | 'business';

export interface FormData {
  accountType: AccountType | null;
  countryCode: string;
  mobileNumber: string;
  otp: string[];
  firstName: string;
  lastName: string;
  password: string;
  confirmPassword: string;
}

export type Step = 1 | 2 | 3 | 4 | 5;

export interface StepProps {
  formData: FormData;
  updateForm: (updates: Partial<FormData>) => void;
  errors: Record<string, string>;
  clearError: (field: string) => void;
}

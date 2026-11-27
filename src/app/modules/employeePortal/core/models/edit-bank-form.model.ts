export interface EditBankForm {
  bankName: string;
  iban: string;
  accountNumber: string;
  holderName: string;
  branch: string;
  swift: string;
}

export interface EditBankFormResult {
  success: boolean;
  data?: EditBankForm;
  message?: string;
}
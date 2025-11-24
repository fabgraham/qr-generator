export interface ContactData {
  name: string;
  phone: string;
  email: string;
  organization: string;
  website: string;
}

export interface QRState {
  inputType: 'url' | 'text' | 'contact';
  data: string;
  isGenerating: boolean;
  error: string | null;
}

export type InputType = 'url' | 'text' | 'contact';

export type Screen = 'login' | 'signup' | 'forgot' | 'home';

export interface ValidationState {
  field: string;
  message: string;
  isValid: boolean;
}

export interface User {
  username?: string;
  email?: string;
  password?: string;
}

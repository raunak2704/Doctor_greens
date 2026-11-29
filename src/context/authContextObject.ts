import { createContext } from 'react';

export interface DemoUser {
  readonly name: string;
  readonly shortName: string;
  readonly email: string;
}

export interface AuthContextValue {
  readonly isLoggedIn: boolean;
  readonly user: DemoUser | null;
  readonly login: () => void;
  readonly logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export type UserId = string;

export interface User {
  id: UserId;
  name: string;
  email: string;
  login: string;
  phone: string;
  passwordHash: string;
  createdAt: string;
}


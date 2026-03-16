import { apiFetch } from './client';

export interface RegisterRequest {
  name: string;
  email: string;
  login: string;
  phone: string;
  password: string;
}

export interface LoginRequest {
  loginOrEmailOrPhone: string;
  password: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  login: string;
  phone: string;
}

export function register(data: RegisterRequest): Promise<AuthUser> {
  return apiFetch<AuthUser, RegisterRequest>('/auth/register', {
    method: 'POST',
    body: data,
  });
}

export function login(data: LoginRequest): Promise<AuthUser> {
  return apiFetch<AuthUser, LoginRequest>('/auth/login', {
    method: 'POST',
    body: data,
  });
}


import { fileURLToPath } from 'node:url';

import { ENV } from '../config/env.js';
import type { User } from '../types/user.js';
import { generateId } from '../utils/id.js';
import { hashPassword, verifyPassword } from '../utils/hash.js';
import { readJsonFile, writeJsonFile } from '../utils/fileDb.js';

const usersPath = fileURLToPath(new URL('users.json', ENV.DATA_DIR));

async function getAllUsers(): Promise<User[]> {
  return readJsonFile<User[]>(usersPath, []);
}

async function saveAllUsers(users: User[]): Promise<void> {
  await writeJsonFile<User[]>(usersPath, users);
}

export interface RegisterPayload {
  name: string;
  email: string;
  login: string;
  phone: string;
  password: string;
}

export interface LoginPayload {
  loginOrEmailOrPhone: string;
  password: string;
}

export async function registerUser(payload: RegisterPayload): Promise<User> {
  const users = await getAllUsers();

  const exists = users.find(
    (u) => u.email === payload.email || u.login === payload.login || u.phone === payload.phone,
  );

  if (exists) {
    throw new Error('User with same email/login/phone already exists');
  }

  const now = new Date().toISOString();

  const user: User = {
    id: generateId(),
    name: payload.name,
    email: payload.email,
    login: payload.login,
    phone: payload.phone,
    passwordHash: hashPassword(payload.password),
    createdAt: now,
  };

  users.push(user);
  await saveAllUsers(users);

  return user;
}

export async function validateUserCredentials(
  payload: LoginPayload,
): Promise<User | undefined> {
  const users = await getAllUsers();

  const user = users.find(
    (u) =>
      u.login === payload.loginOrEmailOrPhone ||
      u.email === payload.loginOrEmailOrPhone ||
      u.phone === payload.loginOrEmailOrPhone,
  );

  if (!user) {
    return undefined;
  }

  const isValid = verifyPassword(payload.password, user.passwordHash);

  if (!isValid) {
    return undefined;
  }

  return user;
}


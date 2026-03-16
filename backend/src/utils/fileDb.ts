import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';

export async function readJsonFile<T>(path: string, fallback: T): Promise<T> {
  try {
    const content = await readFile(path, 'utf-8');
    return JSON.parse(content) as T;
  } catch (error) {
    return fallback;
  }
}

export async function writeJsonFile<T>(path: string, data: T): Promise<void> {
  const dir = dirname(path);
  await mkdir(dir, { recursive: true });
  const json = JSON.stringify(data, null, 2);
  await writeFile(path, json, 'utf-8');
}


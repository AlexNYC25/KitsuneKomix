import type{ Dirent } from 'node:fs';
import { readdir } from 'node:fs/promises';

export const listDirectories = async (path: string): Promise<string[]> => {
  const entries: Dirent[] = await readdir(path, {
    withFileTypes: true
  })

  const directories: Dirent[] = entries.filter(entry => entry.isDirectory())

  const directoryNames: string[] = directories.map(dir => dir.name)

  return directoryNames
}
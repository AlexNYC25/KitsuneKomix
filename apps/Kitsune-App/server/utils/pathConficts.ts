import path from "node:path";

const isSameOrSubdirectory = (parent: string, child: string): boolean => {
  const relative = path.relative(parent, child);
  return !relative.startsWith("..") && !path.isAbsolute(relative);
};

export const hasConflict = (newPath: string, existingPaths: string[]): boolean => {
  for (const existingPath of existingPaths) {
    if (
      isSameOrSubdirectory(existingPath, newPath) ||
      isSameOrSubdirectory(newPath, existingPath)
    ) {
      return true;
    }
  }
  return false;
};
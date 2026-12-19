import { redirects } from '../../vercel.json';

export interface MigrationPath {
  oldPath: string;
  newPath: string;
  action: "preserve" | "redirect" | "canonical";
  notes: string;
}

export const urlMigrationMap: MigrationPath[] = [
  ...['/', '/menu', '/gallery', '/blog', '/contact'].map(path => ({
    oldPath: path,
    newPath: path,
    action: 'preserve' as const,
    notes: 'Canonical page',
  })),
  ...redirects.map(({ source, destination, statusCode }) => ({
    oldPath: source,
    newPath: destination,
    action: 'redirect' as const,
    notes: `HTTP ${statusCode} from vercel.json`,
  })),
];

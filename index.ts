import { drizzle } from 'drizzle-orm/better-sqlite3';
import Database from 'better-sqlite3';
import path from 'path';
import * as schema from './schema';

const dbPath = process.env.DATABASE_URL || 'file:./db.sqlite';
const dbFile = dbPath.replace('file:', '');

const sqlite = new Database(dbFile);
sqlite.pragma('journal_mode = WAL');

export const db = drizzle(sqlite, { schema });

export type Database = typeof db;

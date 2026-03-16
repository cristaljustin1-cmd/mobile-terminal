import { Database } from '@nozbe/watermelondb';
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';
import { migrations } from './migrations';
import schema from './schema';
import AccessCode from './AccessCode';
import DevConfig from './DevConfig';
import Whitelist from './Whitelist';

const adapter = new SQLiteAdapter({
  schema,
  migrations,
  jsi: true,
  onSetUpError: error => {
    console.error("Database failed to load", error);
  }
});

export const database = new Database({
  adapter,
  modelClasses: [AccessCode, DevConfig, Whitelist],
});
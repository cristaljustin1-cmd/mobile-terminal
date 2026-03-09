import { Database } from '@nozbe/watermelondb';
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';
import { migrations } from './migrations'; // ← add this
import schema from './schema';
import Student from './Student';
import AccessCode from './AccessCode';
import DevConfig from './DevConfig';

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
  modelClasses: [Student, AccessCode, DevConfig],
});
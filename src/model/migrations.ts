import { schemaMigrations, createTable, addColumns } from '@nozbe/watermelondb/Schema/migrations';

export const migrations = schemaMigrations({
  migrations: [
    {
      toVersion: 2,
      steps: [
        createTable({
          name: 'access_codes',
          columns: [
            { name: 'code', type: 'string' },
            { name: 'created_at', type: 'number' },
          ],
        }),
        createTable({
          name: 'dev_configs',
          columns: [
            { name: 'server', type: 'string' },
            { name: 'port', type: 'string' },
            { name: 'terminal_code', type: 'string' },
            { name: 'updated_at', type: 'number' },
          ],
        }),
      ],
    },
    {
      toVersion: 3, // ← NEW migration
      steps: [
        addColumns({
          table: 'whitelist',
          columns: [
            { name: 'card_uid', type: 'string' }, // ← NEW
          ],
        }),
      ],
    },
  ],
});
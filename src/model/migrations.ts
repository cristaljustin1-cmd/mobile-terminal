import { schemaMigrations, createTable } from '@nozbe/watermelondb/Schema/migrations';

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
      toVersion: 3,
      steps: [],
    },
    {
      toVersion: 4,
      steps: [],
    },
    {
      toVersion: 5,
      steps: [
        createTable({
          name: 'whitelist',
          columns: [
            { name: 'card_serial', type: 'string', isIndexed: true },
            { name: 'id_number', type: 'string' },
            { name: 'expiry_date', type: 'string' },
            { name: 'ds_action', type: 'string' },
            { name: 'data_sync_id', type: 'number' },
          ],
        }),
      ],
    },
  ],
});
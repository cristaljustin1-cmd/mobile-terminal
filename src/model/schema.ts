import { appSchema, tableSchema } from '@nozbe/watermelondb';

export default appSchema({
  version: 5,
  tables: [
    tableSchema({
      name: 'access_codes',
      columns: [
        { name: 'code', type: 'string' },
        { name: 'created_at', type: 'number' },
      ],
    }),
    tableSchema({
      name: 'dev_configs',
      columns: [
        { name: 'server', type: 'string' },
        { name: 'port', type: 'string' },
        { name: 'terminal_code', type: 'string' },
        { name: 'updated_at', type: 'number' },
      ],
    }),
    tableSchema({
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
});
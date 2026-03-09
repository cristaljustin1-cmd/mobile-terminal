import { appSchema, tableSchema } from '@nozbe/watermelondb';

export default appSchema({
  version: 3,
  tables: [
    tableSchema({
      name: 'whitelist',
      columns: [
        { name: 'student_id', type: 'string' },
        { name: 'full_name', type: 'string' },
        { name: 'status', type: 'string' }, 
      ],
    }),
    tableSchema({
      name: 'timekeeping_logs',
      columns: [
        { name: 'student_id', type: 'string' },
        { name: 'log_type', type: 'string' }, 
        { name: 'created_at', type: 'number' },
      ],
    }),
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
    { name: 'student_id', type: 'string' },
    { name: 'full_name', type: 'string' },
    { name: 'status', type: 'string' },
    { name: 'card_uid', type: 'string' }, // ← NEW
  ],
}),

  ],
});
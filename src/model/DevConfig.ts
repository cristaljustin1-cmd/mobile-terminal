import { Model } from '@nozbe/watermelondb';
import { field, date } from '@nozbe/watermelondb/decorators';

export default class DevConfig extends Model {
  static table = 'dev_configs';

  @field('server') server!: string;
  @field('port') port!: string;
  @field('terminal_code') terminalCode!: string;
  @date('updated_at') updatedAt!: Date;
}
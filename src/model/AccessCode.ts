import { Model } from '@nozbe/watermelondb';
import { field, readonly, date } from '@nozbe/watermelondb/decorators';

export default class AccessCode extends Model {
  static table = 'access_codes';

  @field('code') code!: string;
  @readonly @date('created_at') createdAt!: Date;
}
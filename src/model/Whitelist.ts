import { Model } from '@nozbe/watermelondb';
import { field } from '@nozbe/watermelondb/decorators';

export default class Whitelist extends Model {
  static table = 'whitelist';

  @field('card_serial') cardSerial!: string;
  @field('id_number') idNumber!: string;
  @field('expiry_date') expiryDate!: string;
  @field('ds_action') dsAction!: string;
  @field('data_sync_id') dataSyncId!: number;
}
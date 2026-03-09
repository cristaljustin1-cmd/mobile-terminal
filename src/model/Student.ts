import { Model } from '@nozbe/watermelondb';
import { field } from '@nozbe/watermelondb/decorators';

export default class Student extends Model {
  static table = 'whitelist';

  @field('student_id') studentId!: string;
  @field('full_name') fullName!: string;
  @field('status') status!: string;
  @field('card_uid') cardUid!: string;
}
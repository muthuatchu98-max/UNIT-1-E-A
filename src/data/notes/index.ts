import type { LectureNoteContent } from '../../types/portal';
import { MODULE_1_NOTES } from './module1';
import { MODULE_2_NOTES } from './module2';
import { MODULE_3_NOTES } from './module3';
import { MODULE_4_NOTES } from './module4';
import { MODULE_5_NOTES } from './module5';
import { MODULE_6_NOTES } from './module6';

export const ALL_NOTES: Record<number, LectureNoteContent> = {
  1: MODULE_1_NOTES,
  2: MODULE_2_NOTES,
  3: MODULE_3_NOTES,
  4: MODULE_4_NOTES,
  5: MODULE_5_NOTES,
  6: MODULE_6_NOTES,
};

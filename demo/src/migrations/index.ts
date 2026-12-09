import * as migration_20261005_034225_initial from './20261005_034225_initial';
import * as migration_20261017_185426_supertext_settings from './20261017_185426_supertext_settings';
import * as migration_20261018_222059_translation_review from './20261018_222059_translation_review';
import * as migration_20261118_060256_payload_3_94_indexes from './20261118_060256_payload_3_94_indexes';
import * as migration_20261209_061231_sdk_0_7_targets from './20261209_061231_sdk_0_7_targets';

export const migrations = [
  {
    up: migration_20261005_034225_initial.up,
    down: migration_20261005_034225_initial.down,
    name: '20261005_034225_initial',
  },
  {
    up: migration_20261017_185426_supertext_settings.up,
    down: migration_20261017_185426_supertext_settings.down,
    name: '20261017_185426_supertext_settings',
  },
  {
    up: migration_20261018_222059_translation_review.up,
    down: migration_20261018_222059_translation_review.down,
    name: '20261018_222059_translation_review',
  },
  {
    up: migration_20261118_060256_payload_3_94_indexes.up,
    down: migration_20261118_060256_payload_3_94_indexes.down,
    name: '20261118_060256_payload_3_94_indexes',
  },
  {
    up: migration_20261209_061231_sdk_0_7_targets.up,
    down: migration_20261209_061231_sdk_0_7_targets.down,
    name: '20261209_061231_sdk_0_7_targets'
  },
];

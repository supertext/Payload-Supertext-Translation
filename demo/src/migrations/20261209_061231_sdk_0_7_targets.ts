import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_st_l_en" ADD VALUE 'id' BEFORE 'it-IT';
  ALTER TYPE "public"."enum_st_l_en" ADD VALUE 'ro' BEFORE 'rm';
  ALTER TYPE "public"."enum_st_l_en" ADD VALUE 'th' BEFORE 'tr';
  ALTER TYPE "public"."enum_st_l_en" ADD VALUE 'vi';
  ALTER TYPE "public"."enum_st_l_de_CH" ADD VALUE 'id' BEFORE 'it-IT';
  ALTER TYPE "public"."enum_st_l_de_CH" ADD VALUE 'ro' BEFORE 'rm';
  ALTER TYPE "public"."enum_st_l_de_CH" ADD VALUE 'th' BEFORE 'tr';
  ALTER TYPE "public"."enum_st_l_de_CH" ADD VALUE 'vi';
  ALTER TYPE "public"."enum_st_l_fr_CH" ADD VALUE 'id' BEFORE 'it-IT';
  ALTER TYPE "public"."enum_st_l_fr_CH" ADD VALUE 'ro' BEFORE 'rm';
  ALTER TYPE "public"."enum_st_l_fr_CH" ADD VALUE 'th' BEFORE 'tr';
  ALTER TYPE "public"."enum_st_l_fr_CH" ADD VALUE 'vi';
  ALTER TYPE "public"."enum_st_l_it_CH" ADD VALUE 'id' BEFORE 'it-IT';
  ALTER TYPE "public"."enum_st_l_it_CH" ADD VALUE 'ro' BEFORE 'rm';
  ALTER TYPE "public"."enum_st_l_it_CH" ADD VALUE 'th' BEFORE 'tr';
  ALTER TYPE "public"."enum_st_l_it_CH" ADD VALUE 'vi';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "supertext_settings" ALTER COLUMN "languages_l_en" SET DATA TYPE text;
  ALTER TABLE "supertext_settings" ALTER COLUMN "languages_l_en" SET DEFAULT 'en-US'::text;
  DROP TYPE "public"."enum_st_l_en";
  CREATE TYPE "public"."enum_st_l_en" AS ENUM('sq', 'bg', 'zh-Hans', 'zh-Hant', 'hr', 'cs', 'da', 'nl', 'en-GB', 'en-US', 'fi', 'fr-FR', 'fr-CH', 'de-AT', 'de-DE', 'de-CH', 'el', 'hu', 'it-IT', 'it-CH', 'ja', 'ko', 'nb', 'pl', 'pt-BR', 'pt-PT', 'rm', 'ru', 'sr-Cyrl', 'sr-Latn', 'sk', 'sl', 'es', 'sv', 'gsw-u-sd-chbe', 'gsw-u-sd-chzh', 'tr');
  ALTER TABLE "supertext_settings" ALTER COLUMN "languages_l_en" SET DEFAULT 'en-US'::"public"."enum_st_l_en";
  ALTER TABLE "supertext_settings" ALTER COLUMN "languages_l_en" SET DATA TYPE "public"."enum_st_l_en" USING "languages_l_en"::"public"."enum_st_l_en";
  ALTER TABLE "supertext_settings" ALTER COLUMN "languages_l_de_ch" SET DATA TYPE text;
  ALTER TABLE "supertext_settings" ALTER COLUMN "languages_l_de_ch" SET DEFAULT 'de-CH'::text;
  DROP TYPE "public"."enum_st_l_de_CH";
  CREATE TYPE "public"."enum_st_l_de_CH" AS ENUM('sq', 'bg', 'zh-Hans', 'zh-Hant', 'hr', 'cs', 'da', 'nl', 'en-GB', 'en-US', 'fi', 'fr-FR', 'fr-CH', 'de-AT', 'de-DE', 'de-CH', 'el', 'hu', 'it-IT', 'it-CH', 'ja', 'ko', 'nb', 'pl', 'pt-BR', 'pt-PT', 'rm', 'ru', 'sr-Cyrl', 'sr-Latn', 'sk', 'sl', 'es', 'sv', 'gsw-u-sd-chbe', 'gsw-u-sd-chzh', 'tr');
  ALTER TABLE "supertext_settings" ALTER COLUMN "languages_l_de_ch" SET DEFAULT 'de-CH'::"public"."enum_st_l_de_CH";
  ALTER TABLE "supertext_settings" ALTER COLUMN "languages_l_de_ch" SET DATA TYPE "public"."enum_st_l_de_CH" USING "languages_l_de_ch"::"public"."enum_st_l_de_CH";
  ALTER TABLE "supertext_settings" ALTER COLUMN "languages_l_fr_ch" SET DATA TYPE text;
  ALTER TABLE "supertext_settings" ALTER COLUMN "languages_l_fr_ch" SET DEFAULT 'fr-CH'::text;
  DROP TYPE "public"."enum_st_l_fr_CH";
  CREATE TYPE "public"."enum_st_l_fr_CH" AS ENUM('sq', 'bg', 'zh-Hans', 'zh-Hant', 'hr', 'cs', 'da', 'nl', 'en-GB', 'en-US', 'fi', 'fr-FR', 'fr-CH', 'de-AT', 'de-DE', 'de-CH', 'el', 'hu', 'it-IT', 'it-CH', 'ja', 'ko', 'nb', 'pl', 'pt-BR', 'pt-PT', 'rm', 'ru', 'sr-Cyrl', 'sr-Latn', 'sk', 'sl', 'es', 'sv', 'gsw-u-sd-chbe', 'gsw-u-sd-chzh', 'tr');
  ALTER TABLE "supertext_settings" ALTER COLUMN "languages_l_fr_ch" SET DEFAULT 'fr-CH'::"public"."enum_st_l_fr_CH";
  ALTER TABLE "supertext_settings" ALTER COLUMN "languages_l_fr_ch" SET DATA TYPE "public"."enum_st_l_fr_CH" USING "languages_l_fr_ch"::"public"."enum_st_l_fr_CH";
  ALTER TABLE "supertext_settings" ALTER COLUMN "languages_l_it_ch" SET DATA TYPE text;
  ALTER TABLE "supertext_settings" ALTER COLUMN "languages_l_it_ch" SET DEFAULT 'it-CH'::text;
  DROP TYPE "public"."enum_st_l_it_CH";
  CREATE TYPE "public"."enum_st_l_it_CH" AS ENUM('sq', 'bg', 'zh-Hans', 'zh-Hant', 'hr', 'cs', 'da', 'nl', 'en-GB', 'en-US', 'fi', 'fr-FR', 'fr-CH', 'de-AT', 'de-DE', 'de-CH', 'el', 'hu', 'it-IT', 'it-CH', 'ja', 'ko', 'nb', 'pl', 'pt-BR', 'pt-PT', 'rm', 'ru', 'sr-Cyrl', 'sr-Latn', 'sk', 'sl', 'es', 'sv', 'gsw-u-sd-chbe', 'gsw-u-sd-chzh', 'tr');
  ALTER TABLE "supertext_settings" ALTER COLUMN "languages_l_it_ch" SET DEFAULT 'it-CH'::"public"."enum_st_l_it_CH";
  ALTER TABLE "supertext_settings" ALTER COLUMN "languages_l_it_ch" SET DATA TYPE "public"."enum_st_l_it_CH" USING "languages_l_it_ch"::"public"."enum_st_l_it_CH";`)
}

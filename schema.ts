import { sql } from "drizzle-orm";
import { check, pgTable, smallint, timestamp, uuid } from "drizzle-orm/pg-core";

/**
 * One row for every finished run of the Ultimate Grammar Challenge.
 * No names, devices or other personal data are stored.
 */
export const challengeAttempts = pgTable(
  "challenge_attempts",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    answers: smallint("answers").array().notNull(),
    score: smallint("score").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [check("challenge_attempts_score_range", sql`${table.score} >= 0 and ${table.score} <= 5`)],
);

import { gt, sql, type SQL } from "drizzle-orm";
import { db } from "@/db";
import { challengeAttempts } from "@/db/schema";
import { CLASS_WINDOW_HOURS, challengeQuestions, scoreAnswers, type ChallengeStats } from "@/lib/exercises";

/** Stores a finished challenge. The score is always worked out here, never taken from the browser. */
export async function recordAttempt(answers: number[]): Promise<void> {
  await db.insert(challengeAttempts).values({ answers, score: scoreAnswers(challengeQuestions, answers) });
}

/** Results for the current class: everything finished within the last few hours. */
export async function readChallengeStats(): Promise<ChallengeStats> {
  // Both numbers come from our own question list, so they are safe to inline.
  const correctCounts: SQL[] = challengeQuestions.map(
    (question, index) =>
      sql`count(*) filter (where ${challengeAttempts.answers}[${sql.raw(String(index + 1))}] = ${sql.raw(String(question.answer))})`,
  );

  const [row] = await db
    .select({
      attempts: sql<number>`count(*)::int`,
      average: sql<number>`coalesce(round(avg(${challengeAttempts.score}), 1), 0)::float8`,
      correctCounts: sql<number[]>`array[${sql.join(correctCounts, sql`, `)}]::int[]`,
    })
    .from(challengeAttempts)
    .where(gt(challengeAttempts.createdAt, sql`now() - make_interval(hours => ${sql.raw(String(CLASS_WINDOW_HOURS))})`));

  return row;
}

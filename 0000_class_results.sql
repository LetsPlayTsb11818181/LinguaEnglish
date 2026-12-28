CREATE TABLE IF NOT EXISTS "challenge_attempts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"answers" smallint[] NOT NULL,
	"score" smallint NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "challenge_attempts_score_range" CHECK ("challenge_attempts"."score" >= 0 and "challenge_attempts"."score" <= 5)
);

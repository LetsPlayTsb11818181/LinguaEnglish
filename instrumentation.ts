/** Runs once when the server starts. */
export function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs" || process.env.NEXT_PHASE === "phase-production-build") return;

  // Not awaited: the lesson works without a database, so it must never hold up the server.
  import("@/db/prepare")
    .then(({ prepareDatabase }) => prepareDatabase())
    .catch((error: unknown) => console.error("Class results are off: the database could not be prepared.", error));
}

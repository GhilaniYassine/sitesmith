/**
 * Worker entry. Connects pg-boss and registers job handlers for generation
 * runs, compile/critique, site builds, and deploys (Phases 5+). Until then it
 * only proves the build/run wiring.
 */
const main = async (): Promise<void> => {
  console.log("sitesmith worker: no job handlers registered yet");
};

main().catch((err: unknown) => {
  console.error(err);
  process.exitCode = 1;
});

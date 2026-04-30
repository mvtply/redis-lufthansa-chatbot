import { createApp } from "./server.js";

const port = Number(process.env.PORT ?? 8080);
const app = await createApp();

const server = app.listen(port, () => {
  console.info(`Redis x Lufthansa API listening on ${port}`);
});

async function shutdown() {
  const store = app.locals.answerStore;
  if (store?.disconnect) {
    await store.disconnect();
  }
  server.close(() => process.exit(0));
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

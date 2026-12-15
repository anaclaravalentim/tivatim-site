// Postgres local para desenvolvimento (sem instalar nada): npm run db:local
// Os dados ficam na pasta .pglite. Use DATABASE_URL=postgres://postgres:postgres@localhost:5433/postgres
import { PGlite } from "@electric-sql/pglite";
import { PGLiteSocketServer } from "@electric-sql/pglite-socket";

const db = await PGlite.create("./.pglite");
const server = new PGLiteSocketServer({ db, port: 5433, host: "127.0.0.1" });
await server.start();
console.log("Postgres local em postgres://postgres:postgres@localhost:5433/postgres (Ctrl+C para parar)");
process.on("SIGINT", async () => {
  await server.stop();
  await db.close();
  process.exit(0);
});

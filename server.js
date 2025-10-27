import app from "#app";
import db from "#db/client";
import { getEmployees } from "#db/queries/employees";

const PORT = process.env.PORT ?? 3000;

await db.connect();

app.listen(PORT, () => {
  //getEmployees();

  console.log(`Listening on port ${PORT}...`);
});

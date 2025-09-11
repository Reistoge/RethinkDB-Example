import r from "rethinkdb";
import { getUserInput } from "./userInput";
//import input, { getUserInput } from "./userInput.js";

async function main() {
  const conn = await r.connect({ host: "localhost", port: 28015 });
  const TIME = 100000;
  const a = getUserInput();
  // Drop and create DB every time
  try {
    await r.dbDrop("testdb").run(conn);
    console.log("Database dropped.");
  } catch (e) {
    console.log("Database did not exist or could not be dropped.");
  }
  await r.dbCreate("testdb").run(conn);
  console.log("Database created.");

  // Drop and create table every time
  try {
    await r.db("testdb").tableDrop("users").run(conn);
    console.log("Table dropped.");
  } catch (e) {
    console.log("Table did not exist or could not be dropped.");
  }
  await r.db("testdb").tableCreate("users").run(conn);
  console.log("Table created.");

  // Simple changefeed implementation
  let changefeedCursor;
  r.db("testdb")
    .table("users")
    .changes()
    .run(conn, (err, cursor) => {
      if (err) {
        console.error("Changefeed error:", err);
        return;
      }
      changefeedCursor = cursor;
      cursor.each((err, change) => {
        if (err) {
          // Only log error if connection is not closed intentionally
          if (err.message !== "Connection is closed.") {
            console.error("Changefeed cursor error:", err);
          }
          return;
        }
        console.log("Change detected:", change);
      });
    });

   setTimeout(async () => {
    if (changefeedCursor) {
      await changefeedCursor.close();
      console.log("Changefeed cursor closed.");
    }
    await conn.close();
    console.log("Connection closed.");
  }, TIME);
}

main().catch(console.error);

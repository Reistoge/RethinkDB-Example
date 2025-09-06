import r from "rethinkdb";
import input, { getUserInput } from "./userInput.js";

async function main() {

    const conn = await r.connect({ host: "localhost", port: 28015 });
    // Create DB if not exists
    try {
        await r.dbCreate("testdb").run(conn);
        console.log("Database created.");
    } catch (e) {
        console.log("Database already exists.");
    }

    // Create table if not exists
    try {
        await r.db("testdb").tableCreate("users").run(conn);
        console.log("Table created.");
    } catch (e) {
        console.log("Table already exists.");
    }

    // Insert a document
    await r
        .db("testdb")
        .table("users")
        .insert({ name: "Alice", age: 25 })
        .run(conn);

    
    
    // Query documents
    const cursor = await r.db("testdb").table("users").run(conn);
    const result = await cursor.toArray();
    console.log("Users:", result);

    conn.close();
}

main().catch(console.error);

import r from "rethinkdb";
//import input, { getUserInput } from "./userInput.js";

async function main() {
  const conn = await r.connect({ host: "localhost", port: 28015 });

  for (let i = 0; i < 10; i++) {
    // Randomly decide to add 1 or 2 users
    const userCount = Math.random() < 0.5 ? 1 : 2;
    const users = [];
    for (let j = 0; j < userCount; j++) {
      // construct the user json
      users.push({
        name: `User_${i}_${j}`,
        age: 20 + Math.floor(Math.random() * 10),
      });
    }
    await r.db("testdb").table("users").insert(users).run(conn);

    // // Insert a document
    
    // await r
    //   .db("testdb")
    //   .table("users")
    //   .insert({ name: "Alice", age: 25 })
    //   .run(conn);

    // const cursor = await r.db("testdb").table("users").run(conn);
    // const result = await cursor.toArray();
    // console.log("Users:", result);

    // Wait 3 or 4 seconds
    const delay = 3000 + Math.floor(Math.random() * 2) * 1000;
    if (i < 9) await new Promise((res) => setTimeout(res, delay));
  }
}

main().catch(console.error);

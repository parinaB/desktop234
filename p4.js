const { MongoClient } = require("mongodb");

const client = new MongoClient("mongodb://localhost:27017");

async function main() {
    await client.connect();

    const db = client.db("Library");
    const collection = db.collection("books");

    // INSERT ONE
    await collection.insertOne({
        name: "DBMS",
        author: "Navathe",
        price: 500
    });
    console.log("One book inserted");

    // INSERT MANY
    await collection.insertMany([
        {
            name: "OS",
            author: "Galvin",
            price: 600
        },
        {
            name: "CN",
            author: "Tanenbaum",
            price: 550
        }
    ]);
    console.log("Many books inserted");

    // FIND ALL
    const books = await collection.find().toArray();
    console.log("All books:");
    console.log(books);

    // FIND ONE
    const book = await collection.findOne({ name: "OS" });
    console.log("Found book:");
    console.log(book);

    // UPDATE ONE
    await collection.updateOne(
        { name: "DBMS" },
        { $set: { price: 700 } }
    );
    console.log("One book updated");

    // UPDATE MANY
    await collection.updateMany(
        {},
        { $set: { available: true } }
    );
    console.log("Many books updated");

    // DELETE ONE
    await collection.deleteOne(
        { name: "CN" }
    );
    console.log("One book deleted");

    // DELETE MANY
    await collection.deleteMany(
        { available: true }
    );
    console.log("Many books deleted");

    client.close();
}

main();
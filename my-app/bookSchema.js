const mongoose = require("mongoose");
mongoose.connect("mongodb://127.0.0.1:27017/bookDB");

const bookSchema = new mongoose.Schema({

    title: String,
    author: String,
    price: Number,
    tags: [String]

});
const Book = mongoose.model("Book", bookSchema);

async function run() {

    const book = new Book({
        title: "NodeJS Guide",
        author: "Ashutosh",
        price: 500,
        tags: ["node", "backend"]
    });

    await book.save();

    const data = await Book.find();
    console.log(data);

}

run();
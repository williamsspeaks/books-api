const express = require('express');
const app = express();

app.use(express.json());

let books = [
  { id: 1, title: "Book One", author: "Author A" }
];

app.get('/books', (req, res) => {
  res.json(books);
});

app.post('/books', (req, res) => {
  const newBook = {
    id: books.length + 1,
    title: req.body.title,
    author: req.body.author
  };
  books.push(newBook);
  res.status(201).json(newBook);
});

app.put('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const book = books.find(b => b.id === id);

  if (!book) return res.status(404).json({ message: "Not found" });

  book.title = req.body.title;
  book.author = req.body.author;

  res.json(book);
});

app.delete('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  books = books.filter(b => b.id !== id);

  res.json({ message: "Deleted" });
});

app.listen(3000, () => console.log("Server running on port 3000"));
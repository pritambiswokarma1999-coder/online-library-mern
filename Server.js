const express = require('express');
const cors = require('cors');
const Books = require('./BooksSchema');
const connectDB = require('./MongoDBConnect');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cors());

app.get('/', (req, res) => {
  res.send('Online Library Backend Running');
});

// Get all books
app.get('/allbooks', async (req, res) => {
  const books = await Books.find();
  res.json(books);
});

// Get single book
app.get('/getbook/:id', async (req, res) => {
  const book = await Books.findById(req.params.id);
  res.json(book);
});

// Add book
app.post('/addbooks', async (req, res) => {
  const newBook = new Books(req.body);
  await newBook.save();
  res.status(200).json({ message: 'Book added successfully' });
});

// Update book
app.post('/updatebook/:id', async (req, res) => {
  const updatedBook = await Books.findByIdAndUpdate(
    req.params.id,
    { $set: req.body },
    { new: true }
  );
  res.json(updatedBook);
});

// Delete book
app.post('/deleteBook/:id', async (req, res) => {
  await Books.findByIdAndDelete(req.params.id);
  res.send('Book deleted');
});

// Start server
(async () => {
  await connectDB();
  app.listen(5000, () =>
    console.log('Server running on port 5000')
  );
})();

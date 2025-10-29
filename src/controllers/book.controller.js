import {
  findAllBooks,
  createNewBook,
  updateBookById,
  deleteBookById,
} from "../services/book.service.js";

import HttpError from "../utils/HttpError.js";

export const getAllBooks = async (req, res) => {
  const books = await findAllBooks();
  res.json(books);
};

export const createBook = async (req, res) => {
  const newBook = await createNewBook(req.body);
  res.status(201).json(newBook);
};

export const updateBook = async (req, res) => {
  const { id } = req.params;
  const updatedBook = await updateBookById(id, req.body);

  if (!updatedBook) {
    throw HttpError(404, `Book with id=${id} not found`);
  }

  res.json(updatedBook);
};

export const deleteBook = async (req, res) => {
  const { id } = req.params;
  const success = await deleteBookById(id);

  if (!success) {
    throw HttpError(404, `Book with id=${id} not found`);
  }

  res.json({ message: `Book with id=${id} deleted` });
};

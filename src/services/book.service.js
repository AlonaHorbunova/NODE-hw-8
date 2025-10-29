import Book from "../../models/books.js";

export const findAllBooks = async () => {
  return Book.findAll();
};

export const createNewBook = async (bookData) => {
  return Book.create(bookData);
};

export const updateBookById = async (id, bookData) => {
  const [updatedRows] = await Book.update(bookData, {
    where: { id: id },
  });

  if (updatedRows === 0) {
    return null;
  }

  return Book.findByPk(id);
};

export const deleteBookById = async (id) => {
  const deletedRows = await Book.destroy({
    where: { id: id },
  });

  return deletedRows > 0;
};

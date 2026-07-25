import React, { useState } from "react";
import initialBooks from "../../data/books";

const Booklist = () => {
  const [books, setBooks] = useState(initialBooks);

  const [bookId, setBookId] = useState("");
  const [bookName, setBookName] = useState("");
  const [bookPrice, setBookPrice] = useState("");

  const handleAddBook = () => {
    if (!bookId || !bookName || !bookPrice) {
      alert("Please fill in all fields");
      return;
    }

    const newBook = {
      id: Number(bookId),
      name: bookName,
      author: "Unknown",
      genre: "General",
      price: Number(bookPrice),
    };

    setBooks([...books, newBook]);
    setBookId("");
    setBookName("");
    setBookPrice("");
  };

  const handleRemoveBook = (idToRemove) => {
    setBooks(books.filter((book) => book.id !== idToRemove));
  };

  return (
    <div className="container my-5">
      <h1 className="text-center mb-4">My Book List</h1>

      <div className="row justify-content-center mb-4">
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <div className="row g-2">
                <div className="col-4">
                  <input
                    type="number"
                    className="form-control"
                    placeholder="Book ID"
                    value={bookId}
                    onChange={(e) => setBookId(e.target.value)}
                  />
                </div>
                <div className="col-4">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Book Name"
                    value={bookName}
                    onChange={(e) => setBookName(e.target.value)}
                  />
                </div>
                <div className="col-4">
                  <input
                    type="number"
                    className="form-control"
                    placeholder="Price"
                    value={bookPrice}
                    onChange={(e) => setBookPrice(e.target.value)}
                  />
                </div>
              </div>
              <button
                className="btn btn-dark w-100 mt-3"
                onClick={handleAddBook}
              >
                Add Book
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-striped table-bordered align-middle">
          <thead className="table-dark">
            <tr>
              <th>Book ID</th>
              <th>Book Name</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr key={book.id}>
                <td>{book.id}</td>
                <td>{book.name}</td>
                <td>${book.price}</td>
                <td>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleRemoveBook(book.id)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Booklist;

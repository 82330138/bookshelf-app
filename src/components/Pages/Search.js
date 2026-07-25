import React, { useMemo, useState } from "react";
import books from "../../data/books";

const Search = () => {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("All");

  const genres = useMemo(
    () => ["All", ...new Set(books.map((b) => b.genre))],
    []
  );

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const matchesQuery =
        book.name.toLowerCase().includes(query.toLowerCase()) ||
        book.author.toLowerCase().includes(query.toLowerCase());
      const matchesGenre = genre === "All" || book.genre === genre;
      return matchesQuery && matchesGenre;
    });
  }, [query, genre]);

  return (
    <div className="container my-5">
      <h1 className="text-center mb-4">Search & Filter Books</h1>

      <div className="row g-3 mb-4 justify-content-center">
        <div className="col-md-6">
          <input
            type="text"
            className="form-control"
            placeholder="Search by title or author..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="col-md-3">
          <select
            className="form-select"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
          >
            {genres.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filteredBooks.length === 0 ? (
        <p className="text-center text-muted">No books match your search.</p>
      ) : (
        <div className="row g-4">
          {filteredBooks.map((book) => (
            <div className="col-sm-6 col-lg-4" key={book.id}>
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <span className="badge bg-secondary mb-2">{book.genre}</span>
                  <h5 className="card-title">{book.name}</h5>
                  <p className="card-text text-muted mb-1">by {book.author}</p>
                  <p className="card-text fw-bold">${book.price}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Search;

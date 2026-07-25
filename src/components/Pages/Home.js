import React from "react";
import { Link } from "react-router-dom";
import bookshelfImg from "../../assets/photo-1521587760476-6c12a4b040da.jpg";

const Home = () => {
  return (
    <div className="home-page">
      <section className="hero-section text-center text-white d-flex align-items-center">
        <div className="container">
          <h1 className="display-4 fw-bold">Welcome to BookShelf</h1>
          <p className="lead">
            Browse, search, and discover your next favorite book — all in one place.
          </p>
          <Link to="/search" className="btn btn-warning btn-lg mt-3">
            Browse Books
          </Link>
        </div>
      </section>

      <section className="container my-5">
        <div className="row align-items-center g-4">
          <div className="col-md-6">
            <img
              src={bookshelfImg}
              alt="Bookshelf full of books"
              className="img-fluid rounded shadow"
            />
          </div>
          <div className="col-md-6">
            <h2>Why BookShelf?</h2>
            <p>
              BookShelf makes it simple to find books across programming,
              fiction, history, and self-help. Search by title or genre,
              manage your own reading list, and keep track of prices at a glance.
            </p>
            <ul className="list-unstyled">
              <li>📚 Wide catalog across multiple genres</li>
              <li>🔍 Fast search and filtering</li>
              <li>🧾 Personal book list manager</li>
              <li>📱 Fully responsive on any device</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

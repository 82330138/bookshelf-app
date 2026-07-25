import React from "react";

const About = () => {
  return (
    <div className="container my-5">
      <h1 className="mb-4 text-center">About BookShelf</h1>
      <div className="row g-4">
        <div className="col-md-8 mx-auto">
          <p>
            BookShelf started as a class project for CSCI426 Advanced Web
            Programming, built to explore how modern web apps handle
            browsing, searching, and organizing a book catalog using React.
          </p>
          <p>
            Our mission is simple: make it effortless for readers to find
            books they'll love, whether that's a programming reference for
            a weekend project or a novel to unwind with in the evening.
          </p>
          <h4 className="mt-4">Our Story</h4>
          <p>
            What began as a small list of favorite titles grew into a full
            catalog experience — complete with search, filtering, and a
            personal book list manager — all wrapped in a responsive
            interface that works equally well on desktop and mobile.
          </p>
        </div>
      </div>

      <div className="row text-center mt-5 g-4">
        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Our Mission</h5>
              <p className="card-text">
                Connect readers with the right book, quickly and simply.
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Our Values</h5>
              <p className="card-text">
                Accessibility, simplicity, and a love for reading.
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Our Team</h5>
              <p className="card-text">
                A small group of students passionate about building useful
                web apps.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;

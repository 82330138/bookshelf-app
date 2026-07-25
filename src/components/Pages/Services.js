import React from "react";

const features = [
  {
    icon: "🔍",
    title: "Smart Search & Filter",
    desc: "Instantly search books by title, author, or genre and filter the catalog to find exactly what you're looking for.",
  },
  {
    icon: "📖",
    title: "Personal Book List",
    desc: "Add and remove books from your own list, complete with pricing, so you can keep track of what you want to read next.",
  },
  {
    icon: "📱",
    title: "Responsive Design",
    desc: "A fully responsive layout built with Bootstrap that adapts cleanly to desktop, tablet, and mobile screens.",
  },
  {
    icon: "🏷️",
    title: "Genre Browsing",
    desc: "Explore titles across Programming, Fiction, History, and Self-Help categories.",
  },
  {
    icon: "⚡",
    title: "Fast & Lightweight",
    desc: "Built with React for a smooth, fast, single-page browsing experience with no page reloads.",
  },
  {
    icon: "💬",
    title: "Easy Contact",
    desc: "Reach out with questions, suggestions, or feedback directly through our contact page.",
  },
];

const Services = () => {
  return (
    <div className="container my-5">
      <h1 className="text-center mb-2">Our Services & Features</h1>
      <p className="text-center text-muted mb-5">
        Everything BookShelf offers to make finding your next book easy.
      </p>

      <div className="row g-4">
        {features.map((f, idx) => (
          <div className="col-sm-6 col-lg-4" key={idx}>
            <div className="card h-100 text-center shadow-sm">
              <div className="card-body">
                <div className="fs-1 mb-2">{f.icon}</div>
                <h5 className="card-title">{f.title}</h5>
                <p className="card-text">{f.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;

# 📚 BookShelf — Online Bookstore

BookShelf is a responsive online bookstore web application built with **React** and **Bootstrap**. It allows users to browse a book catalog, search and filter titles by name/author/genre, and manage a personal book list — all through a clean, mobile-friendly interface.

Built for **CSCI426: Advanced Web Programming** — Project Phase 1.

## 🔗 Live Demo
> Add your deployed link here once hosted (GitHub Pages / Vercel / Netlify), e.g.
> https://your-project.vercel.app

## ✨ Features
- **Home** — landing page introducing BookShelf
- **About** — background and mission of the project
- **Services / Features** — overview of what the app offers
- **Search Books** *(dynamic page)* — live search + genre filter over the book catalog
- **Book List** — add/remove books from a personal list
- **Contact** — contact form with client-side validation
- Fully **responsive** design (Bootstrap grid + collapsible navbar) for desktop and mobile

## 🛠️ Technologies Used
- [React](https://react.dev/) 18 (Create React App)
- [React Router](https://reactrouter.com/) v6 — client-side routing
- [Bootstrap](https://getbootstrap.com/) 5 — responsive styling and components
- JavaScript (ES6+), CSS3

## 📁 Project Structure
```
src/
 ├── assets/              # images
 ├── data/books.js        # shared book catalog data
 ├── components/
 │    ├── Navbar.js
 │    └── Pages/
 │         ├── Home.js
 │         ├── About.js
 │         ├── Services.js
 │         ├── Contact.js
 │         ├── Booklist.js
 │         └── Search.js  # dynamic search/filter page
 ├── App.js
 └── index.js
```

## 🚀 Setup Instructions

### Prerequisites
- [Node.js](https://nodejs.org/) v16+ and npm installed

### Installation
```bash
# 1. Clone the repository
git clone <your-repo-url>
cd <your-repo-folder>

# 2. Install dependencies
npm install

# 3. Run the development server
npm start
```
The app will open at [http://localhost:3000](http://localhost:3000).

### Build for production
```bash
npm run build
```
This generates an optimized static build in the `build/` folder, ready to deploy to GitHub Pages, Vercel, or Netlify.

## 📸 Screenshots
> Add screenshots of each page here before submission, e.g.:
>
> ![Home Page](./screenshots/home.png)
> ![Search Page](./screenshots/search.png)
> ![Book List Page](./screenshots/booklist.png)
>
> (Create a `screenshots/` folder in the project root and place your images there.)

## 👥 Group Members
- Name 1 — Role/contribution
- Name 2 — Role/contribution

## 📄 License
This project was created for academic purposes as part of CSCI426.

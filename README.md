<<<<<<< HEAD
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
=======
# Favourite Student List

A responsive React application that allows users to browse students and manage their favourite students in one place.

## Features

- Display a list of students with their names and roll numbers.
- Add students to the favourite list.
- Prevent duplicate students from being added.
- View all selected favourite students.
- Remove students from the favourite list.
- Display the favourite student count in the navigation bar.
- Navigate between pages using React Router.
- Manage global state using React Context API and useContext.
- Responsive design for desktop, tablet, and mobile devices.

## Technologies Used

- React
- JavaScript
- React Router DOM
- Context API
- useState and useContext Hooks
- HTML5
- CSS3
- Vite

## Project Structure

```text
favourite-student-list/
│
├── src/
│   ├── components/
│   │   └── Navbar.jsx
│   │
│   ├── context/
│   │   ├── StudentContext.jsx
│   │   └── StudentContextValue.jsx
│   │
│   ├── pages/
│   │   ├── StudentList.jsx
│   │   └── FavouriteStudents.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── public/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/kbanupriya7/fav-studentlist.git
```

### 2. Navigate to the project folder

```bash
cd fav-studentlist
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open the application

Open the local URL displayed in your terminal.

## How It Works

The application uses React Context API to share favourite student data across components without prop drilling.

React Router DOM provides navigation between the Student List and Favourite Students pages.

Users can add students to their favourites, view their selected students, and remove them whenever needed.

## Future Improvements

- Add student search functionality.
- Store favourite students using LocalStorage.
- Allow users to add new students dynamically.

## Author

**Banupriya**

<<<<<<< HEAD
---

This project was created as part of my React learning journey.
>>>>>>> 6d4cb2aa84dd65ada9b8543e5493257129a7f104
=======
Created as part of my React learning journey.
>>>>>>> 907b7f9116e7657941f019f4b212a648c2a2a8d7

# React Website Structure with Routing and Form Handling

## Overview

This project is a beginner-friendly React application built to understand the fundamentals of modern frontend development using React.js. The application demonstrates component-based architecture, client-side routing, and form handling.

Users can navigate between different pages without refreshing the browser, and form data entered by users is captured and displayed in the browser console for testing and learning purposes.

---

## Features

### Routing

* Client-side routing using React Router
* Navigation between multiple pages
* No page reload during navigation
* Organized page structure

### Form Handling

* Controlled form components using React State
* Real-time input management
* Form submission handling
* User-entered data displayed in the browser console

### UI Structure

* Reusable React components
* Responsive layout
* Clean project organization
* Easy-to-maintain code structure

---

## Technologies Used

* React.js
* React Router DOM
* JavaScript (ES6+)
* HTML5
* CSS3
* Node.js
* npm
* Git & GitHub

---

## Routing Implementation

The application uses React Router for navigation between pages.

### Example Routes

| Route     | Description       |
| --------- | ----------------- |
| /         | Home Page         |
| /register | Registration Form |
| /booking  | Booking Form      |
| /about    | About Page        |
| /contact  | Contact Page      |

### Sample Routing Setup

```jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Booking from "./pages/Booking";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/booking" element={<Booking />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
```

---

## Form Handling

The project uses React's useState hook to manage form data.

### Registration Form Example

Users can enter:

* Name
* Email
* Mobile Number
* Password
* Work Status

### Booking Form Example

Users can enter:

* Source Location
* Destination Location
* Travel Date

### Form Submission

When the form is submitted:

1. Default page refresh is prevented.
2. Form data is collected from React state.
3. The data is displayed in the browser console.

Example:

```jsx
const onSubmitHandler = (e) => {
    e.preventDefault();
    console.log(formData);
};
```

### Sample Console Output

```javascript
{
  name: "Kanha",
  emailid: "kanha@gmail.com",
  mobileno: "9876543210",
  password: "******",
  workstatus: "Student"
}
```

---

## Project Structure

```text
src/
│
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│
├── pages/
│   ├── Home.jsx
│   ├── Register.jsx
│   ├── Booking.jsx
│
├── App.jsx
├── main.jsx
│
└── assets/
```

---

## Installation

Clone the repository:

```bash
git clone https://github.com/your-username/repository-name.git
```

Move to project directory:

```bash
cd repository-name
```

Install dependencies:

```bash
npm install
```

Run the project:

```bash
npm run dev
```

or

```bash
npm start
```

depending on whether the project uses Vite or Create React App.

---

## Learning Outcomes

Through this project, I learned:

* React Components
* JSX
* State Management with useState
* Form Handling
* Event Handling
* React Router
* Controlled Components
* Git and GitHub
* Project Structure Best Practices

---

## Future Enhancements

* Form validation
* Local Storage integration
* Backend API integration
* Authentication and Authorization
* Database connectivity
* Responsive UI improvements
* User dashboard
* MongoDB connection

---

## Author

Kanha Dalai

This project was built as part of my React.js learning journey to understand routing, form handling, and component-based frontend development.

# 📚 Library Management System

A responsive and interactive Library Management System built using **HTML5, CSS3, and Vanilla JavaScript**.

## 📌 Day 6 - Task 2

This project extends the Library Management System with **interactive UI features, dynamic filtering, book details, modal interactions, accessibility improvements, and responsive design**.

The project also includes the **Day 6 Task 1 asynchronous Fetch API implementation** using the Rick and Morty API.

## ✨ Features

### 📖 Library Features

- Dynamic book display using JavaScript
- Real-time book search
- Filter books by category
- Interactive category cards
- Dynamic book count
- View book details using a popup modal
- Close popup using the close button
- Close popup using the `Escape` key
- Close popup by clicking outside the modal
- Dynamic status messages
- Responsive layout for desktop, tablet, and mobile devices

### ♿ Accessibility Features

- Semantic HTML elements
- Accessible buttons and controls
- Keyboard-friendly interactions
- Escape key support for closing the modal
- Descriptive text for book and character images
- Responsive and readable interface

### 🌐 Asynchronous Fetch Operations

- Fetch character data from an external REST API
- Uses the Rick and Morty API
- Uses JavaScript `async/await`
- Uses the Fetch API
- Converts API response into JSON
- Displays the requested number of characters
- Validates user input
- Accepts character limits from **1 to 20**
- Displays loading status
- Displays API success status
- Handles API errors
- Displays character image, name, species, status, and gender

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript
- Vanilla JavaScript DOM Manipulation
- Fetch API
- Async/Await
- REST API
- Flexbox
- CSS Grid
- Responsive Web Design

## 🔗 API Used

**Rick and Morty API**

`https://rickandmortyapi.com/api/character`

The application fetches character information from the API and dynamically displays it on the webpage.

## 📂 Project Structure

```text
library-management-system/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## ⚙️ How It Works

### Library Section

1. Books are loaded dynamically using JavaScript.
2. Users can search for books using the search box.
3. Users can filter books by category.
4. Category cards can also be used to filter books.
5. Clicking **View Book** opens a detailed book modal.
6. The modal can be closed using the close button, `Escape` key, or outside click.

### API Section

1. Navigate to the **API** section.
2. Enter the number of characters to load.
3. Enter a value between **1 and 20**.
4. Click the **Load Characters** button.
5. JavaScript sends an asynchronous request to the Rick and Morty API.
6. The API response is converted into JSON.
7. Character information is displayed dynamically.
8. If the request fails, an appropriate error message is displayed.

## 🎯 Learning Outcomes

Through this project, the following concepts were implemented:

- DOM manipulation
- Event handling
- Search and filtering
- Modal interactions
- Keyboard interactions
- Accessibility
- Responsive web design
- Asynchronous JavaScript
- `async` and `await`
- Fetch API
- REST API integration
- JSON data handling
- Input validation
- Error handling
- Dynamic content rendering

## 🚀 Project Status

**Completed**

The Library Management System successfully combines interactive library features with asynchronous API operations and responsive user interface design.

## 👨‍💻 Project

**Library Management System**

Built as part of the **Day 6 Task 2 – Interactive and Accessible Web Application**.
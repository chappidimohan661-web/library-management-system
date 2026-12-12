# Library Management System

A responsive and interactive Library Management System built using HTML5, CSS3, and Vanilla JavaScript.

## Day 6 - Task 1

This project adds asynchronous API operations using JavaScript `async/await` and the Rick and Morty API.

## Features

### Library Features

- Dynamic book display using JavaScript
- Search books in real time
- Filter books by category
- View book details using a popup modal
- Close popup using close button
- Close popup using Escape key
- Close popup by clicking outside the modal
- Interactive category cards
- Dynamic book count
- Responsive design for desktop, tablet, and mobile

### Asynchronous Fetch Operations

- Fetch character data from an external API
- Uses the Rick and Morty API
- Uses `async/await`
- Converts API response to JSON
- Displays requested number of characters
- Input validation for 1–20 characters
- Loading status message
- Error handling for failed API requests
- Displays character image, name, species, status, and gender

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Vanilla JavaScript DOM Manipulation
- Fetch API
- Async/Await
- REST API
- Flexbox
- CSS Grid

## API Used

Rick and Morty API:

https://rickandmortyapi.com/api/character

## Project Structure

```text
library-management-system/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## How It Works

1. Enter the number of characters to load.
2. Enter a value between 1 and 20.
3. Click the **Load Characters** button.
4. JavaScript sends an asynchronous request to the Rick and Morty API.
5. The API response is converted into JSON.
6. The requested characters are displayed dynamically on the page.
7. If an error occurs, an appropriate error message is displayed.
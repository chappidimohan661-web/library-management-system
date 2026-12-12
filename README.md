# 📚 Library Management System

A responsive and interactive **Library Management System** built using **HTML5, CSS3, Vanilla JavaScript, and Vite**.

## 📌 Day 6 - Task 2

This project extends the Library Management System with **interactive UI features, dynamic filtering, book details, modal interactions, accessibility improvements, responsive design, and asynchronous API operations**.

The project also includes the **Day 6 Task 1 asynchronous Fetch API implementation** using the Rick and Morty API.

## 📌 Day 7 - Task 1

The project was configured with **Vite** to provide a modern development and build environment.

### ⚡ Vite Features Implemented

- Vite development server
- Vite configuration using `vite.config.js`
- Custom development server port
- Automatic browser opening
- Production build configuration
- Source map generation
- Environment variables using `.env`
- Vite environment variable access using `import.meta.env`
- API URL configured through environment variables
- Application name and version configured through environment variables

## 📌 Day 7 - Task 2

The project was enhanced with **Mobile Breakpoint Layouts** using a mobile-first responsive design approach.

### 📱 Responsive Features Implemented

- Mobile-first CSS layout
- Responsive design for mobile, tablet, and desktop screens
- Breakpoints for different screen sizes
- Responsive navigation
- Responsive hero section
- Responsive search and filter controls
- Responsive book card grid
- Responsive category card grid
- Responsive character card grid
- Responsive API section
- Responsive modal layout
- Responsive About section
- Responsive buttons and form controls
- Prevents horizontal scrolling on small screens

### 📐 Breakpoints Used

- **Mobile:** Default mobile-first layout
- **Tablet:** `min-width: 550px`
- **Large Tablet / Small Desktop:** `min-width: 800px`
- **Desktop:** `min-width: 1000px`

### 👆 Touch and Hover Adaptation

The project also uses CSS media queries to provide different interaction behavior for touch and mouse devices.

Desktop hover effects are applied mainly when a device supports:

```css
@media (hover: hover) and (pointer: fine)
```

This prevents unnecessary hover effects on touch devices and provides a better mobile user experience.

### 📱 Mobile Testing

The responsive layout was tested using a **375 × 642** mobile viewport.

The following were verified:

- No horizontal scrolling
- Books displayed correctly in a single-column layout
- Search and filter controls fit the screen
- Category cards fit correctly
- Character cards fit correctly
- Buttons are touch-friendly
- Book modal works correctly
- Category navigation works correctly
- API character loading works correctly
- Touch interactions work without unwanted layout jumps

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
- Visible keyboard focus states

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

### ⚙️ Vite Configuration

- Vite development server
- Custom port `5173`
- Automatic browser opening
- Production output directory
- Source maps enabled
- Environment-based configuration
- API URL managed through `.env`

### 📱 Responsive Design

- Mobile-first approach
- CSS Grid for responsive card layouts
- Flexible form controls
- Responsive buttons
- Responsive modal
- Mobile, tablet, and desktop breakpoints
- Touch-friendly interactions
- Mouse hover adaptation
- No horizontal overflow on mobile screens

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript
- Vanilla JavaScript DOM Manipulation
- Vite
- Fetch API
- Async/Await
- REST API
- JSON
- Flexbox
- CSS Grid
- Responsive Web Design
- CSS Media Queries

## 🔗 API Used

**Rick and Morty API**

`https://rickandmortyapi.com/api/character`

The application fetches character information from the API and dynamically displays it on the webpage.

## 🔐 Environment Variables

The project uses Vite environment variables for configuration.

Example:

```env
VITE_APP_NAME=Library Management System
VITE_API_URL=https://rickandmortyapi.com/api
VITE_APP_VERSION=1.0.0
```

These variables are accessed in JavaScript using:

```javascript
import.meta.env.VITE_APP_NAME
import.meta.env.VITE_API_URL
import.meta.env.VITE_APP_VERSION
```

The `.env` file is excluded from Git using `.gitignore`.

## 📂 Project Structure

```text
library-management-system/
│
├── index.html
├── style.css
├── script.js
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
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

### Responsive Layout

1. The application follows a mobile-first design.
2. The default CSS styles are optimized for small screens.
3. Larger screen layouts are activated using CSS media queries.
4. Book, category, and character grids automatically adjust their columns.
5. Forms and buttons adapt to available screen width.
6. Touch devices avoid unnecessary mouse hover behavior.
7. The layout remains usable across mobile, tablet, and desktop screens.

### Vite Environment

1. Vite runs the project using the development server.
2. The Vite configuration is stored in `vite.config.js`.
3. Environment variables are stored in `.env`.
4. Variables beginning with `VITE_` are available in client-side JavaScript.
5. The API URL is loaded using `import.meta.env`.
6. The same configuration can be used for development and production builds.

## 📜 Available Commands

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Create production build:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## 🎯 Learning Outcomes

Through this project, the following concepts were implemented:

- DOM manipulation
- Event handling
- Search and filtering
- Modal interactions
- Keyboard interactions
- Accessibility
- Responsive web design
- Mobile-first design
- CSS media queries
- Responsive breakpoints
- Touch and hover adaptation
- CSS Grid
- Flexbox
- Asynchronous JavaScript
- `async` and `await`
- Fetch API
- REST API integration
- JSON data handling
- Input validation
- Error handling
- Dynamic content rendering
- Vite development environment
- Vite configuration
- Environment variables
- `import.meta.env`
- Production build configuration

## 🚀 Project Status

**Completed**

The Library Management System successfully combines interactive library features, accessibility improvements, asynchronous API operations, responsive mobile-first layouts, touch-friendly interactions, and Vite-based development configuration.

The project has been tested on a **375 × 642 mobile viewport** and verified for responsive layout and touch interaction behavior.

## 👨‍💻 Project

**Library Management System**

Built as part of:

- **Day 6 Task 1 – Asynchronous Fetch Operations**
- **Day 6 Task 2 – Interactive and Accessible Web Application**
- **Day 7 Task 1 – Vite Configuration Environments**
- **Day 7 Task 2 – Mobile Breakpoint Layouts**
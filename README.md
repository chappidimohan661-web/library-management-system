# 📚 Library Management System

A responsive and interactive **Library Management System** built using **HTML5, CSS3, Vanilla JavaScript, and Vite**.

The project was developed as part of multiple web development tasks covering asynchronous JavaScript, interactive UI, responsive design, environment configuration, browser storage, and web accessibility.

---

## 📌 Project Tasks

### Day 6 – Task 1: Asynchronous Fetch Operations

Implemented asynchronous API operations using JavaScript.

### Features

- `async/await`
- Fetch API
- API response handling
- Loading state
- Error handling
- Dynamic character rendering
- User-controlled character limit

### API Used

**Rick and Morty API**

The application fetches character data dynamically from the API and displays it on the page.

---

## 📌 Day 6 – Task 2: Interactive Library Management System

Implemented an interactive library interface with dynamic book management features.

### Features

- Book cards
- Book categories
- Search functionality
- Category filtering
- Book details modal
- View Book functionality
- Dynamic UI updates
- Interactive buttons
- API integration

---

## 📌 Day 7 – Task 1: Vite Configuration Environments

Configured the project using **Vite**.

### Features

- Vite development server
- Environment variables
- `.env` configuration
- Custom development port
- Build configuration
- Source map generation
- Production build support

### Environment Variables

```env
VITE_APP_NAME=Library Management System
VITE_API_URL=https://rickandmortyapi.com/api
VITE_APP_VERSION=1.0.0
```

Environment variables are accessed using:

```javascript
import.meta.env
```

---

## 📌 Day 7 – Task 2: Mobile Breakpoint Layouts

Implemented a responsive, mobile-first layout.

### Responsive Features

- Mobile navigation
- Responsive hero section
- Responsive book cards
- Responsive category cards
- Responsive API section
- Responsive buttons
- Responsive modal
- Responsive search and filter controls
- Touch-friendly interactions
- Mobile-friendly spacing
- No horizontal scrolling

### Mobile Testing

The application was tested at:

**375 × 642 px**

The layout was verified for:

- Proper alignment
- One-column book layout
- Touch interaction
- Category navigation
- Modal functionality
- API loading
- No horizontal scrolling

Hover effects were also adapted for mouse-based devices using CSS media queries.

---

## 📌 Day 8 – Task 1: State Persistence Using Browser Storage

Implemented browser storage to preserve application state.

### Local Storage

The following data is stored using `localStorage`:

- Search text
- Selected category
- Bookmarks

### Session Storage

The character limit is stored using `sessionStorage`.

### Features

- State restoration after page refresh
- Bookmark persistence
- Search persistence
- Category filter persistence
- Character limit persistence
- JSON serialization
- JSON parsing
- Storage error handling

The application automatically restores the saved state when the page is loaded again.

---

## 📌 Day 8 – Task 2: Web Accessibility Audit

Improved the application according to web accessibility best practices.

### Accessibility Features

- Semantic HTML5 elements
- Proper heading structure
- Accessible navigation
- Skip to main content link
- Keyboard accessibility
- Visible focus indicators
- Proper form labels
- Accessible buttons
- Descriptive ARIA labels where required
- ARIA live regions
- Accessible modal dialog
- Modal title and description
- Decorative icons marked appropriately
- Alternative text support
- Accessible status messages
- Responsive design
- Reduced motion support
- Improved color contrast

### Lighthouse Accessibility

The application was tested using **Google Chrome Lighthouse**.

**Accessibility Score: 100 / 100**

The accessibility audit was completed successfully after fixing:

- Insufficient color contrast
- Unnecessary ARIA attributes

---

# ✨ Main Features

- 📚 Library Management Interface
- 🔍 Book Search
- 🗂️ Category Filtering
- 📖 Book Details Modal
- 🔖 Bookmark Books
- 💾 Persistent Application State
- 🌐 API Integration
- ⚡ Asynchronous Fetch Operations
- 📱 Responsive Mobile Layout
- ♿ Web Accessibility
- ⌨️ Keyboard Navigation
- 🎨 Accessible Color Contrast
- 🔔 Status and Notification Messages
- ⚙️ Vite Configuration
- 🌍 Environment Variables

---

# 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript
- Vite
- Fetch API
- Local Storage
- Session Storage
- Rick and Morty API
- Chrome Lighthouse
- Git
- GitHub

---

# 🌐 API Integration

The project uses the **Rick and Morty API** to fetch character information.

API endpoint:

```text
https://rickandmortyapi.com/api/character
```

The application uses asynchronous JavaScript to:

1. Send an API request
2. Receive the response
3. Convert the response into JSON
4. Display character information
5. Handle loading states
6. Handle errors

---

# ⚙️ Vite Configuration

The project uses Vite as the development and build tool.

### Development Server

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

The Vite development server runs on:

```text
http://localhost:5173
```

---

# 📂 Project Structure

```text
library-management-system/
│
├── index.html
├── style.css
├── script.js
├── README.md
├── package.json
├── vite.config.js
├── .gitignore
└── .env
```

---

# 🔄 How the Application Works

### 1. Library Section

The application displays available books using dynamic JavaScript rendering.

### 2. Search

Users can search for books using the search input.

### 3. Category Filter

Users can filter books according to their category.

### 4. Book Details

Clicking **View Book** opens an accessible modal containing book information.

### 5. Bookmarks

Users can save books using the bookmark feature.

Saved bookmarks remain available after refreshing the page.

### 6. API Section

Users can enter a character limit and load characters from the Rick and Morty API.

### 7. Persistent State

Important user preferences are saved using browser storage.

### 8. Accessibility

The interface supports keyboard navigation, screen-reader-friendly structure, focus indicators, accessible forms, live status messages, and sufficient color contrast.

---

# ♿ Accessibility Testing

The project was tested using Chrome Lighthouse.

### Final Lighthouse Result

```text
Accessibility: 100 / 100
```

The project was checked for:

- Color contrast
- Accessible names
- Form labels
- ARIA usage
- Keyboard navigation
- Heading structure
- Alternative text
- Dialog accessibility
- Focus visibility
- Language declaration
- Skip navigation

---

# 📱 Responsive Design

The application follows a **mobile-first responsive design approach**.

Supported layouts include:

- 📱 Mobile
- 📲 Tablet
- 💻 Desktop

CSS media queries are used to adapt the interface to different screen sizes.

The mobile layout was specifically tested at:

```text
375 × 642 px
```

---

# 💾 Browser Storage

## Local Storage

```javascript
localStorage
```

Used for:

- Search
- Category
- Bookmarks

## Session Storage

```javascript
sessionStorage
```

Used for:

- Character limit

JSON methods are used for storing and retrieving bookmark data.

```javascript
JSON.stringify()
JSON.parse()
```

---

# 🎯 Learning Outcomes

Through this project, the following concepts were practiced:

- HTML semantic structure
- CSS responsive design
- JavaScript DOM manipulation
- Event handling
- Async/Await
- Fetch API
- API integration
- Error handling
- Local Storage
- Session Storage
- JSON parsing and serialization
- Vite configuration
- Environment variables
- Responsive breakpoints
- Mobile-first development
- Accessibility
- ARIA attributes
- Keyboard navigation
- Lighthouse auditing
- Git and GitHub workflow

---

# 🚀 Running the Project

### Step 1: Clone the repository

```bash
git clone https://github.com/chappidimohan661-web/library-management-system.git
```

### Step 2: Open the project

```bash
cd library-management-system
```

### Step 3: Install dependencies

```bash
npm install
```

### Step 4: Start the development server

```bash
npm run dev
```

### Step 5: Open the application

Open the local Vite URL shown in the terminal.

Usually:

```text
http://localhost:5173
```

---

# 📌 Git Commands Used

```bash
git status
git add .
git commit -m "Update library management system"
git push origin main
```

---

# 📊 Project Status

| Task | Status |
|---|---|
| Day 6 Task 1 – Asynchronous Fetch Operations | ✅ Completed |
| Day 6 Task 2 – Interactive Library Management System | ✅ Completed |
| Day 7 Task 1 – Vite Configuration Environments | ✅ Completed |
| Day 7 Task 2 – Mobile Breakpoint Layouts | ✅ Completed |
| Day 8 Task 1 – State Persistence | ✅ Completed |
| Day 8 Task 2 – Web Accessibility Audit | ✅ Completed |
| Lighthouse Accessibility | **100 / 100** |

---

# 🎓 Final Project

The **Library Management System** combines:

- Interactive library functionality
- Asynchronous API operations
- Responsive layouts
- Vite configuration
- Browser storage
- Accessibility improvements
- Mobile support
- Modern JavaScript practices

The project is designed to provide a **responsive, interactive, accessible, and user-friendly library management experience**.
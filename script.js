"use strict";

/* ---------- Library Data ---------- */

const books = [
    {
        id: 1,
        title: "Web Development",
        category: "Technology",
        icon: "📘",
        description: "Learn the fundamentals of modern web development.",
        status: "Available"
    },
    {
        id: 2,
        title: "World of Science",
        category: "Science",
        icon: "📗",
        description: "Discover interesting facts about science and nature.",
        status: "Available"
    },
    {
        id: 3,
        title: "The Great Adventure",
        category: "Fiction",
        icon: "📕",
        description: "A fascinating story filled with exciting adventures.",
        status: "Available"
    },
    {
        id: 4,
        title: "Learning Made Easy",
        category: "Education",
        icon: "📚",
        description: "A simple guide to effective learning and education.",
        status: "Available"
    },
    {
        id: 5,
        title: "Artificial Intelligence Basics",
        category: "Technology",
        icon: "💻",
        description: "An introduction to artificial intelligence concepts.",
        status: "Available"
    },
    {
        id: 6,
        title: "Exploring Nature",
        category: "Science",
        icon: "🔬",
        description: "Explore the wonders of nature and the environment.",
        status: "Available"
    }
];


/* ---------- DOM Elements ---------- */

const bookGrid = document.getElementById("bookGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const statusMessage = document.getElementById("statusMessage");
const bookCount = document.getElementById("bookCount");

const bookModal = document.getElementById("bookModal");
const closeModal = document.getElementById("closeModal");
const modalIcon = document.getElementById("modalIcon");
const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const modalDescription = document.getElementById("modalDescription");
const modalStatus = document.getElementById("modalStatus");


/* ---------- Error Handling ---------- */

function showError(message) {
    console.error("Library System Error:", message);

    if (statusMessage) {
        statusMessage.hidden = false;
        statusMessage.textContent = message;
    }
}


/* ---------- Display Books ---------- */

function displayBooks(bookList) {

    if (!bookGrid) {
        showError("Book section could not be loaded.");
        return;
    }

    bookGrid.innerHTML = "";

    if (bookList.length === 0) {
        statusMessage.hidden = false;
        statusMessage.textContent =
            "No books found. Try another search or category.";
        return;
    }

    statusMessage.hidden = true;

    bookList.forEach(function (book) {

        const article = document.createElement("article");
        article.className = "book-card";

        article.innerHTML = `
            <div class="book-cover">
                ${book.icon}
            </div>

            <div class="book-info">

                <span class="category">
                    ${book.category}
                </span>

                <h3>${book.title}</h3>

                <p>${book.description}</p>

                <div class="book-footer">

                    <span>${book.status}</span>

                    <button
                        type="button"
                        class="view-book"
                        data-id="${book.id}">
                        View Book
                    </button>

                </div>

            </div>
        `;

        bookGrid.appendChild(article);
    });
}


/* ---------- Search and Filter ---------- */

function filterBooks() {

    const searchTerm =
        searchInput.value.trim().toLowerCase();

    const selectedCategory =
        categoryFilter.value;

    const filteredBooks = books.filter(function (book) {

        const matchesSearch =
            book.title.toLowerCase().includes(searchTerm);

        const matchesCategory =
            selectedCategory === "all" ||
            book.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayBooks(filteredBooks);
}


/* ---------- Open Book Popup ---------- */

function openBook(bookId) {

    const book = books.find(function (item) {
        return item.id === Number(bookId);
    });

    if (!book) {
        console.error("Book not found:", bookId);
        return;
    }

    modalIcon.textContent = book.icon;
    modalTitle.textContent = book.title;
    modalCategory.textContent =
        "Category: " + book.category;
    modalDescription.textContent =
        book.description;
    modalStatus.textContent =
        "Status: " + book.status;

    bookModal.hidden = false;

    /* Make popup visible */
    bookModal.style.display = "flex";
}


/* ---------- Close Popup ---------- */

function closeBookModal() {

    if (bookModal) {
        bookModal.hidden = true;
        bookModal.style.display = "none";
    }
}


/* ---------- Search ---------- */

if (searchInput) {
    searchInput.addEventListener("input", filterBooks);
}


/* ---------- Category Filter ---------- */

if (categoryFilter) {
    categoryFilter.addEventListener("change", filterBooks);
}


/* ---------- View Book Button ---------- */

if (bookGrid) {

    bookGrid.addEventListener("click", function (event) {

        const button =
            event.target.closest(".view-book");

        if (!button) {
            return;
        }

        const bookId = button.getAttribute("data-id");

        openBook(bookId);
    });
}


/* ---------- Category Cards ---------- */

document
    .querySelectorAll(".category-card")
    .forEach(function (card) {

        card.addEventListener("click", function () {

            const category =
                card.getAttribute("data-category");

            if (categoryFilter) {
                categoryFilter.value = category;
                filterBooks();
            }

            const booksSection =
                document.getElementById("books");

            if (booksSection) {
                booksSection.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });


/* ---------- Close Button ---------- */

if (closeModal) {
    closeModal.addEventListener(
        "click",
        closeBookModal
    );
}


/* ---------- Click Outside Popup ---------- */

if (bookModal) {

    bookModal.addEventListener(
        "click",
        function (event) {

            if (event.target === bookModal) {
                closeBookModal();
            }
        }
    );
}


/* ---------- Escape Key ---------- */

document.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Escape") {
            closeBookModal();
        }
    }
);


/* ---------- Initial Load ---------- */

function initializeLibrary() {

    try {

        if (bookCount) {
            bookCount.textContent = books.length;
        }

        displayBooks(books);

    } catch (error) {

        console.error(
            "Library initialization error:",
            error
        );

        showError(
            "Library could not be loaded."
        );
    }
}


initializeLibrary();
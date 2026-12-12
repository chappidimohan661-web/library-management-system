"use strict";

/* =====================================================
   VITE ENVIRONMENT VARIABLES
   ===================================================== */

const APP_NAME = import.meta.env.VITE_APP_NAME;
const API_URL = import.meta.env.VITE_API_URL;
const APP_VERSION = import.meta.env.VITE_APP_VERSION;


/* =====================================================
   DAY 8 TASK 1 - STORAGE KEYS
   ===================================================== */

const STORAGE_KEYS = {
    search: "library_search",
    category: "library_category",
    bookmarks: "library_bookmarks",
    characterLimit: "library_character_limit"
};


/* =====================================================
   LIBRARY DATA
   ===================================================== */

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
        description: "Explore interesting concepts and discoveries in science.",
        status: "Available"
    },
    {
        id: 3,
        title: "The Great Adventure",
        category: "Fiction",
        icon: "📕",
        description: "A fascinating fictional journey full of adventure.",
        status: "Available"
    },
    {
        id: 4,
        title: "Learning Made Easy",
        category: "Education",
        icon: "📚",
        description: "Simple techniques to make learning easier and better.",
        status: "Available"
    },
    {
        id: 5,
        title: "Artificial Intelligence Basics",
        category: "Technology",
        icon: "💻",
        description: "An introduction to the basic concepts of artificial intelligence.",
        status: "Available"
    },
    {
        id: 6,
        title: "Exploring Nature",
        category: "Science",
        icon: "🔬",
        description: "Discover the beauty and wonders of the natural world.",
        status: "Available"
    }
];


/* =====================================================
   DAY 8 TASK 1 - BOOKMARK STATE
   ===================================================== */

let bookmarkedBooks = loadBookmarks();


/* =====================================================
   DOM ELEMENTS
   ===================================================== */

const bookGrid = document.getElementById("bookGrid");
const bookCount = document.getElementById("bookCount");

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const statusMessage = document.getElementById("statusMessage");

const bookModal = document.getElementById("bookModal");
const closeModal = document.getElementById("closeModal");

const modalIcon = document.getElementById("modalIcon");
const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const modalDescription = document.getElementById("modalDescription");
const modalStatus = document.getElementById("modalStatus");


/* =====================================================
   DAY 6 TASK 1 - API ELEMENTS
   ===================================================== */

const characterLimit =
    document.getElementById("characterLimit");

const loadCharactersBtn =
    document.getElementById("loadCharactersBtn");

const apiStatus =
    document.getElementById("apiStatus");

const characterContainer =
    document.getElementById("characterContainer");


/* =====================================================
   DAY 8 TASK 1 - LOAD BOOKMARKS
   ===================================================== */

function loadBookmarks() {

    try {

        const savedBookmarks =
            localStorage.getItem(
                STORAGE_KEYS.bookmarks
            );

        if (!savedBookmarks) {
            return [];
        }

        const parsedBookmarks =
            JSON.parse(savedBookmarks);

        if (!Array.isArray(parsedBookmarks)) {
            return [];
        }

        return parsedBookmarks
            .map(Number)
            .filter(function (id) {
                return Number.isInteger(id);
            });

    } catch (error) {

        console.error(
            "Unable to load bookmarks:",
            error
        );

        return [];
    }
}


/* =====================================================
   DAY 8 TASK 1 - SAVE BOOKMARKS
   ===================================================== */

function saveBookmarks() {

    try {

        localStorage.setItem(
            STORAGE_KEYS.bookmarks,
            JSON.stringify(bookmarkedBooks)
        );

    } catch (error) {

        console.error(
            "Unable to save bookmarks:",
            error
        );
    }
}


/* =====================================================
   DAY 8 TASK 1 - CHECK BOOKMARK
   ===================================================== */

function isBookmarked(bookId) {

    return bookmarkedBooks.includes(bookId);
}


/* =====================================================
   DAY 8 TASK 1 - TOGGLE BOOKMARK
   ===================================================== */

function toggleBookmark(bookId) {

    if (isBookmarked(bookId)) {

        bookmarkedBooks =
            bookmarkedBooks.filter(function (id) {
                return id !== bookId;
            });

    } else {

        bookmarkedBooks.push(bookId);
    }

    saveBookmarks();

    filterBooks();
}


/* =====================================================
   DISPLAY BOOKS
   ===================================================== */

function displayBooks(bookList) {

    bookGrid.innerHTML = "";

    if (bookList.length === 0) {

        statusMessage.textContent =
            "No books found.";

        statusMessage.hidden = false;

        return;
    }

    statusMessage.hidden = true;

    bookList.forEach(function (book) {

        const card =
            document.createElement("article");

        card.className = "book-card";

        const bookmarked =
            isBookmarked(book.id);

        card.innerHTML = `
            <div class="book-cover">
                ${book.icon}
            </div>

            <div class="book-info">

                <span class="category">
                    ${book.category}
                </span>

                <h3>
                    ${book.title}
                </h3>

                <p>
                    ${book.description}
                </p>

                <div class="book-footer">

                    <span>
                        ${book.status}
                    </span>

                    <button
                        type="button"
                        class="view-book"
                        data-id="${book.id}"
                    >
                        View Book
                    </button>

                    <button
                        type="button"
                        class="view-book bookmark-button"
                        data-bookmark-id="${book.id}"
                        aria-pressed="${bookmarked}"
                    >
                        ${bookmarked ? "★ Saved" : "☆ Save"}
                    </button>

                </div>

            </div>
        `;

        bookGrid.appendChild(card);
    });


    /* ---------- View Book Buttons ---------- */

    const viewButtons =
        document.querySelectorAll(".view-book");

    viewButtons.forEach(function (button) {

        if (button.classList.contains("bookmark-button")) {
            return;
        }

        button.addEventListener(
            "click",
            function () {

                const bookId =
                    Number(button.dataset.id);

                openBookModal(bookId);
            }
        );
    });


    /* ---------- Bookmark Buttons ---------- */

    const bookmarkButtons =
        document.querySelectorAll(".bookmark-button");

    bookmarkButtons.forEach(function (button) {

        button.addEventListener(
            "click",
            function () {

                const bookId =
                    Number(button.dataset.bookmarkId);

                toggleBookmark(bookId);
            }
        );
    });
}


/* =====================================================
   BOOK COUNT
   ===================================================== */

function updateBookCount() {

    bookCount.textContent = books.length;
}


/* =====================================================
   DAY 8 TASK 1 - SAVE FILTER STATE
   ===================================================== */

function saveFilterState() {

    try {

        localStorage.setItem(
            STORAGE_KEYS.search,
            searchInput.value
        );

        localStorage.setItem(
            STORAGE_KEYS.category,
            categoryFilter.value
        );

    } catch (error) {

        console.error(
            "Unable to save filter state:",
            error
        );
    }
}


/* =====================================================
   DAY 8 TASK 1 - RESTORE FILTER STATE
   ===================================================== */

function restoreFilterState() {

    try {

        const savedSearch =
            localStorage.getItem(
                STORAGE_KEYS.search
            );

        const savedCategory =
            localStorage.getItem(
                STORAGE_KEYS.category
            );

        if (savedSearch !== null) {
            searchInput.value = savedSearch;
        }

        if (
            savedCategory !== null &&
            Array.from(categoryFilter.options).some(
                function (option) {
                    return option.value === savedCategory;
                }
            )
        ) {
            categoryFilter.value =
                savedCategory;
        }

    } catch (error) {

        console.error(
            "Unable to restore filter state:",
            error
        );
    }
}


/* =====================================================
   SEARCH AND FILTER
   ===================================================== */

function filterBooks() {

    const searchText =
        searchInput.value.toLowerCase().trim();

    const selectedCategory =
        categoryFilter.value;

    saveFilterState();

    const filteredBooks =
        books.filter(function (book) {

            const matchesSearch =
                book.title
                    .toLowerCase()
                    .includes(searchText);

            const matchesCategory =
                selectedCategory === "all" ||
                book.category === selectedCategory;

            return matchesSearch && matchesCategory;
        });

    displayBooks(filteredBooks);
}


/* =====================================================
   BOOK MODAL
   ===================================================== */

function openBookModal(bookId) {

    const book =
        books.find(function (item) {
            return item.id === bookId;
        });

    if (!book) {
        return;
    }

    modalIcon.textContent =
        book.icon;

    modalTitle.textContent =
        book.title;

    modalCategory.textContent =
        `Category: ${book.category}`;

    modalDescription.textContent =
        book.description;

    modalStatus.textContent =
        `Status: ${book.status}`;

    bookModal.hidden = false;
}


/* =====================================================
   CLOSE MODAL
   ===================================================== */

function closeBookModal() {

    bookModal.hidden = true;
}


closeModal.addEventListener(
    "click",
    closeBookModal
);


bookModal.addEventListener(
    "click",
    function (event) {

        if (event.target === bookModal) {
            closeBookModal();
        }
    }
);


/* =====================================================
   ESCAPE KEY
   ===================================================== */

document.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Escape") {
            closeBookModal();
        }
    }
);


/* =====================================================
   SEARCH EVENT
   ===================================================== */

searchInput.addEventListener(
    "input",
    filterBooks
);


/* =====================================================
   CATEGORY FILTER EVENT
   ===================================================== */

categoryFilter.addEventListener(
    "change",
    filterBooks
);


/* =====================================================
   CATEGORY CARDS
   ===================================================== */

const categoryCards =
    document.querySelectorAll(".category-card");


categoryCards.forEach(function (card) {

    card.addEventListener(
        "click",
        function () {

            const category =
                card.dataset.category;

            categoryFilter.value =
                category;

            filterBooks();

            document
                .getElementById("books")
                .scrollIntoView({
                    behavior: "smooth"
                });
        }
    );
});


/* =====================================================
   DAY 8 TASK 1 - CHARACTER INPUT STORAGE
   ===================================================== */

function saveCharacterLimit() {

    try {

        sessionStorage.setItem(
            STORAGE_KEYS.characterLimit,
            characterLimit.value
        );

    } catch (error) {

        console.error(
            "Unable to save character input:",
            error
        );
    }
}


/* =====================================================
   DAY 8 TASK 1 - RESTORE CHARACTER INPUT
   ===================================================== */

function restoreCharacterLimit() {

    try {

        const savedLimit =
            sessionStorage.getItem(
                STORAGE_KEYS.characterLimit
            );

        if (savedLimit !== null) {

            characterLimit.value =
                savedLimit;
        }

    } catch (error) {

        console.error(
            "Unable to restore character input:",
            error
        );
    }
}


if (characterLimit) {

    characterLimit.addEventListener(
        "input",
        saveCharacterLimit
    );
}


/* =====================================================
   DAY 6 TASK 1
   ASYNCHRONOUS FETCH OPERATIONS
   ===================================================== */

async function loadCharacters() {

    const limit =
        Number(characterLimit.value);


    /* ---------- Save Input ---------- */

    saveCharacterLimit();


    /* ---------- Validation ---------- */

    if (!characterLimit.value.trim()) {

        apiStatus.textContent =
            "Please enter the number of characters.";

        characterContainer.innerHTML = "";

        return;
    }


    if (!Number.isInteger(limit)) {

        apiStatus.textContent =
            "Please enter a valid whole number.";

        characterContainer.innerHTML = "";

        return;
    }


    if (limit < 1 || limit > 20) {

        apiStatus.textContent =
            "Please enter a number between 1 and 20.";

        characterContainer.innerHTML = "";

        return;
    }


    /* ---------- Loading ---------- */

    apiStatus.textContent =
        "Loading characters...";

    characterContainer.innerHTML = "";


    try {

        /* ---------- Fetch API ---------- */

        const response =
            await fetch(
                `${API_URL}/character`
            );


        /* ---------- Check Response ---------- */

        if (!response.ok) {

            throw new Error(
                "Failed to fetch character data."
            );
        }


        /* ---------- Convert to JSON ---------- */

        const data =
            await response.json();


        /* ---------- Get Characters ---------- */

        const characters =
            data.results.slice(0, limit);


        /* ---------- Display Characters ---------- */

        characters.forEach(function (character) {

            const card =
                document.createElement("div");

            card.className =
                "character-card";

            card.innerHTML = `
                <img
                    src="${character.image}"
                    alt="${character.name}"
                >

                <div class="character-info">

                    <h3>
                        ${character.name}
                    </h3>

                    <p>
                        Species: ${character.species}
                    </p>

                    <p>
                        Status: ${character.status}
                    </p>

                    <p>
                        Gender: ${character.gender}
                    </p>

                </div>
            `;

            characterContainer.appendChild(card);
        });


        /* ---------- Success ---------- */

        apiStatus.textContent =
            `${characters.length} character(s) loaded successfully.`;


    } catch (error) {

        console.error(
            `${APP_NAME} API Error:`,
            error
        );

        apiStatus.textContent =
            "Something went wrong while loading data.";
    }
}


/* =====================================================
   API BUTTON EVENT
   ===================================================== */

if (loadCharactersBtn) {

    loadCharactersBtn.addEventListener(
        "click",
        loadCharacters
    );
}


/* =====================================================
   INITIALIZE LIBRARY
   ===================================================== */

function initializeLibrary() {

    restoreFilterState();

    restoreCharacterLimit();

    displayBooks(books);

    updateBookCount();

    console.log(
        `${APP_NAME} v${APP_VERSION} initialized successfully.`
    );

    filterBooks();
}


/* =====================================================
   START
   ===================================================== */

initializeLibrary();
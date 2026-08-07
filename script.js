// =====================================================
// MOVIEPULSE V2 - CLEAN COMPLETE SCRIPT
// =====================================================


// =====================================================
// MOVIE DATA
// =====================================================

const movies = [

    {
        title: "Oppenheimer",
        year: 2023,
        rating: 8.6,
        genre: "Drama",
        language: "English",
        poster: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
        description: "The story of J. Robert Oppenheimer and the development of the atomic bomb.",
        trailer: ""
    },

    {
        title: "Interstellar",
        year: 2014,
        rating: 8.7,
        genre: "Sci-Fi",
        language: "English",
        poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
        description: "Explorers travel through a wormhole in search of a new home for humanity.",
        trailer: ""
    },

    {
        title: "The Dark Knight",
        year: 2008,
        rating: 9.0,
        genre: "Action",
        language: "English",
        poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
        description: "Batman faces the Joker, a criminal mastermind who throws Gotham into chaos.",
        trailer: ""
    },

    {
        title: "Avengers: Endgame",
        year: 2019,
        rating: 8.4,
        genre: "Action",
        language: "English",
        poster: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
        description: "The Avengers attempt to reverse the devastating events caused by Thanos.",
        trailer: ""
    },

    {
        title: "Spider-Man: No Way Home",
        year: 2021,
        rating: 8.2,
        genre: "Action",
        language: "English",
        poster: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
        description: "Peter Parker asks Doctor Strange for help after his identity is revealed.",
        trailer: ""
    },

    {
        title: "Avatar: The Way of Water",
        year: 2022,
        rating: 7.6,
        genre: "Sci-Fi",
        language: "English",
        poster: "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
        description: "Jake Sully and Neytiri protect their family from a returning threat.",
        trailer: ""
    },

    {
        title: "Dune: Part Two",
        year: 2024,
        rating: 8.5,
        genre: "Sci-Fi",
        language: "English",
        poster: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
        description: "Paul Atreides joins the Fremen and begins his journey toward revenge.",
        trailer: ""
    },

    {
        title: "Top Gun: Maverick",
        year: 2022,
        rating: 8.2,
        genre: "Action",
        language: "English",
        poster: "https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DX17ljH.jpg",
        description: "Maverick trains a new generation of elite pilots for a dangerous mission.",
        trailer: ""
    },

    {
        title: "Leo",
        year: 2023,
        rating: 7.2,
        genre: "Action",
        language: "Tamil",
        poster: "",
        description: "A cafe owner is forced to confront a violent past.",
        trailer: ""
    },

    {
        title: "Vikram",
        year: 2022,
        rating: 8.3,
        genre: "Action",
        language: "Tamil",
        poster: "",
        description: "A special agent investigates a mysterious criminal network.",
        trailer: ""
    },

    {
        title: "Jailer",
        year: 2023,
        rating: 7.1,
        genre: "Action",
        language: "Tamil",
        poster: "",
        description: "A retired jailer returns to action to protect his family.",
        trailer: ""
    },

    {
        title: "Master",
        year: 2021,
        rating: 7.3,
        genre: "Action",
        language: "Tamil",
        poster: "",
        description: "A professor confronts a powerful criminal at a juvenile facility.",
        trailer: ""
    },

    {
        title: "Kaithi",
        year: 2019,
        rating: 8.4,
        genre: "Action",
        language: "Tamil",
        poster: "",
        description: "A prisoner becomes involved in a dangerous overnight mission.",
        trailer: ""
    },

    {
        title: "96",
        year: 2018,
        rating: 8.5,
        genre: "Romance",
        language: "Tamil",
        poster: "",
        description: "Two school sweethearts meet again years later.",
        trailer: ""
    },

    {
        title: "Jai Bhim",
        year: 2021,
        rating: 9.0,
        genre: "Drama",
        language: "Tamil",
        poster: "",
        description: "A lawyer fights for justice for a tribal couple.",
        trailer: ""
    },

    {
        title: "Soorarai Pottru",
        year: 2020,
        rating: 8.7,
        genre: "Drama",
        language: "Tamil",
        poster: "",
        description: "An ambitious man dreams of making air travel affordable.",
        trailer: ""
    },

    {
        title: "RRR",
        year: 2022,
        rating: 7.8,
        genre: "Action",
        language: "Telugu",
        poster: "",
        description: "Two revolutionaries form an unlikely friendship.",
        trailer: ""
    },

    {
        title: "Jawan",
        year: 2023,
        rating: 7.0,
        genre: "Action",
        language: "Hindi",
        poster: "",
        description: "A man fights corruption using his influence.",
        trailer: ""
    },

    {
        title: "Dangal",
        year: 2016,
        rating: 8.3,
        genre: "Drama",
        language: "Hindi",
        poster: "",
        description: "A former wrestler trains his daughters to become champions.",
        trailer: ""
    }

];


// =====================================================
// LOAD SAVED MOVIES
// =====================================================

try {

    const savedMovies =
        localStorage.getItem("moviePulseMovies");

    if (savedMovies) {

        const saved = JSON.parse(savedMovies);

        if (Array.isArray(saved)) {

            saved
                .slice()
                .reverse()
                .forEach(function (movie) {

                    movies.unshift(movie);

                });

        }

    }

} catch (error) {

    console.error(
        "Saved movies could not be loaded:",
        error
    );

}


// =====================================================
// HTML ELEMENTS
// =====================================================

const movieGrid =
    document.getElementById("movieGrid");

const trendingMovies =
    document.getElementById("trendingMovies");

const searchInput =
    document.getElementById("searchInput");

const searchBtn =
    document.getElementById("searchBtn");

const movieModal =
    document.getElementById("movieModal");

const movieDetails =
    document.getElementById("movieDetails");

const closeModal =
    document.getElementById("closeModal");

const noResults =
    document.getElementById("noResults");

const addMovieBtn =
    document.getElementById("addMovieBtn");


// =====================================================
// PLACEHOLDER IMAGE
// =====================================================

const placeholderImage =
    "data:image/svg+xml;charset=UTF-8," +
    "<svg xmlns='http://www.w3.org/2000/svg' width='500' height='750'>" +
    "<rect width='100%' height='100%' fill='%23151515'/>" +
    "<text x='50%' y='50%' dominant-baseline='middle' " +
    "text-anchor='middle' fill='white' font-size='32'>" +
    "MoviePulse" +
    "</text>" +
    "</svg>";


// =====================================================
// SAFE TEXT
// =====================================================

function escapeHTML(value) {

    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}


// =====================================================
// CREATE MOVIE CARD
// =====================================================

function createMovieCard(movie) {

    const card =
        document.createElement("div");

    card.className = "movie-card";

    const poster =
        movie.poster &&
        movie.poster.trim() !== ""

            ? movie.poster

            : placeholderImage;


    card.innerHTML = `

        <img
            class="movie-poster"
            src="${poster}"
            alt="${escapeHTML(movie.title)}"
            loading="lazy"
        >

        <div class="movie-info">

            <h3>
                ${escapeHTML(movie.title)}
            </h3>

            <div class="movie-meta">

                <span>
                    ${escapeHTML(movie.year)}
                </span>

                <span class="rating">
                    ⭐ ${escapeHTML(movie.rating)}
                </span>

            </div>

            <div class="movie-genre">
                🎭 ${escapeHTML(movie.genre)}
                •
                ${escapeHTML(movie.language)}
            </div>

            <button
                type="button"
                class="details-btn"
            >
                View Details →
            </button>

        </div>

    `;


    const image =
        card.querySelector(".movie-poster");


    if (image) {

        image.addEventListener(
            "error",
            function () {

                if (
                    this.src !== placeholderImage
                ) {

                    this.src =
                        placeholderImage;

                }

            }
        );

    }


    const detailsButton =
        card.querySelector(".details-btn");


    if (detailsButton) {

        detailsButton.addEventListener(
            "click",
            function (event) {

                event.stopPropagation();

                showMovieDetails(movie);

            }
        );

    }


    card.addEventListener(
        "click",
        function () {

            showMovieDetails(movie);

        }
    );


    return card;

}


// =====================================================
// DISPLAY MOVIES
// =====================================================

function displayMovies(list) {

    if (!movieGrid) {

        console.error(
            "Movie grid not found."
        );

        return;

    }


    movieGrid.innerHTML = "";


    if (
        !list ||
        list.length === 0
    ) {

        if (noResults) {

            noResults.style.display =
                "block";

        }

        return;

    }


    if (noResults) {

        noResults.style.display =
            "none";

    }


    list.forEach(function (movie) {

        movieGrid.appendChild(
            createMovieCard(movie)
        );

    });

}


// =====================================================
// DISPLAY TRENDING
// =====================================================

function displayTrending() {

    if (!trendingMovies) {

        console.error(
            "Trending container not found."
        );

        return;

    }


    trendingMovies.innerHTML = "";


    const trending =
        movies
            .slice()
            .sort(function (a, b) {

                return (
                    Number(b.rating) -
                    Number(a.rating)
                );

            })
            .slice(0, 8);


    trending.forEach(function (movie) {

        trendingMovies.appendChild(
            createMovieCard(movie)
        );

    });

}


// =====================================================
// SEARCH MOVIES
// =====================================================

function searchMovies() {

    if (!searchInput) {
        return;
    }


    const text =
        searchInput.value
            .trim()
            .toLowerCase();


    if (text === "") {

        displayMovies(movies);

        return;

    }


    const results =
        movies.filter(function (movie) {

            return (

                String(movie.title)
                    .toLowerCase()
                    .includes(text)

                ||

                String(movie.genre)
                    .toLowerCase()
                    .includes(text)

                ||

                String(movie.language)
                    .toLowerCase()
                    .includes(text)

                ||

                String(movie.year)
                    .includes(text)

            );

        });


    displayMovies(results);


    const moviesSection =
        document.getElementById("movies");


    if (moviesSection) {

        moviesSection.scrollIntoView({
            behavior: "smooth"
        });

    }

}


// =====================================================
// SEARCH EVENTS
// =====================================================

if (searchInput) {

    searchInput.addEventListener(
        "input",
        searchMovies
    );


    searchInput.addEventListener(
        "keydown",
        function (event) {

            if (event.key === "Enter") {

                searchMovies();

            }

        }
    );

}


if (searchBtn) {

    searchBtn.addEventListener(
        "click",
        searchMovies
    );

}


// =====================================================
// MOVIE DETAILS
// =====================================================

function showMovieDetails(movie) {

    if (
        !movieModal ||
        !movieDetails
    ) {

        return;

    }


    const poster =
        movie.poster &&
        movie.poster.trim() !== ""

            ? movie.poster

            : placeholderImage;


    let trailerHTML = "";


    if (
        movie.trailer &&
        movie.trailer.trim() !== ""
    ) {

        trailerHTML = `

            <p class="trailer-link">

                🎬

                <a
                    href="${escapeHTML(movie.trailer)}"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Watch Trailer
                </a>

            </p>

        `;

    }


    movieDetails.innerHTML = `

        <div class="details-container">

            <img
                src="${poster}"
                alt="${escapeHTML(movie.title)}"
                class="details-poster"
            >

            <div class="details-text">

                <h2>
                    ${escapeHTML(movie.title)}
                </h2>

                <div class="details-rating">
                    ⭐ ${escapeHTML(movie.rating)} / 10
                </div>

                <p>
                    <strong>Year:</strong>
                    ${escapeHTML(movie.year)}
                </p>

                <p>
                    <strong>Language:</strong>
                    ${escapeHTML(movie.language)}
                </p>

                <p>
                    <strong>Genre:</strong>
                    ${escapeHTML(movie.genre)}
                </p>

                <p>
                    ${escapeHTML(movie.description)}
                </p>

                ${trailerHTML}

            </div>

        </div>

    `;


    const detailsImage =
        movieDetails.querySelector(
            ".details-poster"
        );


    if (detailsImage) {

        detailsImage.addEventListener(
            "error",
            function () {

                this.src =
                    placeholderImage;

            }
        );

    }


    movieModal.classList.add("active");

    document.body.style.overflow =
        "hidden";

}


// =====================================================
// CLOSE MODAL
// =====================================================

function closeMovieModal() {

    if (!movieModal) {
        return;
    }


    movieModal.classList.remove(
        "active"
    );


    document.body.style.overflow =
        "auto";

}


if (closeModal) {

    closeModal.addEventListener(
        "click",
        closeMovieModal
    );

}


if (movieModal) {

    movieModal.addEventListener(
        "click",
        function (event) {

            if (
                event.target === movieModal
            ) {

                closeMovieModal();

            }

        }
    );

}


// =====================================================
// ESC KEY
// =====================================================

document.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Escape") {

            closeMovieModal();

        }

    }
);


// =====================================================
// HERO BUTTON
// =====================================================

function scrollToMovies() {

    const moviesSection =
        document.getElementById("movies");


    if (moviesSection) {

        moviesSection.scrollIntoView({
            behavior: "smooth"
        });

    }

}


window.scrollToMovies =
    scrollToMovies;


// =====================================================
// ADD MOVIE
// =====================================================

if (addMovieBtn) {

    addMovieBtn.addEventListener(
        "click",
        function () {

            const titleElement =
                document.getElementById(
                    "movieTitle"
                );

            const yearElement =
                document.getElementById(
                    "movieYear"
                );

            const ratingElement =
                document.getElementById(
                    "movieRating"
                );

            const genreElement =
                document.getElementById(
                    "movieGenre"
                );

            const languageElement =
                document.getElementById(
                    "movieLanguage"
                );

            const posterElement =
                document.getElementById(
                    "moviePoster"
                );

            const descriptionElement =
                document.getElementById(
                    "movieDescription"
                );

            const trailerElement =
                document.getElementById(
                    "movieTrailer"
                );


            // =============================================
            // CHECK FORM
            // =============================================

            if (
                !titleElement ||
                !yearElement ||
                !ratingElement ||
                !genreElement ||
                !languageElement ||
                !descriptionElement
            ) {

                alert(
                    "❌ Movie form fields are missing."
                );

                return;

            }


            // =============================================
            // GET VALUES
            // =============================================

            const title =
                titleElement.value.trim();

            const year =
                Number(yearElement.value);

            const rating =
                Number(ratingElement.value);

            const genre =
                genreElement.value.trim();

            const language =
                languageElement.value.trim();

            const poster =
                posterElement
                    ? posterElement.value.trim()
                    : "";

            const description =
                descriptionElement.value.trim();

            const trailer =
                trailerElement
                    ? trailerElement.value.trim()
                    : "";


            // =============================================
            // VALIDATION
            // =============================================

            if (
                !title ||
                !yearElement.value ||
                !ratingElement.value ||
                !genre ||
                !language ||
                !description
            ) {

                alert(
                    "⚠️ Please fill Title, Year, Rating, Genre, Language and Description."
                );

                return;

            }


            if (
                !Number.isFinite(year) ||
                year < 1888
            ) {

                alert(
                    "⚠️ Please enter a valid release year."
                );

                return;

            }


            if (
                !Number.isFinite(rating) ||
                rating < 0 ||
                rating > 10
            ) {

                alert(
                    "⚠️ Rating must be between 0 and 10."
                );

                return;

            }


            // =============================================
            // CREATE NEW MOVIE
            // =============================================

            const newMovie = {

                title: title,

                year: year,

                rating: rating,

                genre: genre,

                language: language,

                poster: poster,

                description: description,

                trailer: trailer

            };


            // =============================================
            // ADD TO MOVIE ARRAY
            // =============================================

            movies.unshift(
                newMovie
            );


            // =============================================
            // SAVE TO LOCAL STORAGE
            // =============================================

            let customMovies = [];


            try {

                const saved =
                    localStorage.getItem(
                        "moviePulseMovies"
                    );


                if (saved) {

                    customMovies =
                        JSON.parse(saved);

                }


                if (
                    !Array.isArray(
                        customMovies
                    )
                ) {

                    customMovies = [];

                }

            } catch (error) {

                customMovies = [];

            }


            customMovies.unshift(
                newMovie
            );


            localStorage.setItem(
                "moviePulseMovies",
                JSON.stringify(
                    customMovies
                )
            );


            // =============================================
            // UPDATE WEBSITE
            // =============================================

            displayMovies(movies);

            displayTrending();


            // =============================================
            // SUCCESS
            // =============================================

            alert(
                "✅ Movie added successfully!"
            );


            // =============================================
            // CLEAR FORM
            // =============================================

            titleElement.value = "";

            yearElement.value = "";

            ratingElement.value = "";

            genreElement.value = "";

            languageElement.value = "";


            if (posterElement) {

                posterElement.value = "";

            }


            descriptionElement.value = "";


            if (trailerElement) {

                trailerElement.value = "";

            }


            // =============================================
            // SCROLL TO MOVIES
            // =============================================

            const moviesSection =
                document.getElementById(
                    "movies"
                );


            if (moviesSection) {

                moviesSection.scrollIntoView({
                    behavior: "smooth"
                });

            }

        }
    );

} else {

    console.error(
        "❌ Add Movie button not found."
    );

}


// =====================================================
// INITIAL LOAD
// =====================================================

displayMovies(movies);

displayTrending();


// =====================================================
// DONE
// =====================================================

console.log(
    "🎬 MoviePulse V2 script loaded successfully!"
);
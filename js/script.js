var writers = ["J. K. Rowling", "Stephen King", "Agatha Christie", "J.R.R. Tolkien", "George Orwell"];
var allBooks = {};
var modalElem = document.querySelector("#kedvencModal");
var Konyvtarmodal = modalElem && new bootstrap.Modal(modalElem);
var kapcsolatElem = document.querySelector("#Kapcsolatmodal");
var Kapcsolatmodal = kapcsolatElem && new bootstrap.Modal(kapcsolatElem);

if (performance.getEntriesByType("navigation")[0].type == "reload" && sessionStorage.getItem("session")) {
    deleteFavourites(sessionStorage.getItem("session"));
    sessionStorage.removeItem("session");
}
var session = sessionStorage.getItem("session") || String(Date.now());
sessionStorage.setItem("session", session);

async function deleteFavourites(oldSession) {
    try {
        var response = await fetch("https://reeldev.hu/api/6b127f0677c5f292068005/kedvencKonyv");
        var data = await response.json();

        for (let i = 0; i < data.length; i++) {
            if (data[i].session == oldSession) {
                var id = data[i].id || data[i].id;
                var result = await fetch("https://reeldev.hu/api/6b127f0677c5f292068005/kedvencKonyv/" + id, {
                    method: "DELETE"
                });
                if (!result.ok) {
                    console.log("Sikertelen törlés: " + result.status);
                }
            }
        }
    } catch (error) {
        console.log(error);
    }
}

function createCard(book, button) {
    return `
    <div class="col">
        <div class="card h-100">
            <img src="https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg" class="card-img-top" alt="${book.title}" title="${book.title}">
            <div class="card-body text-center">
                <h3 class="card-title fs-5">${book.title}</h3>
                <p class="card-text">
                    <strong>Író: ${book.author_name[0]}</strong><br>
                    <strong>Első kiadás: ${book.first_publish_year}</strong><br>
                </p>
                <p class="text-center">
                    <a href="https://openlibrary.org${book.key}" target="_blank" class="btn btn-success">Részletek</a>
                </p>
                ${button}
            </div>
        </div>
    </div>`;
}

function favButton(key) {
    return `<button type="button" class="btn btn-info" onclick="save('${key}')">Kedvencekhez hozzáadás</button>`;
}

async function getBooks() {
    try {
        for (let w = 0; w < writers.length; w++) {
            var response = await fetch("https://openlibrary.org/search.json?author=" + encodeURIComponent(writers[w]) + "&limit=30&fields=key,title,author_name,first_publish_year,cover_i");
            var data = await response.json();
            var cards = "";
            var titles = [];

            for (let i = 0; i < data.docs.length && titles.length < 4; i++) {
                const book = data.docs[i];
                if (book.cover_i && book.author_name && book.author_name.includes(writers[w]) && !titles.includes(book.title.toLowerCase())) {
                    titles.push(book.title.toLowerCase());
                    allBooks[book.key] = book;
                    cards += createCard(book, favButton(book.key));
                }
            }

            document.querySelector(".authors").innerHTML += `
            <section class="mb-5">
                <h2 class="text-center mb-4">${writers[w]}</h2>
                <div class="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">${cards}</div>
            </section>`;
        }
    } catch (error) {
        alert(error);
    }
}

async function save(key) {
    try {
        var response = await fetch("https://reeldev.hu/api/6b127f0677c5f292068005/kedvencKonyv", {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify({
                "session": session,
                "book": allBooks[key]
            })
        });
        if (!response.ok) {
            throw "Sikertelen mentés: " + response.status;
        }
        Konyvtarmodal.show();
    } catch (error) {
        alert(error);
    }
}

async function getFavourites() {
    try {
        var response = await fetch("https://reeldev.hu/api/6b127f0677c5f292068005/kedvencKonyv");
        var data = await response.json();
        var cards = "";

        for (let i = 0; i < data.length; i++) {
            if (data[i].session == session && data[i].book) {
                cards += createCard(data[i].book, "");
            }
        }
        document.querySelector(".favorites").innerHTML = cards;
    } catch (error) {
        alert(error);
    }
}

async function searchBooks() {
    try {
        var type = document.querySelector("#searchType").value;
        var text = document.querySelector("#searchInput").value;
        document.querySelector("#searchStatus").innerHTML = "Keresés folyamatban...";
        document.querySelector("#results").innerHTML = "";

        var response = await fetch("https://openlibrary.org/search.json?" + type + "=" + encodeURIComponent(text) + "&limit=24&fields=key,title,author_name,first_publish_year,cover_i");
        if (!response.ok) {
            throw "Open Library hiba: " + response.status;
        }
        var data = await response.json();
        var count = 0;

        for (let i = 0; i < data.docs.length; i++) {
            const book = data.docs[i];
            if (book.cover_i && book.author_name) {
                allBooks[book.key] = book;
                document.querySelector("#results").innerHTML += createCard(book, favButton(book.key));
                count++;
            }
        }
        document.querySelector("#searchStatus").innerHTML = count + " találat";
    } catch (error) {
        document.querySelector("#searchStatus").innerHTML = "";
        alert(error);
    }
}


function createAuthorCard(name, key) {
    return `
    <div class="col">
        <div class="card h-100 shadow">
            <img src="https://covers.openlibrary.org/a/olid/${key}-L.jpg?default=false" class="card-img-top" alt="${name}" title="${name}">
            <div class="card-body text-center p-5 d-flex flex-column justify-content-center">
                <h3 class="card-title fs-3 mb-4">${name}</h3>
                <p class="text-center mb-0">
                    <a href="https://openlibrary.org/authors/${key}" target="_blank" class="btn btn-success btn-lg">Szerző leírása</a>
                </p>
            </div>
        </div>
    </div>`;
}

async function getAuthors() {
    try {
        var cards = "";

        for (let w = 0; w < writers.length; w++) {
            var response = await fetch("https://openlibrary.org/search/authors.json?q=" + encodeURIComponent(writers[w]) + "&limit=1");
            var data = await response.json();

            if (data.docs.length > 0) {
                cards += createAuthorCard(writers[w], data.docs[0].key);
            }
        }
        document.querySelector(".authorCards").innerHTML = cards;
    } catch (error) {
        alert(error);
    }
}

document.querySelectorAll("#contactForm, #ratingForm").forEach(function (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        Kapcsolatmodal.show();
        form.reset();
    });
});

if (document.querySelector(".authorCards")) {
    getAuthors();
}

if (document.querySelector(".favorites")) {
    getFavourites();
}

if (document.querySelector(".authors")) {
    getBooks();
}
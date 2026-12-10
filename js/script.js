const API_URL = "https://reeldev.hu/api/6b127f0677c5f292068005/kedvencKonyv";

const writers = [
    "J. K. Rowling",
    "Stephen King",
    "Agatha Christie",
    "J.R.R. Tolkien",
    "George Orwell"
];


const allBooks = {};

async function getBooks(writer) {
    try {
        const response = await fetch("https://openlibrary.org/search.json?author=" + encodeURIComponent(writer) + "&limit=30&fields=key,title,author_name,first_publish_year,cover_i");
        const data = await response.json();
        const books = [];
        const titles = [];

        for (let i = 0; i < data.docs.length; i++) {
            const doc = data.docs[i];
            const title = doc.title.toLowerCase();

            if (doc.cover_i && doc.author_name && doc.author_name.includes(writer) && !titles.includes(title)) {
                titles.push(title);
                books.push(doc);
            }
            if (books.length == 4) {
                break;
            }
        }
        return books;
    } catch (error) {
        alert(error);
        return [];
    }
}


function createCard(book, withButton) {
    const button = withButton
        ? `<p class="text-center">
                <button type="button" class="btn btn-info fav-btn" data-key="${book.key}">Kedvencekhez hozzáadás</button>
           </p>`
        : "";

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

async function showBooks() {
    try {
        for (let w = 0; w < writers.length; w++) {
            const books = await getBooks(writers[w]);
            let cards = "";

            for (let i = 0; i < books.length; i++) {
                const book = books[i];
                allBooks[book.key] = book;
                cards += createCard(book, true);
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

async function save(book) {
    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                author_name: book.author_name[0],
                book: book
            })
        });

        if (response.ok) {
            alert("Sikeres mentés!");
            if (document.querySelector(".favorites")) {
                getFavorites();
            }
        } else {
            alert("Sikertelen mentés: " + response.status);
        }
    } catch (error) {
        alert(error);
    }
}

async function getFavorites() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        console.log(data);

        const favorites = document.querySelector(".favorites");
        favorites.innerHTML = "";

        for (let i = 0; i < data.length; i++) {
            const book = data[i].book;
            if (!book) continue;
            favorites.innerHTML += createCard(book, false);
        }
    } catch (error) {
        alert(error);
    }
}

document.addEventListener("click", function (e) {
    const button = e.target.closest(".fav-btn");
    if (button) {
        save(allBooks[button.dataset.key]);
    }
});

if (document.querySelector(".authors")) {
    showBooks();
}
if (document.querySelector(".favorites")) {
    getFavorites();
}
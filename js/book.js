class Book {
    #key;
    #title;
    #author;
    #year;
    #coverId;

    constructor(data) {
        this.#key = data.key;
        this.#title = data.title;
        this.#author = data.author_name[0];
        this.#year = data.first_publish_year;
        this.#coverId = data.cover_i;
    }

    get key() {
        return this.#key;
    }

    get title() {
        return this.#title;
    }

    #coverUrl() {
        return `https://covers.openlibrary.org/b/id/${this.#coverId}-L.jpg`;
    }

    createCard(button) {
        return `
        <div class="col">
            <div class="card h-100">
                <img src="${this.#coverUrl()}" class="card-img-top" alt="${this.#title}" title="${this.#title}">
                <div class="card-body text-center">
                    <h3 class="card-title fs-5">${this.#title}</h3>
                    <p class="card-text">
                        <strong>Író: ${this.#author}</strong><br>
                        <strong>Első kiadás: ${this.#year}</strong><br>
                    </p>
                    <p class="text-center">
                        <a href="https://openlibrary.org${this.#key}" target="_blank" class="btn btn-success">Részletek</a>
                    </p>
                    ${button}
                </div>
            </div>
        </div>`;
    }
}

if (typeof module !== "undefined") {
    module.exports = Book;
}
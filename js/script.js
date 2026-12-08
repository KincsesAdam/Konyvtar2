var writers = [
    "J. K. Rowling",
    "Stephen King",
    "Agatha Christie",
    "J. R. R. Tolkien",
    "George Orwell"
];

async function getBooks(writer){
    try{
        var response = await fetch("https://openlibrary.org/search.json?author=" + encodeURIComponent(writer) + "&limit=30&fields=key,title,author_name,first_publish_year,cover_i");
        var data = await response.json();
        var books = [];
        var titles = [];

        for (let i = 0; i < data.docs.length; i++) {
            const doc = data.docs[i];
            var title = doc.title.toLowerCase();

            // csak olyan könyv kell, aminek van borítója, az író tényleg ő, és még nem szerepelt ilyen cím
            if(doc.cover_i && doc.author_name && doc.author_name.includes(writer) && !titles.includes(title)){
                titles.push(title);
                books.push(doc);
            }
            if(books.length == 4){
                break;
            }
        }
        return books;
    }catch(error){
        alert(error);
        return [];
    }
}

async function showBooks(){
    try{
        for (let w = 0; w < writers.length; w++) {
            var books = await getBooks(writers[w]);
            var cards = "";

            for (let i = 0; i < books.length; i++) {
                const book = books[i];
                cards += `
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
                </div>
            </div>
        </div>`;
            }

            document.querySelector(".authors").innerHTML += `
    <section class="mb-5">
        <h2 class="text-center mb-4">${writers[w]}</h2>
        <div class="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">${cards}
        </div>
    </section>`;
        }
    }catch(error){
        alert(error);
    }
}

showBooks();

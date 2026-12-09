var writers = [
    "J. K. Rowling",
    "Stephen King",
    "Agatha Christie",
    "J.R.R. Tolkien",
    "George Orwell"
];

var response = await fetch("https://openlibrary.org/search.json?author=&limit=30&fields=key,title,author_name,first_publish_year,cover_i");

async function getBooks(writer){
    try{
        var response = await fetch("https://openlibrary.org/search.json?author=" + encodeURIComponent(writer) + "&limit=30&fields=key,title,author_name,first_publish_year,cover_i");
        var data = await response.json();
        var books = [];
        var titles = [];

        for (let i = 0; i < data.docs.length; i++) {
            const doc = data.docs[i];
            var title = doc.title.toLowerCase();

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
                    <p class="text-center">
                        <a href ="kivasaglista.html" target="_blank" class="btn btn-info">Kedvencekhez hozzáadás</a>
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


async function save() {
    try{
        var response = await fetch("https://reeldev.hu/api/6b127f0677c5f292068005/kedvencKonyv", {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify({
                "author_name": name,
                "book" : book,
        })
    });
    var data = await response.json();

    if(data["message"] == "Data-created"){
        alert("Save succesful!")
        getFavorites();
        }
    }catch(error){
        alert(error);
    }
}

async function getFavorites() {
    try {
        var response = await fetch("https://reeldev.hu/api/6b127f0677c5f292068005/kedvencKonyv");
        var data = await response.json();
         document.querySelector(".favorites").innerHTML = "";

        for (let i = 0; i < data.length; i++) {
            const user = data[i];
            document.querySelector(".favorites").innerHTML += `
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
    } catch (error) {
        alert(error)
    }
}

showBooks();
getFavorites();

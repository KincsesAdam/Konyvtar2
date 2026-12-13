var gyuruk = new Book({
    key: "/works/OL27448W",
    title: "The Lord of the Rings",
    author_name: ["J.R.R. Tolkien", "Masodik Szerzo"],
    first_publish_year: 1954,
    cover_i: 14625765
});
var dune = new Book({
    key: "/works/OL893415W",
    title: "Dune",
    author_name: ["Frank Herbert"],
    first_publish_year: 1965,
    cover_i: 11481354
});

console.assert(gyuruk.getKey() === "/works/OL27448W", "Hiba a getKey() metódusban, mert nem a megadott kulcsot adja vissza.");
console.assert(gyuruk.getTitle() === "The Lord of the Rings", "Hiba a getTitle() metódusban, mert nem a megadott címet adja vissza.");
console.assert(dune.getKey() === "/works/OL893415W", "Hiba a getKey() metódusban, mert a példányok kulcsai keverednek.");
console.assert(dune.getTitle() === "Dune", "Hiba a getTitle() metódusban, mert a példányok címei keverednek.");

console.assert(gyuruk.coverUrl() === "https://covers.openlibrary.org/b/id/14625765-L.jpg", "Hiba a coverUrl() metódusban, mert rossz a borító címe.");
console.assert(dune.coverUrl() === "https://covers.openlibrary.org/b/id/11481354-L.jpg", "Hiba a coverUrl() metódusban, mert rossz a borító címe.");

var gomb = '<button class="btn btn-primary">Kedvencekhez</button>';
var kartya = gyuruk.createCard(gomb);

console.assert(kartya.includes('src="https://covers.openlibrary.org/b/id/14625765-L.jpg"'), "Hiba a createCard() metódusban, mert hiányzik vagy rossz a borítókép.");
console.assert(kartya.includes('alt="The Lord of the Rings"'), "Hiba a createCard() metódusban, mert rossz a kép alt szövege.");
console.assert(kartya.includes('title="The Lord of the Rings"'), "Hiba a createCard() metódusban, mert rossz a kép title szövege.");
console.assert(kartya.includes('<h3 class="card-title fs-5">The Lord of the Rings</h3>'), "Hiba a createCard() metódusban, mert hiányzik a cím.");
console.assert(kartya.includes("Író: J.R.R. Tolkien<"), "Hiba a createCard() metódusban, mert nem az első szerző jelenik meg.");
console.assert(!kartya.includes("Masodik Szerzo"), "Hiba a konstruktorban, mert nem csak az első szerzőt tárolja el.");
console.assert(kartya.includes("Első kiadás: 1954<"), "Hiba a createCard() metódusban, mert rossz az első kiadás éve.");
console.assert(kartya.includes('href="https://openlibrary.org/works/OL27448W"'), "Hiba a createCard() metódusban, mert rossz a Részletek link.");
console.assert(kartya.includes('target="_blank"'), "Hiba a createCard() metódusban, mert a link nem új lapon nyílik meg.");
console.assert(kartya.includes(gomb), "Hiba a createCard() metódusban, mert a paraméterben kapott gomb nem kerül a kártyára.");
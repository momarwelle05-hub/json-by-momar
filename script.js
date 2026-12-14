let pokemons = [];
fetch ("data/pokemons.json")
.then((response) => response.json())
 .then((data) => {
 pokemons = data;
 console.log(pokemons);
 renderpokemons(pokemons);
 const searchInput = document.querySelector("search");
 searchInput.addEventListener("input", {} => )
 });
function createpokemoncard(pokemon) {
    const article = document.createElement("article");
    article.className = "poke-card";
    const img = document.createElement('img');
    img.src = pokemon.image;
    img.alt = pokemon.name;
    const title = document.createElement("h2");
    title.textContent =pokemon.name;
    const ul = document.createElement('ul');
    pokemon.types.forEach((type) => {
        const li = document.createElement("li");
        li.textContent = type;
        ul.appendChild(li);
    });
    article.appendChild(img);
    article.appendChild(title);
    article.appendChild(ul);
    return article;
}
function renderpokemons(list) {
    const gallery = document.querySelector(".poke-list");
    const count = document.querySelector(".poke-count");
    gallery.textContent;
    list.forEach((pokemon) => {
        gallery.appendChild(createpokemoncard(pokemon));
    });
    count.textContent = list.length;
}
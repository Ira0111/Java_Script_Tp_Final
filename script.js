const page = window.location.pathname;

function loadCharacters() {
    let allCharacters = [];

    fetch('https://hp-api.onrender.com/api/characters')
        .then(res => res.json())
        .then(data => {
            allCharacters = data;
            displayCharacters(allCharacters);
        });

    function displayCharacters(personnages) {
        const container = document.querySelector(".characters");
        container.innerHTML = "";

        personnages.forEach(p => {

            if (!p.image || p.image.trim() === "") return;

            const article = document.createElement("article");

            const image = document.createElement("img");
            image.src = p.image;

            const name = document.createElement("h3");
            name.textContent = p.name;

            const birthdate = document.createElement("p");
            birthdate.textContent = "Date de naissance : " + (p.dateOfBirth || "Inconnue");

            const house = document.createElement("p");
            house.textContent = "Maison : " + (p.house || "Aucune");

            const ancestry = document.createElement("p");
            ancestry.textContent = "Sang : " + (p.ancestry || "Inconnu");

            const actor = document.createElement("p");
            actor.textContent = "Acteur : " + (p.actor || "Inconnu");

            if (p.house) article.classList.add(p.house.toLowerCase());

            article.appendChild(image);
            article.appendChild(name);
            article.appendChild(birthdate);
            article.appendChild(house);
            article.appendChild(ancestry);
            article.appendChild(actor);

            container.appendChild(article);
        });
    }

    // Recherche
    document.getElementById("search").addEventListener("input", function () {
        const value = this.value.toLowerCase();
        const filtered = allCharacters.filter(p =>
            p.name.toLowerCase().includes(value)
        );
        displayCharacters(filtered);
    });
}

function loadWands() {
    let allWands = [];

    fetch('https://hp-api.onrender.com/api/characters')
        .then(res => res.json())
        .then(data => {
            allWands = data;
            displayWands(allWands);
        });

    function displayWands(personnages) {
        const container = document.querySelector(".wand");
        container.innerHTML = "";

        personnages.forEach(p => {

            if (!p.wand || (!p.wand.wood && !p.wand.core && !p.wand.length)) {
                return;
            }

            const article = document.createElement("article");

            const name = document.createElement("h3");
            name.textContent = p.name;

            const wood = document.createElement("p");
            wood.textContent = "Bois : " + (p.wand.wood || "Inconnu");

            const core = document.createElement("p");
            core.textContent = "Cœur : " + (p.wand.core || "Inconnu");

            const length = document.createElement("p");
            length.textContent = "Longueur : " + (p.wand.length || "Inconnue");

            if (p.house) article.classList.add(p.house.toLowerCase());

            article.appendChild(name);
            article.appendChild(wood);
            article.appendChild(core);
            article.appendChild(length);

            container.appendChild(article);
        });
    }

    // Recherche
    document.getElementById("search").addEventListener("input", function () {
        const value = this.value.toLowerCase();
        const filtered = allWands.filter(p =>
            p.name.toLowerCase().includes(value)
        );
        displayWands(filtered);
    });
}

function loadSpells() {
    let allSpells = [];

    fetch('https://hp-api.onrender.com/api/spells')
        .then(res => res.json())
        .then(data => {
            allSpells = data;
            displaySpells(allSpells);
        });

    function displaySpells(spells) {
        const container = document.querySelector(".spells");
        container.innerHTML = "";

        spells.forEach(spell => {

            const article = document.createElement("article");

            const name = document.createElement("h3");
            name.textContent = spell.name;

            const description = document.createElement("p");
            description.textContent = spell.description || "Aucune description";

            article.appendChild(name);
            article.appendChild(description);

            container.appendChild(article);
        });
    }

    // Recherche
    document.getElementById("search").addEventListener("input", function () {
        const value = this.value.toLowerCase();

        const filtered = allSpells.filter(spell =>
            spell.name.toLowerCase().includes(value)
        );

        displaySpells(filtered);
    });
}

if (page.includes("character.html")) loadCharacters();
if (page.includes("baguette.html")) loadWands();
if (page.includes("spell.html")) loadSpells();


const toggle = document.getElementById("theme-toggle");

toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    // Change icon
    toggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";

    // Sauvegarde du thème
    localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
});

// Charger le thème sauvegardé
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    toggle.textContent = "☀️";
}

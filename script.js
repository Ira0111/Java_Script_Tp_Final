// ------------------------------------------------------
// 1. Light / Dark Mode (fonctionne sur toutes les pages)
// ------------------------------------------------------

// Deux boutons : desktop + mobile
const toggleDesktop = document.getElementById("theme-toggle-desktop");
const toggleMobile = document.getElementById("theme-toggle-mobile");

// Fonction commune
function applyTheme() {
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
        if (toggleDesktop) toggleDesktop.textContent = "☀️";
        if (toggleMobile) toggleMobile.textContent = "☀️";
    } else {
        document.body.classList.remove("dark");
        if (toggleDesktop) toggleDesktop.textContent = "🌙";
        if (toggleMobile) toggleMobile.textContent = "🌙";
    }
}

// Appliquer le thème au chargement
applyTheme();

// Fonction de bascule
function toggleTheme() {
    const isDark = document.body.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    applyTheme();
}

// Écouteurs pour les deux boutons
if (toggleDesktop) toggleDesktop.addEventListener("click", toggleTheme);
if (toggleMobile) toggleMobile.addEventListener("click", toggleTheme);


// ------------------------------------------------------
// 2. Menu Burger
// ------------------------------------------------------
const burger = document.getElementById("burger");
const nav = document.querySelector("header nav .navigation");

if (burger && nav) {
    burger.addEventListener("click", () => {
        nav.classList.toggle("open");
    });
}


// ------------------------------------------------------
// 3. Characters (HP API)
// ------------------------------------------------------
function loadCharacters() {
    let allCharacters = [];

    fetch('https://hp-api.onrender.com/api/characters')
        .then(res => res.json())
        .then(data => {
            allCharacters = data;
            displayCharacters(allCharacters);
        });

    function displayCharacters(list) {
        const container = document.querySelector(".characters");
        container.innerHTML = "";

        list.forEach(p => {
            if (!p.image || p.image.trim() === "") return;

            const article = document.createElement("article");
            if (p.house) article.classList.add(p.house.toLowerCase());

            article.innerHTML = `
                <img src="${p.image}" alt="${p.name}">
                <h3>${p.name}</h3>
                <p><strong>Date de naissance :</strong> ${p.dateOfBirth || "Inconnue"}</p>
                <p><strong>Maison :</strong> ${p.house || "Aucune"}</p>
                <p><strong>Sang :</strong> ${p.ancestry || "Inconnu"}</p>
                <p><strong>Acteur :</strong> ${p.actor || "Inconnu"}</p>
            `;

            container.appendChild(article);
        });
    }

    const search = document.getElementById("search");
    if (search) {
        search.addEventListener("input", function () {
            const value = this.value.toLowerCase();
            const filtered = allCharacters.filter(p =>
                p.name.toLowerCase().includes(value)
            );
            displayCharacters(filtered);
        });
    }
}


// ------------------------------------------------------
// 4. Wands (HP API)
// ------------------------------------------------------
function loadWands() {
    let allWands = [];

    fetch('https://hp-api.onrender.com/api/characters')
        .then(res => res.json())
        .then(data => {
            allWands = data;
            displayWands(allWands);
        });

    function displayWands(list) {
        const container = document.querySelector(".wand");
        container.innerHTML = "";

        list.forEach(p => {
            if (!p.wand || (!p.wand.wood && !p.wand.core && !p.wand.length)) return;

            const article = document.createElement("article");
            if (p.house) article.classList.add(p.house.toLowerCase());

            article.innerHTML = `
                <h3>${p.name}</h3>
                <p><strong>Bois :</strong> ${p.wand.wood || "Inconnu"}</p>
                <p><strong>Cœur :</strong> ${p.wand.core || "Inconnu"}</p>
                <p><strong>Longueur :</strong> ${p.wand.length || "Inconnue"}</p>
            `;

            container.appendChild(article);
        });
    }

    const search = document.getElementById("search");
    if (search) {
        search.addEventListener("input", function () {
            const value = this.value.toLowerCase();
            const filtered = allWands.filter(p =>
                p.name.toLowerCase().includes(value)
            );
            displayWands(filtered);
        });
    }
}


// ------------------------------------------------------
// 5. Spells (HP API)
// ------------------------------------------------------
function loadSpells() {
    let allSpells = [];

    fetch('https://hp-api.onrender.com/api/spells')
        .then(res => res.json())
        .then(data => {
            allSpells = data;
            displaySpells(allSpells);
        });

    function displaySpells(list) {
        const container = document.querySelector(".spells");
        container.innerHTML = "";

        list.forEach(spell => {
            const article = document.createElement("article");

            article.innerHTML = `
                <h3>${spell.name}</h3>
                <p>${spell.description || "Aucune description"}</p>
            `;

            container.appendChild(article);
        });
    }

    const search = document.getElementById("search");
    if (search) {
        search.addEventListener("input", function () {
            const value = this.value.toLowerCase();
            const filtered = allSpells.filter(spell =>
                spell.name.toLowerCase().includes(value)
            );
            displaySpells(filtered);
        });
    }
}


// ------------------------------------------------------
// 6. Potions (PotterDB)
// ------------------------------------------------------
async function loadPotions() {
    try {
        const response = await fetch("https://api.potterdb.com/v1/potions");
        const json = await response.json();

        const potions = json.data;

        const excludedSources = [
            "Hogwarts Mystery",
            "Magic Awakened",
            "Wizards Unite",
            "Puzzles & Spells"
        ];

        const filteredPotions = potions.filter(potion => {
            const sources = potion.attributes.sources || [];
            return !sources.some(src => excludedSources.includes(src));
        });

        function displayPotions(list) {
            const container = document.querySelector(".potions");
            container.innerHTML = "";

            list.forEach(potion => {
                const info = potion.attributes;

                const card = document.createElement("article");

                card.innerHTML = `
                    <h3>${info.name}</h3>
                    <p><strong>Effet :</strong> ${info.effect || "Inconnu"}</p>
                    <p><strong>Difficulté :</strong> ${info.difficulty || "Inconnue"}</p>
                    ${info.image ? `<img src="${info.image}" alt="${info.name}">` : ""}
                `;

                container.appendChild(card);
            });
        }

        displayPotions(filteredPotions);

        const search = document.getElementById("search");
        if (search) {
            search.addEventListener("input", function () {
                const value = this.value.toLowerCase();
                const result = filteredPotions.filter(potion =>
                    potion.attributes.name.toLowerCase().includes(value)
                );
                displayPotions(result);
            });
        }

    } catch (error) {
        console.error("Erreur API PotterDB :", error);
    }
}


// ------------------------------------------------------
// 7. Page Loader
// ------------------------------------------------------
if (window.location.href.includes("character.html")) loadCharacters();
if (window.location.href.includes("wand.html")) loadWands();
if (window.location.href.includes("spell.html")) loadSpells();
if (window.location.href.includes("potions.html")) loadPotions();

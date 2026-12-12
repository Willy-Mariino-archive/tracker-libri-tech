const books = [
    {
        id: "ydkjs",
        t: "You Don't Know JS Yet: Get Started",
        a: "Kyle Simpson",
        c: "JavaScript",
        l: "Intermedio–avanzato",
        r: 1,
        n: "Non dà nulla per scontato e spiega i meccanismi del linguaggio in modo conciso: il passo naturale per andare oltre l'uso quotidiano."
    },
    {
        id: "eloq",
        t: "Eloquent JavaScript",
        a: "Marijn Haverbeke",
        c: "JavaScript",
        l: "Intermedio",
        r: 0,
        n: "Si legge anche gratis online. Ha molto da offrire anche a chi non è più principiante."
    },
    {
        id: "effjs",
        t: "Effective JavaScript",
        a: "David Herman",
        c: "JavaScript",
        l: "Intermedio–avanzato",
        r: 0,
        n: "Raccolta di pratiche per scrivere JavaScript più robusto e prevedibile."
    },
    {
        id: "ninja",
        t: "Secrets of the JavaScript Ninja",
        a: "John Resig, Bear Bibeault",
        c: "JavaScript",
        l: "Intermedio–avanzato",
        r: 0,
        n: "Tecniche complesse e codice efficiente e manutenibile, con esempi ed esercizi."
    },
    {
        id: "efft",
        t: "Effective TypeScript, 2ª ed.",
        a: "Dan Vanderkam",
        c: "TypeScript",
        l: "Intermedio",
        r: 1,
        n: "83 regole pratiche su come si usa davvero TypeScript (O'Reilly, 2024)."
    },
    {
        id: "tt",
        t: "Total TypeScript",
        a: "Matt Pocock, Taylor Bell",
        c: "TypeScript",
        l: "Intermedio",
        r: 0,
        n: "Uscito ad aprile 2026, con un approccio centrato sull'editor (No Starch Press)."
    },
    {
        id: "fluent",
        t: "Fluent React",
        a: "Tejas Kumar",
        c: "React",
        l: "Intermedio–avanzato",
        r: 1,
        n: "Spiega come funziona React dentro, non solo come si usa (marzo 2024)."
    },
    {
        id: "rkc",
        t: "React Key Concepts, 2ª ed.",
        a: "Maximilian Schwarzmüller",
        c: "React",
        l: "Principiante–intermedio",
        r: 0,
        n: "544 pagine su React 19: utile come ripasso solido dei fondamenti (Packt, 2025)."
    },
    {
        id: "rdp",
        t: "React Design Patterns and Best Practices, 5ª ed.",
        a: "Carlos Santana Roldán",
        c: "React",
        l: "Intermedio–avanzato",
        r: 0,
        n: "666 pagine su pattern con React 19 e Next.js (Packt, 2026)."
    },
    {
        id: "raap",
        t: "React Application Architecture for Production, 2ª ed.",
        a: "",
        c: "React",
        l: "Intermedio–avanzato",
        r: 1,
        n: "Come strutturare codebase di team, con TypeScript, React Router 7 e Vite (maggio 2026)."
    }
];

const STATUS_LABELS = ["Da leggere", "In lettura", "Letto"];
let statuses = {};
let activeFilter = "Tutti";

try {
    S = JSON.parse(localStorage.getItem("libriwd") || "{}");

}

catch (e) {
    S = {};
}

function save() {
    try {
        localStorage.setItem("libriwd", JSON.stringify(S));
    } catch (e) { }
}

function render() {
    // Costruisce la lista di categorie uniche
    const categories = ["Tutti"].concat(
        books.map(book => book.category).filter((cat, i, arr) => arr.indexOf(cat) === i)
    );

    // Filtri (chips)
    const chipsContainer = document.getElementById("chips");
    chipsContainer.innerHTML = "";
    categories.forEach(category => {
        const chipButton = document.createElement("button");
        chipButton.textContent = category;
        chipButton.setAttribute("aria-pressed", category === activeFilter);
        chipButton.onclick = () => { activeFilter = category; render(); };
        chipsContainer.appendChild(chipButton);
    });

    // Lista libri
    const listContainer = document.getElementById("list");
    listContainer.innerHTML = "";
    books
        .filter(book => activeFilter === "Tutti" || book.category === activeFilter)
        .forEach(book => {
            const status = statuses[book.id] || 0;
            const bookCard = document.createElement("article");
            bookCard.className = "book" + (book.recommended ? " rec" : "") + (status === 2 ? " done" : "");

            const authorHtml = book.author ? `<div class="by">${book.author}</div>` : "";
            bookCard.innerHTML = `
        <div>
          <h2>${book.title}</h2>
          ${authorHtml}
        </div>
        <button class="st" data-s="${status}">${STATUS_LABELS[status]}</button>
        <p class="note">${book.note}</p>
        <div class="tags"><b>${book.category}</b> · ${book.level}</div>
      `;

            bookCard.querySelector("button").onclick = () => {
                statuses[book.id] = ((statuses[book.id] || 0) + 1) % 3;
                save();
                render();
            };

            listContainer.appendChild(bookCard);
        });

    // Barra di avanzamento
    const doneCount = books.filter(book => statuses[book.id] === 2).length;
    document.getElementById("fill").style.width = (doneCount / books.length * 100) + "%";
    document.getElementById("count").textContent = doneCount + " su " + books.length + " letti";
}

render();   
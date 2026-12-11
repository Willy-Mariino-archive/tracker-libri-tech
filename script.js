const B = [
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

const LAB = ["Da leggere", "In lettura", "Letto"];
let S = {};
let F = "Tutti";

try {
    S = JSON.parse(localStorage.getItem("libriwd") || "{}");
} catch (e) {
    S = {};
}

function save() {
    try {
        localStorage.setItem("libriwd", JSON.stringify(S));
    } catch (e) { }
}

function render() {
    const cats = ["Tutti"].concat(
        B.map(b => b.c).filter((c, i, a) => a.indexOf(c) === i)
    );

    // Filtri (chips)
    const ch = document.getElementById("chips");
    ch.innerHTML = "";
    cats.forEach(c => {
        const x = document.createElement("button");
        x.textContent = c;
        x.setAttribute("aria-pressed", c === F);
        x.onclick = () => { F = c; render(); };
        ch.appendChild(x);
    });

    // Lista libri
    const L = document.getElementById("list");
    L.innerHTML = "";
    B
        .filter(b => F === "Tutti" || b.c === F)
        .forEach(b => {
            const s = S[b.id] || 0;
            const d = document.createElement("article");
            d.className = "book" + (b.r ? " rec" : "") + (s === 2 ? " done" : "");

            const by = b.a ? `<div class="by">${b.a}</div>` : "";
            d.innerHTML = `
        <div>
          <h2>${b.t}</h2>
          ${by}
        </div>
        <button class="st" data-s="${s}">${LAB[s]}</button>
        <p class="note">${b.n}</p>
        <div class="tags"><b>${b.c}</b> · ${b.l}</div>
      `;

            d.querySelector("button").onclick = () => {
                S[b.id] = ((S[b.id] || 0) + 1) % 3;
                save();
                render();
            };

            L.appendChild(d);
        });

    // Barra di avanzamento
    const done = B.filter(b => S[b.id] === 2).length;
    document.getElementById("fill").style.width = (done / B.length * 100) + "%";
    document.getElementById("count").textContent = done + " su " + B.length + " letti";
}

render();   
const quotes = [

{
    quote: "Najlepszy moment, aby zacząć, był wczoraj. Drugi najlepszy jest dziś.",
    author: "Anonim"
},

{
    quote: "Nie bój się porażki. Bój się braku prób.",
    author: "Michael Jordan"
},

{
    quote: "Sukces jest sumą małych wysiłków powtarzanych każdego dnia.",
    author: "Robert Collier"
},

{
    quote: "Nigdy się nie poddawaj.",
    author: "Winston Churchill"
},

{
    quote: "Marzenia nie działają, jeśli Ty nie działasz.",
    author: "John C. Maxwell"
},

{
    quote: "Każdy ekspert był kiedyś początkującym.",
    author: "Helen Hayes"
},

{
    quote: "Nie czekaj na idealny moment. Weź ten moment i uczyń go idealnym.",
    author: "Anonim"
},

{
    quote: "Największym ryzykiem jest nie podejmować żadnego ryzyka.",
    author: "Mark Zuckerberg"
}

];

const quote = document.getElementById("quote");
const author = document.getElementById("author");
const button = document.getElementById("btn");

button.addEventListener("click", randomQuote);

function randomQuote(){

    const random = Math.floor(Math.random() * quotes.length);

    quote.textContent = quotes[random].quote;
    author.textContent = quotes[random].author;

}

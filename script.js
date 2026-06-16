
let risultato = document.getElementById("RISU");
let pulsante = document.getElementById("pulsi");
let doma = document.getElementById("domanda");
let rispo = document.getElementById("risposta");


pulsante.addEventListener("click", function() {
    fetch("https://official-joke-api.appspot.com/random_joke")
    .then(function(risposta) { return risposta.json(); })
    .then(function(dati) { console.log(dati);
        doma.textContent = dati.setup;
rispo.textContent = dati.punchline;

    });

});
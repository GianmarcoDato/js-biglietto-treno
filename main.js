/*
*chiedere all'utente il numero di chilometri che vuole percorrere e l'età del passeggero.
*/

// input: recupero i dati dall'utente
 const age = parseInt (prompt("Inserisci la tua età"))
 const distance = parseInt (prompt("Inserisci la distanza che vuoi percorrere in km"))
 const pricekm = 0.21;
 console.log ("Età: ", age)
 console.log ("Distanza: ", distance)


// Elaborazione

const costoBiglietto = distance * pricekm 
console.log ("Costo del biglietto:", costoBiglietto)

let costoBigliettoFinale = costoBiglietto;

if (age < 18 ){

console.log ("prezzo scontato del 20%");
costoBigliettoFinale = costoBiglietto * 0.80;
} else if (age > 65) {

    console.log ("prezzo scontato del 40%");
    costoBigliettoFinale = costoBiglietto * 0.60;
}


alert (`Il costo del biglietto è di ${costoBigliettoFinale.toFixed(2)}€`)





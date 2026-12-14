const var1 = document.querySelector("#place")
const btn = document.querySelector("#btn");
const var2 = document.querySelector("#change");
var2.textContent = "Commence à écrire."
const barreProgresse = document.querySelector("#avancement")
var1.addEventListener('input', () => {
    const valeur = var1.value.trim()
    let score = 0;
    if (valeur.length > 12) {
        score += 25;
    }
    if (/[0-9]/.test(valeur)) {
        score += 25;
    }
    if (/[A-Z]/.test(valeur)) {
        score += 25;
    } 
    if (/[&"#~'<|`_\^@=+¨$¤*µ%!:/;.,?()-]/.test(valeur)) {
        score += 25;
    }
    barreProgresse.value = score
    if (score === 0 ){
        var2.textContent = "Commence à écrire."
    }
    if (score === 25){
        var2.textContent= "Faible : cassé en moins d'une seconde."
    }
    if (score === 50){
        var2.textContent = "Moyen : cassé en moins d'une seconde."
    }
    if (score === 75){
        var2.textContent= "Bon : cassé en moins d'une seconde."
    }
    if (score === 100){
        var2.textContent = "Excellent : cassé en plus de 100 ans."
    }
});

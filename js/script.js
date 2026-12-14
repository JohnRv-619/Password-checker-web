const var1 = document.querySelector("#place")
const btn = document.querySelector("#btn");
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
});

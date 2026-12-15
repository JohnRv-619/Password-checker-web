const chaine_content = document.querySelector("#test-password")
const btn = document.querySelector("#btn");

const change_content = document.querySelector("#password-level");
change_content.textContent = "Commence à écrire."

const barre_progresse = document.querySelector("#avancement")

btn.addEventListener('click', () => {
    if (btn.textContent.trim() === "Masquer"){
        btn.textContent = "Afficher"
        chaine_content.type = "password";
    }
    else {
        btn.textContent = "Masquer"
        chaine_content.type = "text";
    }

});

chaine_content.addEventListener('input', () => {
    
    const valeur = chaine_content.value.trim()

    let score = 0;
    if (valeur.length > 12) {
        score += 25;
        document.querySelector('#crit-longueur').classList.toggle("valide", valeur.length > 12)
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
    barre_progresse.value = score
    if (score === 0 ){
        change_content.textContent = "Commence à écrire."
    }
    if (score === 25){
        change_content.textContent= "Faible : cassé en moins d'une seconde."
    }
    if (score === 50){
        change_content.textContent = "Moyen : cassé en moins d'une seconde."
    }
    if (score === 75){
        change_content.textContent= "Bon : cassé en moins d'une seconde."
    }
    if (score === 100){
        change_content.textContent = "Excellent : cassé en plus de 100 ans."
    }
});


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
    let score = 0;
    let valeur = chaine_content.value.trim();

    const longueurOK = valeur.length >= 12;
    const chiffreOk = /[0-9]/.test(valeur)
    const casseOk = /[a-z]/.test(valeur) && /[A-Z]/.test(valeur);
    const symboleOk = /[^A-Za-z0-9]/.test(valeur);

    if (longueurOK) score += 25;
    if (chiffreOk) score += 25;
    if (casseOk) score += 25;
    if (symboleOk) score +=25 ;


    document.querySelector("#crit-longueur").classList.toggle('valide', longueurOK);
    document.querySelector("#crit-chiffre").classList.toggle('valide', chiffreOk);
    document.querySelector("#crit-casse").classList.toggle('valide', casseOk);
    document.querySelector("#crit-symbole").classList.toggle('valide', symboleOk);
    barre_progresse.value = score

    const messages = {
        0: "Commence à écrire.",
        25: "Faible : C'est très facile à pirater en quelque seconde.",
        50: "Moyen: C'est encore piratable en quelque minute.",
        75: "Bien : Robuste mais pas encore très sûr.",
        100: "Très bien : C'est très robuste."
    }
    change_content.textContent = messages[score];

})
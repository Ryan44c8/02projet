let monbutton = document.getElementById("monbutton")
monbutton.addEventListener("click", () => {
    let p = `<p>Vous avez clique sur le button</p>`;
    let msg = document.getElementById("msg")
    msg.innerHTML = p
});

document.addEventListener("keydown", (event) => {
    console.log(event.key)
});

let titre = document.getElementById("titre")
console.log(titre.value)

let salutation = "Salutation de bonjour";
let salutationElement = document.createElement('h2');
salutationElement.textContent = salutation;
let parentsalutationElement = document.getElementById("montest");
parentsalutationElement.appendChild(salutationElement);
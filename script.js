const input = document.getElementById("tache");
const bouton = document.getElementById("ajouter");
const liste = document.getElementById("liste");

bouton.addEventListener("click", function () {
  if (input.value === "") return;

  const li = document.createElement("li");
  li.textContent = input.value;

  li.addEventListener("click", function () {
    li.classList.toggle("termine");
  });

  const supprimer = document.createElement("button");
  supprimer.textContent = "X";
  supprimer.addEventListener("click", function () {
    li.remove();
  });

  li.appendChild(supprimer);
  liste.appendChild(li);
  input.value = "";
});
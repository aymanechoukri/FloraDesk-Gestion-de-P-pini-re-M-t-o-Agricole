import { recherchAndFilterAndTriee } from "./plants.js";
import { closeModal, openModal, renderPlants } from "./ui.js";
import { fetchData } from "./plants.js";

const plants = await fetchData();

const searchPlant = document.querySelector("#search-plan");
const categorier = document.querySelector("#categorier");
const trier = document.querySelector("#trier");

const modale = document.querySelector("#modale");
const close = document.querySelectorAll(".close-modal");
const opne = document.querySelector("#opne-modal");

function getValue() {
  let valueSearchPlant = "";
  let valueCategory = "";
  let valueTrier = "";

  function updateValue() {
    return recherchAndFilterAndTriee(
      plants,
      valueSearchPlant,
      valueCategory,
      valueTrier,
    );
  }

  searchPlant.addEventListener("input", (e) => {
    valueSearchPlant = e.target.value;
    const result = updateValue();
    renderPlants(result);
  });

  categorier.addEventListener("change", (e) => {
    valueCategory = e.target.value;
    const result = updateValue();
    renderPlants(result)
  });

  trier.addEventListener("change", (e) => {
    valueTrier = e.target.value;
    const result = updateValue();
    renderPlants(result);
  });
}

function controleModal() {
    opne.addEventListener("click", () => {
        openModal(modale);
    });

    close.forEach(btn => {
        btn.addEventListener("click", () => {
            closeModal(modale)
        })
    })
}

getValue();
renderPlants(plants);
controleModal()

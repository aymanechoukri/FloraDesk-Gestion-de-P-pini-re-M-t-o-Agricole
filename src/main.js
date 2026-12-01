import { AddPlants, deletedPlant, recherchAndFilterAndTriee } from "./plants.js";
import { closeModal, openModal, renderPlants } from "./ui.js";
import { fetchData } from "./plants.js";
import { saveLocalStorage } from "./storage.js";

const plants = await fetchData();

const searchPlant = document.querySelector("#search-plan");
const categorier = document.querySelector("#categorier");
const trier = document.querySelector("#trier");

const modale = document.querySelector("#modale");
const close = document.querySelectorAll(".close-modal");
const opne = document.querySelector("#opne-modal");

const name = document.querySelector("#plant-name");
const scientificName = document.querySelector("#scientific-name");
const plantCategory = document.querySelector("#plant-category");
const plantExposure = document.querySelector("#plant-exposure");
const plantQuantity = document.querySelector("#plant-quantity");
const plantPrice = document.querySelector("#plant-price");
const plantForm = document.querySelector("#plant-form");

const container = document.querySelector("#plantes");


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


function pushPlantInArray() {

    plantForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const newPlant = AddPlants(name, scientificName, plantPrice, plantCategory, plantExposure, plantQuantity);
    console.log(newPlant);
    plants.push(newPlant);
    saveLocalStorage(plants);
    renderPlants(plants);
    modale.classList.add("hidden");
    document.body.style.overflow = "auto";
    plantForm.reset();
})
}

function onClickDeleted() {
    container.addEventListener("click", (e) => {
        const btnDelete = e.target.closest("[data-deleted]");
        if(!btnDelete) return;

        const id = Number(btnDelete.dataset.deleted);
        deletedPlant(plants, id);
        saveLocalStorage(plants);
        renderPlants(plants)
    })
}


getValue();
renderPlants(plants);
controleModal()
pushPlantInArray()
onClickDeleted()

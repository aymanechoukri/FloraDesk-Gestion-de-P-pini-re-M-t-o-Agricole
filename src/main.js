import {
  AddPlants,
  deletedPlant,
  getPaginatedPlants,
  recherchAndFilterAndTriee,
  References,
  Stock,
  TotalePrice,
} from "./plants.js";
import { closeModal, openModal, renderPagination, renderPlants, renderWeather } from "./ui.js";
import { fetchData } from "./plants.js";
import { saveLocalStorage } from "./storage.js";
import { validationForm, validationVille } from "./validation.js";
import { featchWeather, fetchGeocoding } from "./weather.js";

const plants = await fetchData();




let idPlant = null;
let findPlan = null;

let currentPage = 1;
const itemsPerPage = 4;
let filteredPlants = [];

let valueSearchPlant = "";
let valueCategory = "";
let valueTrier = "";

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
const plantImg = document.querySelector("#plant-img");

const container = document.querySelector("#plantes");

const modale2 = document.querySelector("#modale2");
const plantNameUpdate = document.querySelector("#plant-name-update");
const scientificNameUpdate = document.querySelector("#scientific-name-update");
const plantCategoryUpdate = document.querySelector("#plant-category-update");
const plantExposureUpdate = document.querySelector("#plant-exposure-update");
const plantQuantityUpdate = document.querySelector("#plant-quantity-update");
const plantPriceUpdate = document.querySelector("#plant-price-update");
const plantFormUpdate = document.querySelector("#plant-form-update");
const plantImgUpdate = document.querySelector("#plant-img-update");

const errorPrice = document.querySelector("#error-price");
const erorrQuantity = document.querySelector("#erorr-quantity");
const erorrExposure = document.querySelector("#erorr-exposure");
const erorrCategory = document.querySelector("#erorr-category");
const erorrName2 = document.querySelector("#erorr-name2");
const erorrName = document.querySelector("#erorr-name");
const errorImg = document.querySelector("#error-img");

const errorPriceUpdate = document.querySelector("#erorr-update-price");
const erorrQuantityUpdate = document.querySelector("#erorr-update-quantity");
const erorrExposureUpdate = document.querySelector("#erorr-update-exposure");
const erorrCategoryUpdate = document.querySelector("#erorr-update-category");
const erorrName2Update = document.querySelector("#erorr-update-scientific");
const erorrNameUpdate = document.querySelector("#erorr-name-update");
const errorImgUpdate = document.querySelector("#error-img-update");

const errors = [];

const references = document.querySelector("#references");
const stock = document.querySelector("#stock");
const totalPrice = document.querySelector("#totale-price");

const city = document.querySelector("#city");
const submit = document.querySelector("#submit");
const temperature = document.querySelector("#temperature");
const apparentTemperature = document.querySelector("#apparentTemperature");
const relativeHumidity = document.querySelector("#relativeHumidity");
const speed = document.querySelector("#speed");
const weatherCode = document.querySelector("#weather-code");
const search = document.querySelector("#search");
const message = document.querySelector("#message-error");

const etat = document.querySelector("#etat");
const conseil = document.querySelector("#conseil");

const confirme = document.querySelector("#confirme");
const deleted = document.querySelector("#deleted");
const loading = document.querySelector("#container");


function getValue() {
  function updateValue() {
    filteredPlants = recherchAndFilterAndTriee(
      plants,
      valueSearchPlant,
      valueCategory,
      valueTrier,
    );
    currentPage = 1;
    displayPlants();
  }

  searchPlant.addEventListener("input", (e) => {
    valueSearchPlant = e.target.value;
    updateValue();
  });

  categorier.addEventListener("change", (e) => {
    valueCategory = e.target.value;
    updateValue();
  });

  trier.addEventListener("change", (e) => {
    valueTrier = e.target.value;
    updateValue();
  });
}

function controleModal() {
  opne.addEventListener("click", () => {
    openModal(modale);
  });

  close.forEach((btn) => {
    btn.addEventListener("click", () => {
      closeModal(modale);
      closeModal(modale2);
      closeModal(confirme);
    });
  });


  container.addEventListener("click", (e) => {
    const btnUpdate = e.target.closest("[data-update]");
    if (!btnUpdate) return;
    openModal(modale2);

    idPlant = Number(btnUpdate.dataset.update);
    findPlan = plants.find((plant) => plant.id === idPlant);

    plantNameUpdate.value = findPlan.name;
    scientificNameUpdate.value = findPlan.scientificName;
    plantPriceUpdate.value = findPlan.price;
    plantCategoryUpdate.value = findPlan.category;
    plantExposureUpdate.value = findPlan.exposure;
    plantQuantityUpdate.value = findPlan.quantity;
    plantImgUpdate.value = findPlan.image

  });

  container.addEventListener("click", (e) => {
    const btnDelete = e.target.closest("[data-deleted]");
    if (!btnDelete) return;
    openModal(confirme);

    idPlant = Number(btnDelete.dataset.deleted);
    findPlan = plants.find((plant) => plant.id === idPlant);

  });
}

function pushPlantInArray() {
  name.addEventListener("input", () => {
    erorrName.textContent = "";
  });

  scientificName.addEventListener("input", () => {
    erorrName2.textContent = "";
  });

  plantCategory.addEventListener("change", () => {
    erorrCategory.textContent = "";
  });

  plantExposure.addEventListener("change", () => {
    erorrExposure.textContent = "";
  });

  plantPrice.addEventListener("input", () => {
    errorPrice.textContent = "";
  });

  plantQuantity.addEventListener("input", () => {
    erorrQuantity.textContent = "";
  });

    plantImg.addEventListener("input", () => {
    errorImg.textContent = "";
  });

  plantForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const isValid = validationForm(
      name,
      scientificName,
      plantPrice,
      plantCategory,
      plantExposure,
      plantQuantity,
      plantImg,
      errors,
    );
    erorrName.textContent = errors[0] || "";
    erorrName2.textContent = errors[1] || "";
    errorPrice.textContent = errors[2] || "";
    erorrQuantity.textContent = errors[3] || "";
    erorrCategory.textContent = errors[4] || "";
    erorrExposure.textContent = errors[5] || "";
    errorImg.textContent = errors[6] || "";
    if (!isValid) {
      return;
    }

    const newPlant = AddPlants(
      name,
      scientificName,
      plantPrice,
      plantCategory,
      plantExposure,
      plantQuantity,
      plantImg
    );
    plants.push(newPlant);
    saveLocalStorage(plants);
    updateFilteredPlants(true);
    displayPlants();
    modale.classList.add("hidden");
    document.body.style.overflow = "auto";
    plantForm.reset();
    statistique();
  });
}

function onClickDeleted() {
  deleted.addEventListener("click", () => {

    deletedPlant(plants, idPlant);
    saveLocalStorage(plants);
    updateFilteredPlants(false);

    const totalPages = Math.ceil(filteredPlants.length / itemsPerPage);
    currentPage = Math.min(currentPage, Math.max(1, totalPages));
    displayPlants();
    statistique();
    closeModal(confirme);
  });
}

function onclickUpdate() {
  plantNameUpdate.addEventListener("input", () => {
    erorrNameUpdate.textContent = "";
  });

  scientificNameUpdate.addEventListener("input", () => {
    erorrName2Update.textContent = "";
  });

  plantCategoryUpdate.addEventListener("change", () => {
    erorrCategoryUpdate.textContent = "";
  });

  plantExposureUpdate.addEventListener("change", () => {
    erorrExposureUpdate.textContent = "";
  });

  plantPriceUpdate.addEventListener("input", () => {
    errorPriceUpdate.textContent = "";
  });
  plantQuantityUpdate.addEventListener("input", () => {
    erorrQuantityUpdate.textContent = "";
  });

    plantImgUpdate.addEventListener("input", () => {
    errorImgUpdate.textContent = "";
  });

  plantFormUpdate.addEventListener("submit", (e) => {
    e.preventDefault();

    const isValid = validationForm(
      plantNameUpdate,
      scientificNameUpdate,
      plantPriceUpdate,
      plantCategoryUpdate,
      plantExposureUpdate,
      plantQuantityUpdate,
      plantImgUpdate,
      errors,
    );
    erorrNameUpdate.textContent = errors[0] || "";
    erorrName2Update.textContent = errors[1] || "";
    errorPriceUpdate.textContent = errors[2] || "";
    erorrQuantityUpdate.textContent = errors[3] || "";
    erorrCategoryUpdate.textContent = errors[4] || "";
    erorrExposureUpdate.textContent = errors[5] || "";
    errorImgUpdate.textContent = errors[6] || "";
    if (!isValid) return;
    console.log(isValid);

    findPlan.name = plantNameUpdate.value.trim();
    findPlan.scientificName = scientificNameUpdate.value.trim();
    findPlan.price = Number(plantPriceUpdate.value);
    findPlan.category = plantCategoryUpdate.value;
    findPlan.exposure = plantExposureUpdate.value;
    findPlan.quantity = Number(plantQuantityUpdate.value);

    saveLocalStorage(plants);
    updateFilteredPlants(true);
    displayPlants();
    statistique();

    modale2.classList.add("hidden");
    document.body.style.overflow = "auto";
    plantFormUpdate.reset();
  });
}


function updateFilteredPlants(resetPage = true) {
  filteredPlants = recherchAndFilterAndTriee(
    plants,
    valueSearchPlant,
    valueCategory,
    valueTrier,
  );

  if (resetPage) currentPage = 1;
}

function displayPlants() {
  const plantsToDisplay = getPaginatedPlants(
    filteredPlants,
    currentPage,
    itemsPerPage,
  );

  renderPlants(plantsToDisplay);
  renderPagination(filteredPlants.length, currentPage, itemsPerPage);
}

function handlePagination() {
  const pagination = document.querySelector("#pagination");

  pagination.addEventListener("click", (e) => {
    const button = e.target.closest("button[data-page]");
    if (!button || button.disabled) return;

    currentPage = Number(button.dataset.page);
    displayPlants();
  });
}

function statistique() {
  references.textContent = References(plants);
  stock.textContent = Stock(plants);
  totalPrice.textContent = TotalePrice(plants) + " DH";
}


function onclickRenderWeather() {
  submit.addEventListener("click", async () => {
    const isValid = validationVille(search.value, message)
    if(!isValid) return;
  loading.classList.add("animate-pulse");
    try {
      const pointe = await fetchGeocoding(search.value);

      if (pointe?.error) {
        if (pointe.status === 429) {
          message.textContent = "Trop de requêtes. Veuillez patienter.";
          loading.classList.remove("animate-pulse");
        } else if (pointe.status >= 500) {
          message.textContent = "Erreur serveur. Veuillez réessayer plus tard.";
          loading.classList.remove("animate-pulse");
        } else if (pointe.status === null) {
          message.textContent = "Impossible de contacter le serveur.";
          loading.classList.remove("animate-pulse");
        } else {
          message.textContent = "Une erreur est survenue.";
          loading.classList.remove("animate-pulse");
        }

        return;
      }

      if (pointe === null) {
        message.textContent =
          "Ville introuvable. Veuillez vérifier le nom de la ville.";
          loading.classList.remove("animate-pulse");
        return;
      }

      const weather = await featchWeather(pointe.latitude, pointe.longitude);
      if (weather?.error) {
        if (weather.status >= 500) {
          message.textContent =
            "Erreur serveur météo. Veuillez réessayer plus tard.";
            loading.classList.remove("animate-pulse");
        } else if (weather.status === 429) {
          message.textContent = "Trop de requêtes météo. Veuillez patienter.";
          loading.classList.remove("animate-pulse");
        } else if (weather.status === null) {
          message.textContent = "Impossible de contacter le serveur météo.";
          loading.classList.remove("animate-pulse");
        } else {
          message.textContent =
            "Une erreur est survenue lors du chargement de la météo.";
            loading.classList.remove("animate-pulse");
        }

        return;
      }

      if (weather === null) {
        message.textContent =
          "Impossible de récupérer les données météo. Veuillez réessayer.";
          loading.classList.remove("animate-pulse");
        return;
      }

      renderWeather(
        pointe,
        weather,
        city,
        temperature,
        apparentTemperature,
        relativeHumidity,
        speed,
        weatherCode,
        etat,
        conseil
      );
      loading.classList.remove("animate-pulse");
      message.textContent = "";
    } catch (err) {
      console.error(err);
      message.textContent = "Une erreur est survenue. Veuillez réessayer.";
      loading.classList.remove("animate-pulse");
    }
  });
}

function onClickEnter() {
    search.addEventListener("keydown", (e) => {
        if(e.key === "Enter") {
            submit.click();
        }
    })
}

getValue();
controleModal();
pushPlantInArray();
onClickDeleted();
onclickUpdate();
statistique();
onclickRenderWeather();
onClickEnter();

updateFilteredPlants();
displayPlants();
handlePagination();

export function renderPlants(plants) {
  const parent = document.querySelector("#plantes");
  parent.innerHTML = "";

  if (plants.length === 0) {
    parent.innerHTML = `
        <div class="col-span-full flex flex-col items-center justify-center py-16 px-6 text-center">
            <div class="w-20 h-20 flex items-center justify-center rounded-full bg-green-50 mb-5">
                <i class="fa-solid fa-leaf text-4xl text-green-600"></i>
            </div>

            <h3 class="text-xl font-bold text-gray-800 mb-2">
                Aucune plante trouvée
            </h3>

            <p class="text-gray-500 text-sm max-w-md">
                Aucune plante ne correspond à ce nom.
                Essayez avec un autre nom ou vérifiez votre recherche.
            </p>
        </div>
    `;
    return;
  }
  plants.forEach((plant) => {
    const card = document.createElement("article");
    card.className =
      "group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl";

    const imageContainer = document.createElement("div");
    imageContainer.className = "relative h-52 overflow-hidden bg-green-50";

    const image = document.createElement("img");
    image.src = plant.image;
    image.alt = plant.name;
    image.className =
      "h-full w-full object-cover transition-transform duration-500 group-hover:scale-110";

    imageContainer.appendChild(image);

    const category = document.createElement("span");
    category.textContent = plant.category;
    category.className =
      "absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-[#40961b] shadow-sm";

    imageContainer.appendChild(category);

    const stock = document.createElement("span");
    stock.textContent = plant.quantity <= 5 ? "Stock critique" : "En stock";
    stock.className =
      plant.quantity <= 5
        ? "absolute right-4 top-4 rounded-full bg-red-100 px-3 py-1.5 text-xs font-bold text-red-600"
        : "absolute right-4 top-4 rounded-full bg-green-100 px-3 py-1.5 text-xs font-bold text-green-700";

    imageContainer.appendChild(stock);
    card.appendChild(imageContainer);

    const info = document.createElement("div");
    info.className = "p-5";

    const name = document.createElement("h3");
    name.textContent = plant.name;
    name.className = "text-lg font-extrabold text-gray-800";

    const scientificName = document.createElement("p");
    scientificName.textContent = plant.scientificName;
    scientificName.className = "mt-1 text-sm italic text-gray-400";

    info.append(name, scientificName);

    const exposure = document.createElement("div");
    exposure.className = "mt-4 flex items-center gap-2 text-sm text-gray-500";

    const sunIcon = document.createElement("i");
    sunIcon.className = "fa-solid fa-sun text-amber-500";

    const exposureLabel = document.createElement("span");
    exposureLabel.textContent = "Exposition :";

    const exposureValue = document.createElement("span");
    exposureValue.textContent = plant.exposure;
    exposureValue.className = "font-semibold text-gray-700";

    exposure.append(sunIcon, exposureLabel, exposureValue);
    info.appendChild(exposure);

    const details = document.createElement("div");
    details.className =
      "mt-4 flex items-center justify-between border-t border-gray-100 pt-4";

    const quantityBox = document.createElement("div");

    const quantityLabel = document.createElement("p");
    quantityLabel.textContent = "Quantité disponible";
    quantityLabel.className = "text-xs text-gray-400";

    const quantityValue = document.createElement("p");
    quantityValue.textContent = `${plant.quantity} unités`;
    quantityValue.className = "mt-1 text-lg font-bold text-gray-800";

    quantityBox.append(quantityLabel, quantityValue);

    const priceBox = document.createElement("div");
    priceBox.className = "text-right";

    const priceLabel = document.createElement("p");
    priceLabel.textContent = "Prix unitaire";
    priceLabel.className = "text-xs text-gray-400";

    const priceValue = document.createElement("p");
    priceValue.textContent = `${plant.price} DH`;
    priceValue.className = "mt-1 text-lg font-extrabold text-[#40961b]";

    priceBox.append(priceLabel, priceValue);
    details.append(quantityBox, priceBox);

    info.appendChild(details);

    const actions = document.createElement("div");
    actions.className = "mt-5 flex gap-2";

    const detailsButton = document.createElement("button");
    detailsButton.type = "button";
    detailsButton.className =
      "flex cursor-pointer flex-1 items-center justify-center gap-2 rounded-xl border border-gray-200 py-2.5 text-sm font-semibold text-gray-600 transition hover:border-[#40961b] hover:bg-green-50 hover:text-[#40961b]";

    const eyeIcon = document.createElement("i");
    eyeIcon.className = "fa-solid fa-eye";
    detailsButton.append(eyeIcon, document.createTextNode("Détails"));

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.dataset.update = plant.id;
    editButton.className =
      "flex h-10 w-11 cursor-pointer items-center justify-center rounded-xl bg-green-50 text-[#40961b] transition hover:bg-[#40961b] hover:text-white";

    const editIcon = document.createElement("i");
    editIcon.className = "fa-solid fa-pen";
    editButton.appendChild(editIcon);

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.dataset.deleted = plant.id;
    deleteButton.className =
      "flex h-10 w-11 cursor-pointer items-center justify-center rounded-xl bg-red-50 text-red-500 transition hover:bg-red-500 hover:text-white";

    const deleteIcon = document.createElement("i");
    deleteIcon.className = "fa-solid fa-trash";
    deleteButton.appendChild(deleteIcon);

    actions.append(detailsButton, editButton, deleteButton);
    info.appendChild(actions);

    card.appendChild(info);
    parent.appendChild(card);
  });
}

export function openModal(modal) {
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

export function closeModal(modal) {
  modal.classList.add("hidden");
  document.body.style.overflow = "auto";
}

export function renderWeather(
  pointer,
  weather,
  vill,
  temperature,
  apparentTemperature,
  relativeHumidity,
  windSpeed,
  weatherCode,
  etat,
  conseil,
) {
  vill.textContent = pointer.name;
  temperature.textContent =
    weather.current.temperature_2m + weather.current_units.temperature_2m;
  apparentTemperature.textContent =
    weather.current.apparent_temperature +
    weather.current_units.apparent_temperature;
  relativeHumidity.textContent =
    weather.current.relative_humidity_2m +
    weather.current_units.relative_humidity_2m;
  windSpeed.textContent =
    weather.current.wind_speed_10m + weather.current_units.wind_speed_10m;
  const valueWeather = weather.current.weather_code;

  if (valueWeather === 0) {
    weatherCode.src = "./public/images/Glossy Sunny Weather Icon.png";
  } else if (valueWeather >= 1 && valueWeather <= 2) {
    weatherCode.src = "./public/images/Sun Behind Fluffy Clouds.png";
  } else if (valueWeather === 3) {
    weatherCode.src = "./public/images/Glossy Gray-Blue Cloud Icon.png";
  } else if (valueWeather >= 45 && valueWeather <= 50) {
    weatherCode.src = "./public/images/Soft Mist Cloud Icon.png";
  } else if (valueWeather >= 51 && valueWeather <= 70) {
    weatherCode.src = "./public/images/Glossy Storm Cloud with Rain.png";
  } else if (valueWeather >= 71 && valueWeather <= 90) {
    weatherCode.src = "./public/images/Glossy Storm Cloud with Rain.png";
  } else if (valueWeather >= 95 && valueWeather <= 99) {
    weatherCode.src = "./public/images/Neon Thunderstorm Cloud.png";
  } else {
    weatherCode.src = "./public/images/Unknown Weather Cloud.png";
  }


  if (valueWeather === 0) {
    etat.textContent = "Ciel dégagé";
    conseil.textContent =
      "Profitez du beau temps pour vérifier l'état des plantes et surveiller l'humidité du sol.";
  } else if (valueWeather >= 1 && valueWeather <= 2) {
    etat.textContent = "Partiellement nuageux";
    conseil.textContent =
      "Surveillez l'humidité du sol et adaptez l'arrosage aux besoins de chaque plante.";
  } else if (valueWeather === 3) {
    etat.textContent = "Couvert";
    conseil.textContent =
      "Vérifiez l'état des feuilles et assurez-vous que les plantes reçoivent suffisamment de lumière.";
  } else if (valueWeather >= 45 && valueWeather <= 48) {
    etat.textContent = "Brouillard";
    conseil.textContent =
      "Surveillez l'apparition de moisissures et favorisez une bonne circulation de l'air.";
  } else if (valueWeather >= 51 && valueWeather <= 57) {
    etat.textContent = "Bruine";
    conseil.textContent =
      "Réduisez l'arrosage si le sol est déjà humide et surveillez l'état des feuilles.";
  } else if (valueWeather >= 61 && valueWeather <= 67) {
    etat.textContent = "Pluie";
    conseil.textContent =
      "Vérifiez le drainage et évitez l'arrosage supplémentaire si le sol est suffisamment humide.";
  } else if (valueWeather >= 71 && valueWeather <= 77) {
    etat.textContent = "Neige";
    conseil.textContent =
      "Protégez les plantes sensibles au froid et surveillez leur état.";
  } else if (valueWeather >= 80 && valueWeather <= 82) {
    etat.textContent = "Averses";
    conseil.textContent =
      "Vérifiez que l'eau ne stagne pas autour des racines.";
  } else if (valueWeather >= 85 && valueWeather <= 86) {
    etat.textContent = "Averses de neige";
    conseil.textContent =
      "Protégez les plantes fragiles contre le froid et les précipitations.";
  } else if (valueWeather >= 95 && valueWeather <= 99) {
    etat.textContent = "Orage";
    conseil.textContent =
      "Sécurisez les équipements extérieurs et vérifiez les plantes après l'orage.";
  } else {
    etat.textContent = "Conditions inconnues";
    conseil.textContent = "Surveillez régulièrement l'état de vos plantes.";
  }
}


export function renderPagination(totalItems, currentPage, itemsPerPage) {
  const pagination = document.querySelector("#pagination");
  if (!pagination) return;

  pagination.innerHTML = "";

  const totalPages = Math.ceil(totalItems / itemsPerPage);
  if (totalPages <= 1) return;

  const baseStyle =
    "inline-flex min-w-10 h-10 items-center justify-center rounded-xl border px-3 text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-green-100";
  const normalStyle =
    "border-gray-200 bg-white text-gray-600 hover:border-[#40961b] hover:bg-green-50 hover:text-[#40961b]";
  const activeStyle =
    "border-[#40961b] bg-[#40961b] text-white shadow-md shadow-green-900/15";
  const disabledStyle =
    "cursor-not-allowed border-gray-100 bg-gray-50 text-gray-300";

  const createButton = (label, page, { active = false, disabled = false, ariaLabel = label } = {}) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.dataset.page = page;
    button.setAttribute("aria-label", ariaLabel);
    if (active) button.setAttribute("aria-current", "page");
    button.disabled = disabled;
    button.className = `${baseStyle} ${disabled ? disabledStyle : active ? activeStyle : normalStyle}`;
    return button;
  };

  pagination.appendChild(
    createButton("←", currentPage - 1, {
      disabled: currentPage === 1,
      ariaLabel: "Page précédente",
    }),
  );

  for (let page = 1; page <= totalPages; page++) {
    pagination.appendChild(
      createButton(String(page), page, {
        active: page === currentPage,
        ariaLabel: `Page ${page}`,
      }),
    );
  }

  pagination.appendChild(
    createButton("→", currentPage + 1, {
      disabled: currentPage === totalPages,
      ariaLabel: "Page suivante",
    }),
  );
}

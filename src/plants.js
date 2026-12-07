import { getLocalStorage, saveLocalStorage } from "./storage.js";
const DATA_PLANTS = "./data/plants.json";

export async function  fetchData() {
    try {
        const savePlants = getLocalStorage()
        if (savePlants.length > 0) {
            return savePlants;
        }
        const res = await fetch(DATA_PLANTS);
        if (!res.ok) {
            throw new Error("Type Error", res.status);
        }

        const plants = await res.json();
        saveLocalStorage(plants);
        return plants;
    } catch (err) {
        console.error(err);
        return [];
    }
}

export function recherchAndFilterAndTriee(plants, search, category, triee) {
    const resultSearchFilter =  plants.filter(plant => {
        const searchName = plant.name.toLowerCase().includes(search.toLowerCase()) || plant.scientificName.toLowerCase().includes(search.toLowerCase());
        const filterCategory = category === "" || plant.category === category;
        return searchName && filterCategory;
    })

    const sortAToZ = [...resultSearchFilter].sort((a, b) => a.name.localeCompare(b.name));
    const sortZToA = [...resultSearchFilter].sort((a, b) => b.name.localeCompare(a.name));
    const sortPrixC = [...resultSearchFilter].sort((a, b) => a.price - b.price);
    const sortPrixD = [...resultSearchFilter].sort((a, b) => b.price - a.price);
    const sortQuntitiC = [...resultSearchFilter].sort((a, b) => a.quantity - b.quantity);
    const sortQuntitiD = [...resultSearchFilter].sort((a, b) => b.quantity - a.quantity);

    if (triee === "name-asc") {
        return sortAToZ
    } else if (triee === "name-desc") {
        return sortZToA
    } else if (triee === "price-asc") {
        return sortPrixC;
    } else if (triee === "price-desc") {
        return sortPrixD;
    } else if (triee === "quantity-asc") {
        return sortQuntitiC;
    } else if (triee === "quantity-desc") {
        return sortQuntitiD;
    } else {
        return resultSearchFilter;
    }

}

export function AddPlants(name, spcielName, prix, category, exosition, quantity, img) {
    return {
        id: Date.now(),
        name: name.value.trim(),
        scientificName: spcielName.value.trim(),
        price: Number(prix.value),
        category: category.value,
        exposure: exosition.value,
        quantity: Number(quantity.value),
        image: img.value.trim()
    };

}

export function deletedPlant(plants, id) {
    const findPlant = plants.findIndex(plant => plant.id === id);
    if (findPlant === -1) return;
    plants.splice(findPlant, 1);
}

export function References(plants) {
    const filterPlants = plants.filter(plant => plant.quantity > 0);
    return filterPlants.length;
}


export function Stock(plants) {
    return plants.reduce((acc ,plant) => acc + plant.quantity, 0);
}

export function TotalePrice(plants) {
    return plants.reduce((acc, plant) => acc + (plant.price * plant.quantity), 0)
} 

export function getPaginatedPlants(plants, currentPage, itemsPerPage) {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return plants.slice(startIndex, startIndex + itemsPerPage);
}

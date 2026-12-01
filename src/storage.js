export function getLocalStorage() {
    const data = localStorage.getItem("plants");

    return data ? JSON.parse(data) : [];
}

export function saveLocalStorage(plants) {
    localStorage.setItem("plants", JSON.stringify(plants));
}
const DATA_PLANTS = "./data/plants.json";

export async function  fetchData() {
    try {
        const res = await fetch(DATA_PLANTS);
        if (!res.ok) {
            throw new Error("Type Error", res.status);
        }

        const plants = await res.json();
        return plants;
    } catch (err) {
        console.log(err);
    }
}
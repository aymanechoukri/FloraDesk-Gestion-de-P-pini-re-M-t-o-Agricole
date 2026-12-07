export function validationForm(name, spcielName, prix, category, exosition, quantity, img, errors) {
    const regexName = /^[\p{L}\s'-]{2,50}$/u;
    const regexPrice = /^\d+(\.\d{1,2})?$/;
    const regexQuantity = /^\d+$/;
    const urlRegex = /^https?:\/\/[a-zA-Z0-9-]+\.[a-zA-Z]{2,}/;

    let isValid = true;

    if(!regexName.test(name.value.trim())) {
        isValid = false;
        errors[0] = "name incorrect";
    } 
    if(!regexName.test(spcielName.value.trim())) {
        isValid = false
        errors[1] = "scientific name incorrect";
    }
    if(!regexPrice.test(prix.value.trim())) {
        isValid = false
        errors[2] = "incorrect price";
    }
    if(!regexQuantity.test(quantity.value.trim())) {
        isValid = false
        errors[3] = "quantity incorrect";
    }
    if(category.value === "") {
        isValid = false
        errors[4] = "cotegory incorrect"
    }
    if(exosition.value === "") {
        isValid = false;
        errors[5] = "exosition incorrect"
    }
    if(!urlRegex.test(img.value.trim())) {
        isValid = false;
        errors[6] = "url incorrect"
    }

    return isValid;
}

export function validationVille(ville, erreur) {
    let  isValid = true;
    const villeRegex = /^[\p{L}\s'-]{2,50}$/u;

    if(!villeRegex.test(ville.trim())) {
        erreur = "vill incoreect";
        isValid = false
    }

    return isValid;
}
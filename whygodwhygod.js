const vremyaUZNAT = document.getElementById("vremyaUZNAT");
const sanek_was_here = document.getElementById("sanek_was_here");

vremyaUZNAT.addEventListener("click", function uznatVremya() {
    const che_sha_voobshe = new Date().getHours();
    if (che_sha_voobshe >= 6 && che_sha_voobshe < 12) {
        sanek_was_here.textContent = "ЩА УТРО!";
    }
    else if (che_sha_voobshe >= 12 && che_sha_voobshe < 18) {
        sanek_was_here.textContent = "ЩА ДЕНЬ";
    }
    else if (che_sha_voobshe >= 18 && che_sha_voobshe < 23) {
        sanek_was_here.textContent = "ЩА ВЕЧЕР";
    }
    else {
        sanek_was_here.textContent = "ЩА НОЧЬ";
    }
});
let resultCountriesEl = document.getElementById("resultCountries");
let searchInputEl = document.getElementById("searchInput");
let spinnerEl = document.getElementById("spinner");

let searchInputVal = "";
let countriesList = [];

function createAndAppendResult(country) {
    let resultContainerEl = document.createElement("div");
    resultContainerEl.classList.add("flex", "flex-row", "mt-3", "p-3", "border", "rounded-xl", "bg-indigo-50");
    resultCountriesEl.appendChild(resultContainerEl);

    let {
        flag,
        name,
        population
    } = country;

    let imgEl = document.createElement("img");
    imgEl.src = flag;
    imgEl.classList.add("w-12", "h-12");
    resultContainerEl.appendChild(imgEl);

    let textSection = document.createElement("div");
    textSection.classList.add("flex", "flex-col", "ml-3");
    resultContainerEl.appendChild(textSection);

    let nameEl = document.createElement("span");
    nameEl.textContent = name;
    nameEl.classList.add("text-lg", "font-bold", "text-blue-950");
    textSection.appendChild(nameEl);

    let populationEl = document.createElement("p");
    populationEl.textContent = population;
    populationEl.classList.add("text-xs");
    textSection.appendChild(populationEl);
}

function displaySearchResults() {
    resultCountriesEl.textContent = "";
    for (let country of countriesList) {
        let countryName = country.name;
        if (countryName.includes(searchInputVal)) {
            createAndAppendResult(country);
        }
    }
}

function getCountries() {
    let url = "https://apis.ccbp.in/countries-data";
    let options = {
        method: "GET"
    };

    spinnerEl.classList.remove("hidden");
    fetch(url, options)
        .then(function(response) {
            return response.json();
        })
        .then(function(jsonData) {
            spinnerEl.classList.add("hidden");
            countriesList = jsonData;
            displaySearchResults();
        });
}

function onChangeSearchInput(event) {
    searchInputVal = event.target.value;
    displaySearchResults();
}

getCountries();
searchInputEl.addEventListener("keyup", onChangeSearchInput);
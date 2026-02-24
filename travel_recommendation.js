let travelData = {}

const countryTimeZones = {
  "Australia": "Australia/Sydney",
  "Japan": "Asia/Tokyo",
  "Brazil": "America/Sao_Paulo",
  "India": "Asia/Kolkata",
  "Cambodia": "Asia/Phnom_Penh",
  "French Polynesia": "Pacific/Tahiti"
};

fetch("travel_recommendation_api.json")
  .then(response => response.json())
  .then(data => {
    travelData = data;
}).catch(error => console.error("Error cargando JSON:", error));



function getLocalTime(countryName) {
  const timeZone = countryTimeZones[countryName];

  if (!timeZone) return null;

  const options = {
    timeZone: timeZone,
    hour12: true,
    hour: "numeric",
    minute: "numeric",
    second: "numeric"
  };

  return new Date().toLocaleTimeString("en-US", options);
}


const searchBtn = document.querySelector(".search-btn");
const clearBtn = document.querySelector(".clear-btn");
const searchInput = document.querySelector(".search-box input");
const resultsContainer = document.getElementById("results");

searchBtn.addEventListener("click", function () {
    const keyword = searchInput.value.toLowerCase().trim();
    resultsContainer.innerHTML = "";

    if (keyword === "playa" || keyword === "playas" || keyword === "beach" || keyword === "beaches") {
        showResults(travelData.beaches);
    } 
    else if (keyword === "templo" || keyword === "templos" || keyword === "temple" || keyword === "temples") {
        showResults(travelData.temples);
    } 
    else {
        let countryResults = [];

        travelData.countries.forEach(country => {

            if (country.name.toLowerCase() === keyword) {
            countryResults.push(...country.cities);
            }

            else {
            country.cities.forEach(city => {
                if (city.name.toLowerCase().includes(keyword)) {
                countryResults.push(city);
                }
            });
            }

        });

        if (countryResults.length > 0) {
            showResults(countryResults);
        } else {
            resultsContainer.innerHTML = "<p style='color:white;'>No se encontraron resultados.</p>";
        }
    }
});

clearBtn.addEventListener("click", function () {
  searchInput.value = "";
  resultsContainer.innerHTML = "";
});


function showResults(items) {
  items.forEach(item => {
    const card = document.createElement("div");
    card.classList.add("result-card");

    let country = "";
    if (item.name.includes(",")) {
    country = item.name.split(",")[1].trim();
    }

    const localTime = getLocalTime(country);

    let timeHTML = "";
    if (localTime) {
    timeHTML = `<p><strong>Current local time:</strong> ${localTime}</p>`;
    }

    card.innerHTML = `
      <img src="${item.imageUrl}" alt="${item.name}">
      <h3>${item.name}</h3>
      <p>${item.description}</p>
      ${timeHTML}
    `;

    resultsContainer.appendChild(card);
  });
}
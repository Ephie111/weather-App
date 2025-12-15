const locationInput = document.getElementById('location-input');
const searchButton = document.getElementById('search-btn');
const weatherDisplay = document.getElementById('weather-display');
const weatherIcon = document.getElementById('weather-icon');
const weatherCondition = document.getElementById('atmosphere');
const locationElement = document.getElementById('location');
const feelsLike = document.getElementById('feels-like');
const temperature = document.getElementById('temperature');
const icon = document.getElementById('weather-icon');
const errorText = document.getElementById('error-text');



const WeatherData = [
 { location: "Lagos",
  atmosphere: "Cloudy",
  feelsLike: 38,
  temperature: 38,
  icon: "cloudy",
 },

 { location: "Onitsha",
   atmosphere: "Sunny",
  feelsLike: 37,
  temperature: 37,
  icon: "sunny",
 },

 { location: "Ago palace",
  atmosphere: "rainy",
  feelsLike: 18,
  temperature: 18,
  icon: "rainy",
 }

];

const weatherIcons = {
  sunny: "images/sunset.png",
  cloudy: "images/cloudy.png",
  rainy: "images/downpour.png"
};

function searchWeather(location) {
  const weather = WeatherData.find(weather => weather.location === location)
  return weather;
}

function displayTemperature(weather) {
 temperature.innerText = weather.temperature;
}

function displayAtmosphere(weather){
  atmosphere.innerText = weather.atmosphere;
}

function displayfeelsLike(weather) {
  feelsLike.innerText = weather.feelsLike;
}

function displayLocation(weather){
  locationElement.innerText = weather.location;
}

function displayIcon(weather) {
  icon.src= weatherIcons[weather.icon]
}


searchButton.addEventListener('click', () => {
  const location = locationInput.value;
  if (location) {
    const searchResult = searchWeather(location);
    if (!searchResult){
      return errorText.style.display = 'block';
    } else {
      errorText.style.display = 'none';
    displayTemperature(searchResult);
    displayAtmosphere(searchResult);
    displayfeelsLike(searchResult);
    displayIcon(searchResult);
    displayLocation(searchResult);
    }
    
  }  

});

function initializeWeather() {
  const searchResult = WeatherData[0];
  displayTemperature(searchResult);
    displayAtmosphere(searchResult);
    displayfeelsLike(searchResult);
    displayIcon(searchResult);
    displayLocation(searchResult);
}
initializeWeather();


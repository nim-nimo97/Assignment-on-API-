//store coordinations
var latitude = "";
var longitude = "";

//country API link
var countryAPI = "https://api.restcountries.com/countries/v5/names.common/";
var weatherAPI = "https://api.open-meteo.com/v1/forecast?";
var APIkey = "rc_live_ad606286c1ea4d1e9e3bc1a706bb87d8";

//country search
function searchCountry(){
    var country = document.getElementById("countryInput").value;
    if (document.getElementById("resultPage").style.display == "block"){
        country = document.getElementById("resultInput").value;
}

var url = countryAPI + country;
fetch (url, {headers: {"Authorization": "Bearer " + APIkey}})
.then(res => res.json())
.then(data => display(data))
.catch(error =>{console.log(error); alert("Country not found! Please try again.");})
}
//display country
function display(data){
    var oldContent = document.getElementById("displayArea");
    oldContent.textContent = "";

    var countryData = data.data.objects[0];

    latitude = countryData.capitals[0].coordinates.lat;
    longitude = countryData.capitals[0].coordinates.lng;

    var languages = "";

    for (var i = 0; i < countryData.languages.length; i++) {
        languages += countryData.languages[i].name + " ";
    }

    var newDiv = document.createElement("div");

    newDiv.innerHTML = `
        <h1>${countryData.names.common}</h1>
        <img src="${countryData.flag.url_png}">
        <p>Capital: ${countryData.capitals[0].name}</p>
        <p>Population: ${countryData.population}</p>
        <p>Region: ${countryData.region}</p>
        <p>Languages: ${languages}</p>
    `;

    oldContent.appendChild(newDiv);

    document.getElementById("homePage").style.display = "none";
    document.getElementById("resultPage").style.display = "block";
    document.getElementById("weatherResults").style.display = "none";
}
// Weather
function getWeather() {

    var url = weatherAPI + "latitude=" + latitude + "&longitude=" + longitude + "&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m" + "&timezone=auto";

    fetch(url)
    .then(res => res.json())
    .then(data => displayWeather(data))
    .catch(error => alert("Weather information not available!"));
}
//Display weather
function displayWeather(data) {

    var weather = data.current;

    document.getElementById("temperature").innerHTML =
        "Temperature: " + weather.temperature_2m + "°C";

    document.getElementById("feelsLike").innerHTML =
        "Feels Like: " + weather.apparent_temperature + "°C";

    document.getElementById("humidity").innerHTML =
        "Humidity: " + weather.relative_humidity_2m + "%";

    document.getElementById("windSpeed").innerHTML =
        "Wind Speed: " + weather.wind_speed_10m + " km/h";

    var conditions = {
        0: "Clear Sky",
        1: "Mainly Clear",
        2: "Partly Cloudy",
        3: "Overcast",
        45: "Foggy",
        51: "Drizzle",
        61: "Rain",
        71: "Snow",
        80: "Rain Showers",
        95: "Thunderstorm"
    };

    document.getElementById("weatherCondition").innerHTML =
        "Weather: " + (conditions[weather.weather_code] || "Unknown");
    document.getElementById("weatherResults").style.display = "block";

}
// GO BACK HOME
function goHome(){
    document.getElementById("homePage").style.display = "flex";
    document.getElementById("resultPage").style.display = "flex";
    document.getElementById("weatherResults").style.display = "none";

    document.getElementById("countryInput").value = "";
    document.getElementById("resultInput").value = "";
}
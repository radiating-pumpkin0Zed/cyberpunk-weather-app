const apiKey = 'YOUR_API_KEY_HERE' // Replace with your OpenWeatherMap API key;

const cityInput = document.getElementById('city-input')
const searchBtn = document.getElementById('search-btn')
const cityName = document.getElementById('city-name')
const temperature = document.getElementById('temperature')
const description = document.getElementById('description')
const humidity = document.getElementById('humidity')
const windSpeed = document.getElementById('wind-speed')
const weatherIcon = document.getElementById('weather-icon')
const weatherDisplay = document.getElementById('weather-display')
const errorMessage = document.getElementById('error-message')

searchBtn.addEventListener('click', getWeather);
cityInput.addEventListener('keypress',(e)=>{
    if (e.key === 'Enter') getWeather();
});

async function getWeather() {
    const city = cityInput.value.trim();
    if(!city) return showError('Enter a city name!');

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        if(!response.ok) {
            if (response.status === 404) {
                throw new Error('City not found');
            } else {
                throw new Error('Something Went wrong');
            }
        }
        const data =  await response.json();

        cityName.textContent = data.name
        temperature.textContent = `Temp: ${Math.round(data.main.temp)}°C`;
        description.textContent = data.weather[0].description
        humidity.textContent = `Humidity: ${data.main.humidity}%`
        windSpeed.textContent = `Wind: ${data.wind.speed} m/s`
        weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
        weatherIcon.alt = data.weather[0].description;

        weatherDisplay.style.display = 'block'
        errorMessage.style.display = 'none'
    } catch(error) {
        showError(error.message)
    }
}

function showError(msg) {
    errorMessage.textContent = msg
    errorMessage.style.display = 'block'
    weatherDisplay.style.display = 'none'
}

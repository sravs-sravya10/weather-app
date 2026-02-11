const API_KEY = "19b4ca20e86d957cc67fa0e264721151"; // 🔹 Replace with your real API key

async function getWeather() {
  const city = document.getElementById("city").value;
  const weatherDiv = document.getElementById("weather");

  if (!city) {
    weatherDiv.innerHTML = "⚠️ Please enter a city name!";
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod === 200) {
      weatherDiv.innerHTML = `
        <h3>${data.name}, ${data.sys.country}</h3>
        <p>🌡️ Temperature: ${data.main.temp}°C</p>
        <p>🤔 Feels like: ${data.main.feels_like}°C</p>
        <p>☁️ Condition: ${data.weather[0].description}</p>
      `;
    } else {
      weatherDiv.innerHTML = "⚠️ City not found!";
    }
  } catch (error) {
    weatherDiv.innerHTML = "⚠️ Error fetching data!";
  }
}

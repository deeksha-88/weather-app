async function getWeather() {

    const city = document.getElementById("city").value;

    const apiKey = "62d921cfd4ab87ba9cbccd788eaf6f90";

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);

        const data = await response.json();

        console.log(data);

        if (data.cod === "404") {

            document.getElementById("weatherResult").innerHTML =
            "City not found";

            return;
        }

        if (data.cod === 401) {

            document.getElementById("weatherResult").innerHTML =
            "Invalid API Key";

            return;
        }

        document.getElementById("weatherResult").innerHTML = `
            <h2>${data.name}</h2>
            <p>Temperature: ${data.main.temp} °C</p>
            <p>Weather: ${data.weather[0].main}</p>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Wind Speed: ${data.wind.speed} m/s</p>
        `;

    } catch (error) {

        console.log(error);

        document.getElementById("weatherResult").innerHTML =
        "Something went wrong";

    }
}
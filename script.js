



async function Findweather(event) {
    event.preventDefault();

    let city = document.querySelector("input").value;

    document.querySelector("#loading").innerHTML =await "Loading...";

    try {

        const result = await axios(
            `https://api.weatherapi.com/v1/current.json?key=25175e31b7074cfc895204529222906&q=${city}`
        );

        document.querySelector("#loading").innerHTML = "";

        let temperature = result.data.current.temp_c;
        let Humidity = result.data.current.humidity;
        let feelslike = result.data.current.feelslike_c;
        let latitude = result.data.location.lat;
        let longitude = result.data.location.lon;
        let region = result.data.location.region;
        let localtime = result.data.location.localtime;
        let fahrenheit = result.data.current.temp_f;

        let condition = result.data.current.condition.text.toLowerCase();
        let img_tag = document.querySelector("#imgtag");

        if (condition.includes("sunny")) {
            img_tag.src = "https://cdn-icons-png.flaticon.com/512/869/869869.png";
        }
        else if (condition.includes("cloud")) {
            img_tag.src = "https://cdn-icons-png.flaticon.com/512/414/414825.png";
        }
        else if (condition.includes("rain")) {
            img_tag.src = "https://cdn-icons-png.flaticon.com/512/3351/3351979.png";
        }
        else {
            img_tag.src = "https://cdn-icons-png.flaticon.com/512/4005/4005901.png";
        }

        document.querySelector("#Temp-result").innerHTML =
            "Temperature: " + temperature + "°C";

        document.querySelector("#Humidity-result").innerHTML =
            "Humidity: " + Humidity + "%";

        document.querySelector("#Feels-result").innerHTML =
            "Feels Like: " + feelslike + "°C";

        document.querySelector("#Lat-result").innerHTML =
            "Latitude: " + latitude;

        document.querySelector("#Long-result").innerHTML =
            "Longitude: " + longitude;

        document.querySelector("#Region-result").innerHTML =
            "Region: " + region;

        document.querySelector("#Time-result").innerHTML =
            "Local Time: " + localtime;

        document.querySelector("#Fahrenheit-result").innerHTML =
            "Fahrenheit: " + fahrenheit + "°F";

    } catch (error) {

        document.querySelector("#loading").innerHTML = "❌ City Not Found";

        document.querySelector("#imgtag").src = "";

        document.querySelector("#Temp-result").innerHTML = "";
        document.querySelector("#Humidity-result").innerHTML = "";
        document.querySelector("#Feels-result").innerHTML = "";
        document.querySelector("#Lat-result").innerHTML = "";
        document.querySelector("#Long-result").innerHTML = "";
        document.querySelector("#Region-result").innerHTML = "";
        document.querySelector("#Time-result").innerHTML = "";
        document.querySelector("#Fahrenheit-result").innerHTML = "";
    }
}
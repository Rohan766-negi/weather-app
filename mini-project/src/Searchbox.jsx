import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './Searchbox.css';
import { useState } from 'react';

export default function Searchbox({ updateInfo }) {
    let [city, setCity] = useState("");
    let [error, setError] = useState(false);

    const api_url = "https://api.openweathermap.org/data/2.5/weather?";
    const api_key = "55efd31ab7af693b81a7036efdc8ad5d";

    let getWeather = async () => {
        try {
            let response = await fetch(
                `${api_url}q=${city}&appid=${api_key}&units=metric`
            );

            let data = await response.json();

            if (data.cod !== 200) {
                throw new Error("City not found");
            }

            let result = {
                temp: data.main.temp,
                city: data.name,
                humidity: data.main.humidity,
                pressure: data.main.pressure,
                temp_min: data.main.temp_min,
                temp_max: data.main.temp_max,
                wind_speed: data.wind.speed,
                feel_like: data.main.feels_like,
                weather: data.weather[0].description,
            };

            return result;
        } catch (error) {
            throw error;
        }
    };

    let handleChange = (event) => {
        setCity(event.target.value);
    };

    let handleSubmit = async (event) => {
        event.preventDefault();

        try {
            setError(false);

            let newinfo = await getWeather();

            updateInfo(newinfo);
            setCity("");
        } catch (error) {
            setError(true);
        }
    };

    return (
        <div className="searchbox">

            <div className="searchHeading">
                <h2>Check the Weather</h2>
                <p>Enter a city name to get the latest weather information</p>
            </div>

            <form onSubmit={handleSubmit}>

                <TextField
                    className="cityInput"
                    id="city"
                    label="Enter city name"
                    variant="outlined"
                    required
                    value={city}
                    onChange={handleChange}
                />

                <Button
                    className="searchButton"
                    variant="contained"
                    type="submit"
                >
                    Search
                </Button>

            </form>

            {error && (
                <p className="errorMessage">
                    City not found. Please try again.
                </p>
            )}

        </div>
    );
}

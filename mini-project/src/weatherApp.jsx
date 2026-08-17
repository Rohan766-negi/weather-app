import Searchbox from './Searchbox.jsx';
import Information_Box from './Information_Box.jsx';

import { useState } from 'react';

export default function WeatherApp() {

    let [weatherinfo, setWeatherinfo] = useState({
        city: "Rudraprayag",
        feel_like: 34,
        humidity: 34,
        pressure: 1000,
        temp: 34,
        temp_max: 34,
        temp_min: 34,
        wind_speed: 34,
        weather: "clear sky",
    });

    let updateinfo = (result) => {
        setWeatherinfo(result);
    };

    return (
        <div className="weatherApp">

            <div className="appHeader">
                <h1>Weather App</h1>
                <p>Know your weather, wherever you are.</p>
            </div>

            <Searchbox updateInfo={updateinfo} />

            <Information_Box info={weatherinfo} />

        </div>
    );
}

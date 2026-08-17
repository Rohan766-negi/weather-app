import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';

import WaterDropIcon from '@mui/icons-material/WaterDrop';
import AirIcon from '@mui/icons-material/Air';
import CompressIcon from '@mui/icons-material/Compress';
import ThermostatIcon from '@mui/icons-material/Thermostat';

import './infromation_box.css';

export default function Information_Box({ info }) {

    const hot_url =
        "https://images.unsplash.com/uploads/14121010130570e22bcdf/e1730efe?w=600&auto=format&fit=crop&q=60";

    const cold_url =
        "https://plus.unsplash.com/premium_photo-1671127303910-754ac2224c7a?w=1000&auto=format&fit=crop&q=60";

    const wind_url =
        "https://images.unsplash.com/photo-1505672678657-cc7037095e60?w=1000&auto=format&fit=crop&q=60";

    const rain_url =
        "https://images.unsplash.com/photo-1507027682794-35e6c12ad5b4?w=1000&auto=format&fit=crop&q=60";

    let imageUrl = hot_url;

    if (info.humidity > 80) {
        imageUrl = rain_url;
    } else if (info.temp > 25) {
        imageUrl = hot_url;
    } else if (info.temp < 15) {
        imageUrl = cold_url;
    } else if (info.wind_speed > 10) {
        imageUrl = wind_url;
    }

    return (
        <div className="infoBox">

            <Card className="weatherCard">

                <div
                    className="weatherImage"
                    style={{
                        backgroundImage: `url(${imageUrl})`
                    }}
                >
                    <div className="imageOverlay">
                        <span>{info.weather}</span>
                    </div>
                </div>

                <CardContent className="weatherContent">

                    <h2 className="cityName">
                        {info.city}
                    </h2>

                    <div className="temperature">
                        {Math.round(info.temp)}
                        <span>°C</span>
                    </div>

                    <p className="feelsLike">
                        Feels like {Math.round(info.feel_like)}°C
                    </p>

                    <div className="weatherGrid">

                        <div className="weatherItem">
                            <WaterDropIcon />

                            <div>
                                <span>Humidity</span>
                                <strong>{info.humidity}%</strong>
                            </div>
                        </div>


                        <div className="weatherItem">
                            <AirIcon />

                            <div>
                                <span>Wind Speed</span>
                                <strong>{info.wind_speed} m/s</strong>
                            </div>
                        </div>


                        <div className="weatherItem">
                            <CompressIcon />

                            <div>
                                <span>Pressure</span>
                                <strong>{info.pressure} hPa</strong>
                            </div>
                        </div>


                        <div className="weatherItem">
                            <ThermostatIcon />

                            <div>
                                <span>High / Low</span>

                                <strong>
                                    {Math.round(info.temp_max)}° /
                                    {Math.round(info.temp_min)}°
                                </strong>

                            </div>
                        </div>

                    </div>

                </CardContent>

            </Card>

        </div>
    );
}

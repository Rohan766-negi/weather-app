import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './Searchbox.css';
import { useState } from 'react';
export default function Searchbox({updateInfo}) {
        let[city,setCity]=useState("");
        let[error,setError]=useState(false);
    const api_url="https://api.openweathermap.org/data/2.5/weather?";
    const api_key="55efd31ab7af693b81a7036efdc8ad5d";

    let getWeather=async()=>{
        try{
        let response=await fetch(`${api_url}q=${city}&appid=${api_key}&units=metric`);
        let data=await response.json();
        
        let result ={
            temp: data.main.temp,
            city:data.name,
            humidity:data.main.humidity,
            pressure:data.main.pressure,
            temp_min:data.main.temp_min,
            temp_max:data.main.temp_max,
            wind_speed:data.wind.speed,
            feel_like:data.main.feels_like,
            weather:data.weather[0].description,
        };
        console.log(result);
        return result;
    }
    catch(error){
          throw error;
    }
}

    let handleChange=(event)=>{
        setCity(event.target.value);
        
    };
    let handleSubmit= async (event)=>{
        try{
        event.preventDefault();
        setCity("");
        setError(false); 
        let newinfo = await getWeather();
        updateInfo(newinfo);
        }
        catch(error){
            setError(true);
        }
    }
  return (
    <div className="searchbox">
        <h1>Searchbox</h1>
        <form onSubmit={handleSubmit}>
             <TextField id="city" label="CityName" variant="outlined" required  value={city} onChange={handleChange}/>
             <br></br>
             <br></br>
              <Button variant="contained" type="submit">Find</Button>
                {error && <p style={{color:"red"}}>City not found</p>}

        </form>
    </div>
  );
}
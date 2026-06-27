import Card from '@mui/material/Card';
import './infromation_box.css';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
export default function Information_Box({info}){
    const hot_url="https://images.unsplash.com/uploads/14121010130570e22bcdf/e1730efe?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aG90JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";
        const cold_url="https://plus.unsplash.com/premium_photo-1671127303910-754ac2224c7a?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y29sZHxlbnwwfHwwfHx8MA%3D%3D";
        const wind_url="https://images.unsplash.com/photo-1505672678657-cc7037095e60?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d2luZHklMjB3ZWF0aGVyfGVufDB8fDB8fHww";
        const rain_url="https://images.unsplash.com/photo-1507027682794-35e6c12ad5b4?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cmFpbnxlbnwwfHwwfHx8MA%3D%3D";
        


        let imageUrl = hot_url;

if(info.humidity > 80){
    imageUrl = rain_url;
}
else if(info.temp > 25){
    imageUrl = hot_url;
}
else if(info.temp < 15){
    imageUrl = cold_url;
}
else if(info.wind_speed > 10){
    imageUrl = wind_url;
}
    return(

        <div className="infoBox">
           
            <div className="cardCointainer">
             <Card sx={{ maxWidth: 345 }} >
      <CardMedia
        sx={{ height: 140 }}
        image={imageUrl}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
         {info.city}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component="span">
         <p>Temp:{info.temp}</p>
         <p>Humidity:{info.humidity}</p>
         <p>Pressure:{info.pressure}</p>
         <p>Wind Speed:{info.wind_speed}</p>

        <p>Temp Max:{info.temp_max}</p>
        <p>Temp Min:{info.temp_min}</p> 
        <p>weather can be described as {info.weather} and feels like {info.feel_like}</p>

        </Typography>
      </CardContent>
     
    </Card>
    </div>

        </div>
    );
}   
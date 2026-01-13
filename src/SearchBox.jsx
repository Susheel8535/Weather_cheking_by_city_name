
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css";
import {useState } from "react";


export default function SearchBox (){
   const API_URL= "https://api.openweathermap.org/geo/1.0/direct";
   const API_KEY= "bd14928d24022c06a4d159cb70b08a1b";


    let getweatherInfor= async () =>{

        let response = await fetch(
            `${API_URL}?q=${city}&limit=1&appid=${API_KEY}&units=metric`
        );
        let jsonResponse = await response.json();
        console.log(jsonResponse);
       
    };

    let [city ,setCity] = useState(""); 

    let handleChange = (evt) =>{
        setCity(evt.target.value);

    }

    let handleSubmit =(evt)=>{
        evt.preventDefault();
        console.log(city);
        setCity("");
        getweatherInfor();

    };

    return (
        <div className="searchBox">
        <h3>Search for the weather </h3>
        <form onSubmit={handleSubmit}>
     
         <TextField id="city" 
         label="City Name" variant="outlined" 
         required 
         value={city}
         onChange={handleChange}
          />
         <br></br><br></br>
        <Button variant="contained" type="submit" >Search</Button>

        </form>
        </div>
    );
}
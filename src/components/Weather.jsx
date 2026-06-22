import React, { useEffect, useRef, useState } from 'react'
import clear from '../assets/clear.png'
import cloud from '../assets/cloud.png'
import drizzle from '../assets/drizzle.png'
import humidity from '../assets/humidity.png'
import rain from '../assets/rain.png'
import search from '../assets/search.png'
import snow from '../assets/snow.png'
import wind from '../assets/wind.png'
const Weather = () => {
    const inputRef = useRef()
    const[weatherData,setWeatherData] = useState(false)
    const icons = {
        "01d":clear,
        "01n":clear,
        "02d":cloud,
        "02n":cloud,
        "03d":cloud,
        "03n":cloud,
        "04d":drizzle,
        "04n":drizzle,
        "09d":rain,
        "09n":rain,
        "10d":rain,
        "10n":rain,
        "13d":snow,
        "13n":snow
        }
    async function Location(city){
        if(!city.trim()){
            alert("Enter City Name")
            return;
        }
        try{
            const API_URL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${import.meta.env.VITE_API_ID}&units=metric`
            const response = await fetch(API_URL)
            const data = await response.json()

            if(!response.ok){
                alert(data.message)
                return;
            }
            const icon = icons[data.weather[0].icon] || clear
            setWeatherData({
                humidity : data.main.humidity,
                temp : Math.floor(data.main.temp),
                wind : (data.wind.speed * 3.6).toFixed(0),
                location:data.name,
                icon : icon

            })
        }
    catch(error){
        setWeatherData(false)
        console.error("Error in fetching weather data")
        }
    }
    useEffect(()=>{
        Location("London")
    },[])
  return (
    <div className='weather'>
        <div className="search">
            <input ref = {inputRef}type="text" className="searchBar" placeholder='Enter a city' />
            <button className='searchIcon' onClick={()=>Location(inputRef.current.value)}>
                <img src={search} alt='search'/>
            </button>
        </div>
        {weatherData?<>
         <div className="weatherReport">
            <img src={weatherData.icon} alt='weatherIcon' className="weather-icon" />
            <h1 className='city'>{weatherData.location}</h1>
            <h2 className="temperature">{weatherData.temp}℃</h2>
            <div className="values">
                <div className="wind">
                    <img src={wind} alt='wind'/>
                    <p>{weatherData.wind}km/hr</p>
                </div>
                <div className="humidity">
                    <img src={humidity} alt='humidity' className='humidityIcon' />
                    <p>{weatherData.humidity}%</p>
                </div>
            </div>
            </div>
        </>:<></>}
       
    </div>
  )
}

export default Weather
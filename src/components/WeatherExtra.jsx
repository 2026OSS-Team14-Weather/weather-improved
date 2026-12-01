import React from "react";
import "./WeatherExtra.css";

const changeTime = (unix, tz) => {
    const sec = (unix+tz) % 86400;
    const hh = Math.floor(sec/3600);
    const mm = Math.floor((sec%3600)/60);
    const hour = String(hh).padStart(2, "0");   
    const minute = String(mm).padStart(2, "0");  
  
    return `${hour}:${minute}`;  
}

export default function WeatherExtra({ sunrise, sunset, pressure, timezone }) {
    let sunriseTime = changeTime(sunrise, timezone);
    let sunsetTime = changeTime(sunset, timezone);
    
    return (
        <div className = "weather-bottom">
            <p>☀️ 일출 {sunriseTime}</p>
            <p>🏜️ 일몰 {sunsetTime}</p>
            <p>🌀 기압 {pressure} hPa</p>
        </div>
    )
}
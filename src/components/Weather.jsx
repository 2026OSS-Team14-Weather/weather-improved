import React, { useState, useRef, useEffect } from "react";
import "./weather.css";
import ErrorMessage from "./ErrorMessage";
import SearchHistory from "./SearchHistory.jsx";
import WeatherComment from "./WeatherComment.jsx";
import WeatherExtra from "./WeatherExtra.jsx";
import Forecast from "./Forecast";
import getWeatherDescription from "./weatherDescription";

// Import icons
import clear_icon from "../assets/clear.png";
import cloud_icon from "../assets/cloud.png";
import drizzle_icon from "../assets/drizzle.png";
import humidity_icon from "../assets/humidity.png";
import rain_icon from "../assets/rain.png";
import search_icon from "../assets/search.png";
import snow_icon from "../assets/snow.png";
import wind_icon from "../assets/wind.png";

const Weather = () => {
  const cityInputRef = useRef(null);
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [locating, setLocating] = useState(false);
  const isLoading = loading || locating;
  const [searchHistory, setSearchHistory] = useState(
    () => {
      const getSearchHistory = localStorage.getItem("searchHistory");   // 이전 검색 기록 가져오기

      return getSearchHistory ? JSON.parse(getSearchHistory) : [];   // 검색 기록이 있으면 데이터를 배열로 변환, 없으면 빈 배열 사용
    }
  );

  const api_key = `${import.meta.env.VITE_API_KEY}`; // Replace with your API key

  const weatherIcons = {
    "01d": clear_icon,
    "01n": clear_icon,
    "02d": cloud_icon,
    "02n": cloud_icon,
    "03d": drizzle_icon,
    "03n": drizzle_icon,
    "04d": drizzle_icon,
    "04n": drizzle_icon,
    "09d": rain_icon,
    "09n": rain_icon,
    "10d": rain_icon,
    "10n": rain_icon,
    "11d": rain_icon,
    "11n": rain_icon,
    "13d": snow_icon,
    "13n": snow_icon,
    "50d": cloud_icon,
    "50n": cloud_icon,
  };

  const backgroundColor = {
    "01": "clear",
    "02": "clouds",
    "03": "clouds",
    "04": "clouds",
    "09": "rain",
    "10": "rain",
    "11": "rain",
    "13": "snow",
    "50": "clouds",
  };

  const mainColor = backgroundColor[weatherData?.weather[0].icon.slice(0, 2)] || "default";

  // Derive icon from weather data
  const getWeatherIcon = () => {
    if (!weatherData) return clear_icon;
    const iconCode = weatherData.weather[0].icon;
    return weatherIcons[iconCode] || clear_icon;
  };

  // 바람 세기 문구
  const getWindDescription = (wind_speed) => {
    if (wind_speed < 0.3) return "바람 없음";
    else if (wind_speed < 5.5) return "약한 바람";
    else if (wind_speed < 10.8) return "다소 강한 바람";
    else return "매우 강한 바람";
  };

  // 풍속에 따른 배지 스타일
  const getWindClass = (wind_speed) => {
    if (wind_speed < 0.3) return "wind-none";
    else if (wind_speed < 5.5) return "wind-light";
    else if (wind_speed < 10.8) return "wind-moderate";
    else return "wind-strong";
  };

  const handleSearch = async (clicked_city = null, lat = null, lon = null) => {
    if (loading || (locating && lat === null)) return;

    let query;

    // 현재 위치 기반 검색
    if (lat !== null && lon !== null) {
      query = `lat=${lat}&lon=${lon}`;
    }
    // 도시 이름 기반 검색
    else {
      let city;

      if (typeof clicked_city === "string") {
        city = clicked_city;
      } else {
        city = cityInputRef.current.value.trim();
      }

      if (!city) {
        alert("도시 이름을 입력해 주세요.");
        return;
      }

      query = `q=${encodeURIComponent(city)}`;
    }

    setLoading(true);
    setError("");
    setWeatherData(null);
    setForecastData(null);

    try {   // 현재 날씨 API 요청
      const url = `https://api.openweathermap.org/data/2.5/weather?${query}&units=metric&appid=${api_key}`;
      const res = await fetch(url);
      const data = await res.json();
      console.log(data);

      if (data.cod === 200) {
        setWeatherData(data);
        setError("");

        // 5일 예보 API 요청
        const forecast_url = `https://api.openweathermap.org/data/2.5/forecast?${query}&units=metric&appid=${api_key}`;
        const forecast_res = await fetch(forecast_url);
        const forecast_data = await forecast_res.json();

        console.log("5일 예보 데이터:", forecast_data);

        if (forecast_res.ok) setForecastData(forecast_data);
        else {
          setForecastData(null);
          console.log("5일 예보 요청 실패", forecast_data);
        }

        setSearchHistory(
          prev => [
            data.name, ...prev.filter(getSearchHistory => getSearchHistory.toLowerCase() !== data.name.toLowerCase())
          ].slice(0, 5)   // 검색 기록은 최대 5개까지만 저장
        );
      }
      else {
        setWeatherData(null);
        setForecastData(null);
        setError(data.cod);
      }
    } catch (err) {
      setWeatherData(null);
      setForecastData(null);
      setError("연결 오류");
    } finally {
      setLoading(false);
    }
  };

  // 현재 위치 기반 날씨 검색
  const handleCurrentLocation = () => {
    if (isLoading) return;

    if (!navigator.geolocation) {
      alert("현재 브라우저는 위치 정보 기능을 지원하지 않습니다.");
      return;
    }

    setLocating(true);
    setError("");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        setLocating(false);
        handleSearch(null, lat, lon);
      },
      (error) => {
        setLocating(false);
        alert("현재 위치를 가져올 수 없습니다. 위치 접근 권한을 확인해 주세요.");
        console.error(error);
      },
      {
        timeout: 10000
      }
    );
  };

  // 검색 기록 삭제
  const handleClearHistory = () => {
    setSearchHistory([]);
  };

  // 'Weather App'을 클릭하면 메인 화면으로 돌아옴
  const handleHome = () => {
    setWeatherData(null);
    setForecastData(null);
    setError("");
    cityInputRef.current.value = "";
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  // 검색 기록이 변경되면 Effect가 실행되도록 하여 localStorage의 내용을 업데이트
  useEffect(
    () => {
      localStorage.setItem("searchHistory", JSON.stringify(searchHistory));
    }, [searchHistory]
  );

  return (
    <div className={`weather-page backColor-${mainColor}`}>
      <div className="top-bar">
        <div className="search-bar">
          <h1 className="name" style={{ cursor: "pointer" }} onClick={handleHome}>Weather App</h1>
          <input
            ref={cityInputRef}
            type="text"
            placeholder="도시를 검색하세요"
            onKeyDown={handleKeyDown}
          />
          <button
            type="button"
            className="search-btn"
            onClick={() => handleSearch()}
            title="도시 검색"
            aria-label="도시 검색"
            disabled={isLoading}
          >
            <i className="bi bi-search"></i>
          </button>

          {/* 현재 위치 검색 버튼 추가 */}
          <button
            type="button"
            className="location-btn"
            onClick={handleCurrentLocation}
            title="현재 위치 날씨 검색"
            aria-label="현재 위치 날씨 검색"
            disabled={isLoading}
          >
            <i className="bi bi-geo-alt"></i>
            현 위치
          </button>

          <SearchHistory
            searchHistory={searchHistory}
            onSearch={handleSearch}
            onClear={handleClearHistory}
          />
        </div>
      </div>

      <ErrorMessage error={error}></ErrorMessage>

      {isLoading && (
        <div className="loading-container">
          <div
            className="spinner-border text-warning"
            role="status"
            aria-label="정보 로딩 중"
          ></div>

          <p>
            {locating
              ? "현재 위치를 확인하는 중..."
              : "날씨 정보를 불러오는 중..."}
          </p>

          <span>잠시만 기다려 주세요.</span>
        </div>
      )}

      {!isLoading && !weatherData && !error && (
        <div className="first-title">
          <img className="first-icon" src={weatherIcons["01d"]} />
          <img className="first-icon" src={weatherIcons["03d"]} />
          <img className="first-icon" src={weatherIcons["09d"]} />
          <img className="first-icon" src={weatherIcons["50d"]} />
          <p>어느 도시의 날씨가 궁금하세요?</p>
          <p className="first-desc">도시 이름을 입력하면 현재 날씨와 5일 예보를 보여 드려요.</p>
        </div>
      )}

      {!isLoading && weatherData && (
        <div className="weather">
          <div className="weather-body">
            <div className="weather-main">
              <img
                src={getWeatherIcon()}
                alt="weather icon"
                className="weather-icon"
              />

              {/* 현재 날씨 상태 표시 */}
              <p className="weather-description">
                {getWeatherDescription(weatherData.weather[0])}
              </p>

              <div className="details">
                <div className="weather-detail-col">
                  <img src={humidity_icon} alt="humidity" />
                  <div>
                    <p>{weatherData.main.humidity}%</p>
                    <p>습도</p>
                  </div>
                </div>
                <div className="weather-detail-col">
                  <img src={wind_icon} alt="wind" />
                  <div>
                    <p>풍속: {Math.round(weatherData.wind.speed * 3.6)} km/h</p>
                    <p className={`wind_speed ${getWindClass(weatherData.wind.speed)}`}>
                      {getWindDescription(weatherData.wind.speed)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="weather-side">
              <p className="city">{weatherData.name}, {weatherData.sys.country}</p>
              <p className="temperature">
                {Math.round(weatherData.main.temp)}°C
              </p>

              <p className="feels-like">
                체감온도 {Math.round(weatherData.main.feels_like)}°C
              </p>
              <WeatherComment feelsLike={weatherData.main.feels_like} main={weatherData.weather[0].main} />
            </div>
          </div>
          <WeatherExtra sunrise={weatherData.sys.sunrise} sunset={weatherData.sys.sunset} pressure={weatherData.main.pressure} timezone={weatherData.timezone} />
          {forecastData && <Forecast forecastData={forecastData} />}
        </div>
      )}
    </div>
  );
};

export default Weather;

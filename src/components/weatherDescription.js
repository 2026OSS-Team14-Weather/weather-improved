const getWeatherDescription = (weather) => {
  const weather_Id = weather.id;

  if (weather_Id === 800) return "맑음";
  else if (weather_Id === 801) return "구름 조금";
  else if (weather_Id === 802) return "구름 있음";
  else if (weather_Id === 803) return "대체로 흐림";
  else if (weather_Id === 804) return "흐림";
  else if (weather_Id === 500) return "가벼운 비";
  else if (weather_Id === 501) return "비";
  else if (weather_Id === 502) return "많은 비";
  else if (weather_Id >= 200 && weather_Id < 300) return "천둥 번개";
  else if (weather_Id >= 300 && weather_Id < 400) return "이슬비";
  else if (weather_Id >= 500 && weather_Id < 600) return "비";
  else if (weather_Id >= 600 && weather_Id < 700) return "눈";
  else if (weather_Id >= 700 && weather_Id < 800) return "안개, 먼지 등";
  else return weather.description;
};

export default getWeatherDescription;
import "./Forecast.css";

const Forecast = ({ forecastData }) => {
  if (forecastData === null) return null;

  const to_group_each_day = {};   // 예보 데이터를 날짜별로 분류

  forecastData.list.forEach((item) => {
    // 검색한 도시의 현지 날짜 계산
    const localDate =
      new Date((item.dt + forecastData.city.timezone) * 1000).toISOString().slice(0, 10);
    /*                                                                 2026-12-03T09:00:00.000Z에서 시간은 필요 없으니 자름 */

    // 해당 날짜가 아직 없으면 배열 생성
    if (to_group_each_day[localDate] === undefined) to_group_each_day[localDate] = [];

    // 해당 날짜의 배열에 예보 데이터 추가
    to_group_each_day[localDate].push(item);
  });

  const dailyForecast = [];   // 같은 날짜의 여러 예보 데이터들 중에서 최종적으로 선택하여 표시할 날씨 데이터를 저장하는 변수

  /* Object.keys() -> 객체의 속성 이름을 배열로 반환 */
  // key = to_group_each_day{}에 저장된 날짜 ex) 2026-12-03, 2026-12-04 등
  Object.keys(to_group_each_day).forEach((date) => {
    const items = to_group_each_day[date];

    let maxTemp = -Infinity;
    let minTemp = Infinity;

    // 최종 표시할 날짜의 날씨 데이터를 저장할 변수
    let selected_forecast = items[0];    // 해당 날짜의 날씨 데이터 -> 초기값 = 첫 번째 데이터
    let min_diff = Infinity;     // 날씨 데이터 중에서 정오와 시간 차이가 가장 적은 것을 저장

    items.forEach((item) => {
      if (item.main.temp_max > maxTemp) maxTemp = item.main.temp_max;
      if (item.main.temp_min < minTemp) minTemp = item.main.temp_min;

      // 해당 도시의 현재 처리 중인 예보가 그날 몇 시에 해당하는지를 초 단위로 저장
      const localTime = (item.dt + forecastData.city.timezone) % 86400;

      // 정오 12시와의 시간 차이 계산 (abs로 절대값으로 비교)
      const diff = Math.abs(localTime - 12 * 3600);

      if (diff < min_diff) {
        min_diff = diff;
        selected_forecast = item;
      }
    });

    const weather_Id = selected_forecast.weather[0].id;
    let weather_des = "";

    // lang=kr로 하면 번역이 어색해서 직접 지정
    if (weather_Id === 800) weather_des = "맑음";
    else if (weather_Id === 801) weather_des = "구름 조금";
    else if (weather_Id === 802) weather_des = "구름 있음";
    else if (weather_Id === 803) weather_des = "대체로 흐림";
    else if (weather_Id === 804) weather_des = "흐림";
    else if (weather_Id === 500) weather_des = "가벼운 비";
    else if (weather_Id === 501) weather_des = "비";
    else if (weather_Id === 502) weather_des = "많은 비";
    else if (weather_Id >= 200 && weather_Id < 300) weather_des = "천둥 번개";
    else if (weather_Id >= 300 && weather_Id < 400) weather_des = "이슬비";
    else if (weather_Id >= 500 && weather_Id < 600) weather_des = "비";
    else if (weather_Id >= 600 && weather_Id < 700) weather_des = "눈";
    else if (weather_Id >= 700 && weather_Id < 800) weather_des = "안개, 먼지 등";
    else weather_des = selected_forecast.weather[0].description;

    dailyForecast.push({
      date: date,
      maxTemp: maxTemp,
      minTemp: minTemp,
      description: weather_des,
      icon: selected_forecast.weather[0].icon
    });
  }
  );

  // 검색한 도시의 현지 오늘 날짜
  const today = new Date(Date.now() + forecastData.city.timezone * 1000).toISOString().slice(0, 10);
  /*                                                                 2026-12-03T09:00:00.000Z에서 시간은 필요 없으니 자름 */

  // 오늘을 제외하고 내일부터 최대 5일 선택
  const five_day_forecast = dailyForecast.filter((item) => {
    return item.date > today;
  }).slice(0, 5);   // 날짜는 최대 5개까지만 표시

  console.log(dailyForecast);
  console.log(to_group_each_day);

  return (    // Forecast 함수 담당
    <div className="forecast">
      <h2>다음 5일</h2>
      <p className="forecast-subtitle">5일 예보</p>

      <div className="forecast-cards">
        {five_day_forecast.map((item, index) => { 
          const date = new Date(item.date + "T00:00:00Z");
          const weekdays = ["일", "월", "화", "수", "목", "금", "토"];
          const day = weekdays[date.getUTCDay()];
          const month = date.getUTCMonth() + 1;
          const dateNumber = date.getUTCDate();

          return (  // 위의 five_day_forecast.map() 담당
            <div className="forecast-card" key={item.date}>
              <p className="forecast-day">{`${day}요일`}</p>
              <p className="forecast-date">{month}/{dateNumber}</p>

              <img
                src={`https://openweathermap.org/img/wn/${item.icon}@2x.png`}
                alt={item.description}
                className="forecast-icon"
              />

              <p className="forecast-description">{item.description}</p>

              <p className="forecast-max">최고 {Math.round(item.maxTemp)}°C</p>
              <p className="forecast-min">최저 {Math.round(item.minTemp)}°C</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Forecast;

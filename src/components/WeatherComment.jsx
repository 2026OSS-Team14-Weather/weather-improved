import React from "react";
import "./WeatherComment.css";

export default function WeatherComment({feelsLike, main}) {
    let advice;
    if(feelsLike <= 5) advice = "날씨가 많이 춥습니다. 패딩 또는 두꺼운 외투를 입으시는 것을 추천해요.";
    else if (feelsLike <= 10) advice = "날씨가 꽤 춥습니다. 코트나 두꺼운 니트를 입으시는 것을 추천해요.";
    else if (feelsLike <= 15) advice = "날씨가 쌀쌀합니다. 후드티나 가벼운 외투를 입으시는 것을 추천해요.";
    else if (feelsLike <= 20) advice = "날씨가 선선합니다. 긴팔이나 후드티를 추천해요.";
    else if (feelsLike <=25) advice = "날씨가 따뜻합니다. 가벼운 옷차림으로 입고 나가세요.";
    else if (feelsLike <=30) advice = "날씨가 덥습니다. 반팔이나 시원한 옷차림이 좋아요.";
    else advice = "날씨가 굉장히 덥습니다. 선크림 꼭 챙겨 바르시고 나가지 않는 것을 권장합니다.";

    let extra;
    if(main === "Rain") extra = "비가 올 수 있으니 우산도 챙기세요~";
    else if (main === "Snow") extra = "눈길에 미끄러지지 않게 조심하세요~";

    return <div className = "weather-comment">
        <p className = "comment-title">🥼오늘의 옷차림</p>
        {advice} {extra}
        </div>;
}   
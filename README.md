# Weather App 🌤️

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![OpenWeatherMap](https://img.shields.io/badge/API-OpenWeatherMap-FF6B00?style=for-the-badge&logo=cloud&logoColor=white)

React와 Vite로 만든 날씨 앱입니다. 오픈소스 [Weather App](https://github.com/Praneeth860/Weather-App-reactjs-js)을 기반으로 지역명 검색(한글), 현재 위치 검색, 5일 예보, 옷차림 추천, Responsive Web 등의 기능을 추가하고 UI를 개선했습니다. 

**Deployment:** [Vercel URL](https://weather-improved.vercel.app/)

---
## ✨ 주요 기능

### 원본 프로젝트의 기능
- 🌍 도시 이름으로 현재 날씨 조회
- 🌦️ 날씨 상태에 따라 바뀌는 아이콘
- 📊 기온, 습도, 풍속 표시

### 이번 프로젝트에서 추가·개선한 기능
- 🔎 **한글 지역명 검색**: 지역명을 좌표로 변환하여 검색하고, 읍·면·동 단위의 세부 지역명과 국가명을 한글로 표시
- 📍 **현재 위치 날씨**: `현 위치` 버튼으로 브라우저의 Geolocation API로 현재 위치의 좌표를 받아 날씨 정보 조회
- 🕘 **최근 검색 기록**: 최대 5개를 저장(`localStorage`)하고, 중복 저장 방지, 재검색, 개별 삭제 및 전체 삭제 기능 제공
- 📅 **5일 예보**: 날짜별 대표 아이콘, 날씨 설명, 최고/최저 기온
- 🌡️ **체감온도와 옷차림 추천**: 체감온도 구간에 따른 옷차림 안내와, 비·눈일 때 추가 안내
- 💨 **풍속 안내**: 풍속(km/h)과 함께 `약한 바람`, `다소 강한 바람` 등 단계별 배지
- 🌅 **일출/일몰, 기압**: 검색한 지역의 현지 시간 기준으로 표시
- 🎨 **날씨별 배경색**: 맑음, 흐림, 비, 눈 등에 따라 배경 색상이 부드럽게 전환
- ⏳ **로딩 표시와 오류 안내**: 검색 중 스피너, 잘못된 지역이나 연결 오류 시 안내 메시지
- 🏠 **제목 클릭 시 첫 화면으로 이동**
- 📱 **반응형 레이아웃**: 데스크탑, 태블릿, 모바일 화면에 맞춰 배치가 바뀜
- ✨ **스크롤 효과**: 태블릿 이상에서 5일 예보가 스크롤에 따라 흐릿했다가 선명해짐

### 차별성 
- **한국어 사용자 중심** : 검색, 지역 및 국가 이름, 날씨 설명까지 한글로 처리
- **다양한 날씨 정보** : 기온, 날씨 아이콘, 습도, 풍속 뿐만 아니라 옷차림, 바람 세기, 일출, 일몰, 기압 등 다양한 정보 제공
- **다양한 검색 방법** : 현 위치 버튼, 한글 및 영문 검색, 최근 검색 기록으로 다양한 검색 방법을 제공
- **5일 예보** : 검색한 지역의 현지 날짜를 기준으로 5일간의 날씨 예보 제공
- **상황별 오류 안내** : 401(API 키 오류), 404(지역명 없음), 그 외의 오류를 종류에 따라 다른 안내 화면을 제공 

## 🛠️ Tech Stack

- ⚛️ **React 19.1.0** – UI 라이브러리 
- ⚡ **Vite** – 빌드 도구 및 개발 서버 
- 📜 **JavaScript (ES6+)**  
- 🧱 **HTML5** 
- 🎨 **CSS3** 
- 🌐 **OpenWeatherMap API** – 현재 날씨, 5일 예보, Geocoding
- 📍 **Geolocation API** – 브라우저 기반 현재 위치 좌표 획득
- 🅱️ **Bootstrap / Bootstrap Icons**
- ▲ **Vercel** – 배포

## 📋 Prerequisites

- 📦 Node.js 
- 🔧 npm 
- 🔑 API 키 [OpenWeatherMap](https://openweathermap.org/api)

## 🚀 Installation

1. **📥 저장소 Clone**
   ```bash
   git clone https://github.com/2026OSS-Team14-Weather/weather-improved.git
   cd weather-improved
   ```

2. **📦 의존성 설치**
   ```bash
   npm install
   ```

3. **⚙️ 환경 변수 설정**
   프로젝트 root에 `.env` 파일을 만들고 OpenWeatherMap API 키를 입력합니다.
   ```
   VITE_API_KEY=your_openweathermap_api_key_here
   ```

4. **▶️ 개발 서버 실행**
   ```bash
   npm run dev
   ```

5. **🌐 브라우저에서 확인**
   `http://localhost:5173`로 접속합니다.

## 🔑 API Key Setup

1. 🌐 [OpenWeatherMap](https://openweathermap.org/api) 접속
2. 📝 무료 계정 가입
3. 🔑 API 키 발급
4. ⚙️ 위의 `.env` 파일에 키를 추가

## 📜 Available Scripts

- `npm run dev` - 🚀 개발 서버 실행
- `npm run build` - 📦 배포용 빌드
- `npm run preview` - 👀 빌드 결과 미리보기

## 🎯 Usage

1. 🔍 검색창에 지역 이름(한글 또는 영문)을 입력하고 Enter 또는 검색 버튼을 누릅니다.
2. 📍 `현 위치` 버튼을 누르면 현재 위치의 날씨를 볼 수 있습니다.
3. 🕘 `최근 검색`의 지역명을 누르면 다시 검색하고, `기록 삭제`로 한 번에 지우거나 `X` 버튼을 눌러 개별 삭제를 할 수 있습니다.
4. 📅 아래로 스크롤하면 5일 예보를 볼 수 있습니다.
5. 🏠 상단의 `Weather App` 제목을 누르면 첫 화면으로 돌아갑니다.

## 🌈 Weather Icons

- ☀️ Clear sky (day/night)
- ☁️ Clouds
- 🌦️ Drizzle
- 🌧️ Rain
- ❄️ Snow
- 🌫️ Mist/Fog

## ⚠️ Error Handling

- ❌ 존재하지 않는 지역명(404) 혹은 API 키 오류(401) 안내
- 🔍 빈 검색어 입력 시 안내
- 📍 위치 권한이 거부되었거나 위치를 가져올 수 없을 때 안내
- ⚡ 네트워크 오류 시 안내 메시지

## 👥 팀원별 담당 기능

### 심지섭
- 오류 안내
- 현재 날씨
- 첫 검색 화면
- 상단 검색 바
- 옷차림 추천
- 추가 날씨 정보(일출, 일몰, 기압)
- 5일 예보 스크롤 효과

### 안재용
- 최근 검색 기록
- 5일 예보
- 좌표 기반 검색
- 검색 및 지역명 한글화
- 풍속, 체감온도, 날씨 상태 표시
- 로딩 화면
- 메인 화면 이동

## 📄 License
- 원본 오픈소스 : [Praneeth Medicharla](https://github.com/Praneeth860/Weather-App-reactjs-js)
이 프로젝트는 [MIT License]로 공개된 오픈소스입니다.

## 🙏 Acknowledgments

- 🌐 날씨 데이터: [OpenWeatherMap](https://openweathermap.org/)
- 🧱 UI 컴포넌트와 아이콘: [Bootstrap]
- 🎥 이 프로젝트는 [GreatStack YouTube 채널](https://www.youtube.com/@GreatStackDev)의 날씨 앱 튜토리얼을 기반으로 한 원본 프로젝트 [Praneeth860/Weather-App-reactjs-js](https://github.com/Praneeth860/Weather-App-reactjs-js)를 개선한 것입니다.

---

**⚠️ Note**: API 키는 외부에 공개되지 않도록 관리하세요. `.env` 파일은 `.gitignore`에 포함되어 있습니다.

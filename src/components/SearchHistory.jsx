import "./SearchHistory.css";

export default function SearchHistory({ searchHistory, onSearch, onClear, onDelete }) {
  return (
    <div className="search-history">
      <p>최근 검색</p>

      {searchHistory.map((city) => (
        <div className="btn-group" key={`${city.lat},${city.lon}`}>
          <button
            className="btn btn-light btn-sm"
            onClick={() => onSearch(null, city.lat, city.lon, city.koreanName)}
          >
            {city.koreanName}
          </button>

          <button
            className="btn btn-light btn-sm history-delete-btn"
            onClick={() => onDelete(city)}
            aria-label={`${city.koreanName} 검색 기록 삭제`}
          >
            <i className="bi bi-x-lg"></i>
          </button>
        </div>
      ))}

      {searchHistory.length > 0 && (  // 검색 기록이 있을 때만 버튼 표시
        <button
          className="btn btn-danger btn-sm"
          type="button"
          onClick={onClear}
        >
          <i className="bi bi-trash me-2"></i>기록 삭제
        </button>
      )
      }
    </div>
  );
}
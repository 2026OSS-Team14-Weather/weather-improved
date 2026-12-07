import "./SearchHistory.css";

export default function SearchHistory({ searchHistory, onSearch, onClear }) {
  return (
    <div className="search-history">
      <p>최근 검색</p>

      {searchHistory.map(city => (    // 각 도시를 버튼으로 만듦
        <button key={city} className="btn btn-light btn-sm" type="button" onClick={() => onSearch(city)}>{city}</button>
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
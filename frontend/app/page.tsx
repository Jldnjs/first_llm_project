"use client";

import { useState } from "react";

export default function Home() {
  const [ticker, setTicker] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!ticker) return alert("종목 코드를 입력하세요!");

    setLoading(true);
    try {
      const res = await fetch(`http://127.0.0.1:8000/watchlist`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        }, body: JSON.stringify({ ticker: ticker })
      });
      if (!res.ok) throw new Error("검색 실패");

      const data = await res.json();
      setResult(data);
    } catch (err) {
      alert("종목을 찾을 수 없거나 서버가 꺼져 있습니다.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{
      display: "flex", flexDirection: "column", alignItems: "center",
      padding: "100px", minHeight: "100vh", backgroundColor: "#f0f2f5", color: "#333"
    }}>
      <h1 style={{ fontSize: "2.5rem", marginBottom: "20px" }}>📈 주식 인사이트 트래커</h1>

      <div style={{ marginBottom: "30px" }}>
        <input
          type="text"
          value={ticker}
          onChange={(e) => setTicker(e.target.value)}
          placeholder="예: AAPL, TSLA, 005930.KS"
          style={{
            padding: "12px 20px", fontSize: "1rem", borderRadius: "5px",
            border: "1px solid #ccc", width: "300px", marginRight: "10px"
          }}
        />
        <button
          onClick={handleSearch}
          style={{
            padding: "12px 25px", fontSize: "1rem", borderRadius: "5px",
            backgroundColor: "#0070f3", color: "white", border: "none", cursor: "pointer"
          }}
        >
          {loading ? "검색 중..." : "검색"}
        </button>
      </div>

      {result && (
        <div style={{
          backgroundColor: "white", padding: "30px", borderRadius: "10px",
          boxShadow: "0 4px 6px rgba(0,0,0,0.1)", width: "100%", maxWidth: "500px"
        }}>
          <h2 style={{ borderBottom: "2px solid #eee", paddingBottom: "10px" }}>
            {result.company_name} ({result.ticker})
          </h2>
          <p style={{ fontSize: "1.2rem" }}>
            현재가: <span style={{ fontWeight: "bold", color: "#e91e63" }}>
              {result.current_price} {result.currency}
            </span>
          </p>
          <div style={{
            marginTop: "20px", padding: "15px", backgroundColor: "#eef9ff",
            borderRadius: "5px", borderLeft: "5px solid #0070f3"
          }}>
            <p><strong>🤖 AI 한줄평:</strong></p>
            <p>{result.ai_insight}</p>
          </div>
        </div>
      )}
    </main>
  );
}
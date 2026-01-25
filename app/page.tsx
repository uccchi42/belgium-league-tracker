'use client'; // ReactのHooks（useState等）を使うための宣言

import React, { useState, useEffect } from 'react';

// 1. チーム名日本語辞書
const teamsJP: { [key: string]: string } = {
  "Royal Antwerp": "ロイヤル・アントワープ", "Antwerp": "ロイヤル・アントワープ",
  "Sint-Truidense": "シント＝トロイデン", "Genk": "ヘンク",
  "Anderlecht": "アンデルレヒト", "Club Brugge KV": "クラブ・ブルッヘ",
  "Gent": "ヘント", "KAA Gent": "ヘント", "Union St. Gilloise": "ユニオンSG",
  "Cercle Brugge": "セルクル・ブルッヘ", "Mechelen": "メヘレン",
  "Standard Liege": "スタンダール・リエージュ", "Westerlo": "ウェステルロー",
  "Charleroi": "シャルルロワ", "Kortrijk": "コルトレイク",
  "OH Leuven": "OHルーヴェン", "Eupen": "オイペン", "Beerschot": "ベールスホット",
  "Dender": "デンデル", "RWD Molenbeek": "RWDM"
};

export default function Home() {
  // 2. 状態（State）の定義
  const [matches, setMatches] = useState<any[]>([]);
  const [searchWord, setSearchWord] = useState('');
  const [loading, setLoading] = useState(true);
  const [openDetails, setOpenDetails] = useState<{ [key: number]: boolean }>({});

  const API_KEY = "2d70872c6d6c984921b77010754f9584"; 

  const translate = (name: string) => teamsJP[name] || name;

  // 3. APIデータ取得（副作用：useEffect）
  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const res = await fetch(`https://v3.football.api-sports.io/fixtures?league=144&season=2024`, {
          headers: {
            "x-rapidapi-key": API_KEY,
            "x-rapidapi-host": "v3.football.api-sports.io"
          }
        });
        const data = await res.json();
        setMatches(data.response || []);
        setLoading(false);
      } catch (e) {
        console.error("Fetch error:", e);
        setLoading(false);
      }
    };
    fetchMatches();
  }, []);

  // 4. 検索フィルタリング
  const filteredMatches = matches.filter(m =>
    translate(m.teams.home.name).includes(searchWord) ||
    translate(m.teams.away.name).includes(searchWord)
  );

  return (
    <main style={{ backgroundColor: '#0c0c0c', minHeight: '100vh', color: 'white', padding: '20px', fontFamily: 'sans-serif' }}>
      <h1 style={{ color: '#ffd700', borderBottom: '4px solid #e30613', paddingBottom: '10px', textAlign: 'center' }}>
       Belgium LEAGUE
      </h1>

      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <input
          type="text"
          placeholder="チーム名で検索（例：アントワープ）"
          value={searchWord}
          onChange={(e) => setSearchWord(e.target.value)}
          style={{ width: '100%', maxWidth: '400px', padding: '15px', borderRadius: '10px', border: '2px solid #ffd700', background: '#1a1a1a', color: 'white', outline: 'none' }}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {loading ? <p>データを読み込み中...</p> : filteredMatches.map((m, index) => (
          <div key={index} style={{ background: 'white', color: '#1a1a1a', width: '100%', maxWidth: '500px', marginBottom: '20px', borderRadius: '15px', padding: '20px', boxShadow: '0 8px 16px rgba(0,0,0,0.3)' }}>
            <div style={{ fontSize: '12px', color: '#666', textAlign: 'center', marginBottom: '10px' }}>
              {new Date(m.fixture.date).toLocaleDateString('ja-JP')}
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ width: '35%', textAlign: 'center', fontWeight: 'bold' }}>{translate(m.teams.home.name)}</div>
              <div style={{ fontSize: '28px', fontWeight: '900', background: '#000', color: '#ffd700', padding: '5px 15px', borderRadius: '8px' }}>
                {m.goals.home} - {m.goals.away}
              </div>
              <div style={{ width: '35%', textAlign: 'center', fontWeight: 'bold' }}>{translate(m.teams.away.name)}</div>
            </div>

            {openDetails[index] && (
              <div style={{ background: '#f1f1f1', padding: '15px', borderRadius: '8px', fontSize: '13px', marginTop: '10px', borderLeft: '5px solid #e30613' }}>
                📍 <strong>スタジアム:</strong> {m.fixture.venue.name}<br />
                🏙️ <strong>都市:</strong> {m.fixture.venue.city}
              </div>
            )}

            <button 
              onClick={() => setOpenDetails(prev => ({ ...prev, [index]: !prev[index] }))}
              style={{ width: '100%', padding: '10px', background: '#e30613', color: '#fff', border: 'none', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' }}
            >
              {openDetails[index] ? '詳細を閉じる' : '詳細を表示'}
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}
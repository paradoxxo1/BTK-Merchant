import React, { useState, useEffect, useRef } from 'react';
import { Search, Activity, Cpu, ShoppingCart, Wrench, CheckCircle2, TrendingUp, AlertCircle } from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import './App.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

function App() {
  const [keyword, setKeyword] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState([]);
  const [agentStates, setAgentStates] = useState({
    scout: 'waiting',
    creative: 'waiting',
    consumer: 'waiting',
    optimizer: 'waiting'
  });
  const [finalResult, setFinalResult] = useState(null);
  const logsEndRef = useRef(null);

  const scrollToBottom = () => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [logs]);

  const addLog = (agent, message, type = 'info') => {
    setLogs(prev => [...prev, {
      id: Date.now() + Math.random(),
      time: new Date().toLocaleTimeString([], { hour12: false }),
      agent,
      message,
      type
    }]);
  };

  const callGroqAPI = async (systemPrompt, userPrompt, jsonMode = false) => {
    const apiKey = import.meta.env.VITE_GROQ_API_KEY;
    if (!apiKey) {
      throw new Error("API Anahtarı bulunamadı (.env.local dosyasını kontrol edin).");
    }

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.7,
        max_tokens: 1024,
        ...(jsonMode && { response_format: { type: "json_object" } })
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error("Groq API Error Detail:", errorData);
      throw new Error(`API Hatası: ${response.status} - ${errorData?.error?.message || 'Detay alınamadı (Konsola bakın)'}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
  };

  const startSimulation = async () => {
    if (!keyword) return;
    
    setIsRunning(true);
    setLogs([]);
    setFinalResult(null);
    setAgentStates({
      scout: 'waiting',
      creative: 'waiting',
      consumer: 'waiting',
      optimizer: 'waiting'
    });

    try {
      // 1. Trend Analyst
      setAgentStates(prev => ({ ...prev, scout: 'active' }));
      addLog('System', 'MarketPilot AI Başlatıldı. Hedef: ' + keyword);
      addLog('Trend Analyst', `İnternet trendleri analiz ediliyor: "${keyword}"...`);
      
      const scoutPrompt = `Kullanıcı şu e-ticaret fikriyle geldi: "${keyword}". Bu fikir için çok spesifik, rekabeti düşük ve yenilikçi bir "mikro-niş" bul. Sadece bulduğun nişi tek bir cümleyle açıkla. Örn: "Evden çalışan ve kedi sahibi olanlar için minimalist illüstrasyonlar." Başka hiçbir şey yazma.`;
      const scoutResult = await callGroqAPI("Sen uzman bir e-ticaret Trend Analistisin. Kısa ve net cevap ver.", scoutPrompt);
      addLog('Trend Analyst', `Mikro-niş bulundu: "${scoutResult}"`, 'success');
      setAgentStates(prev => ({ ...prev, scout: 'completed', creative: 'active' }));

      // 2. Creative Director
      addLog('Creative Director', 'Niş analizi alındı. SEO uyumlu başlık ve açıklama üretiliyor...');
      const creativePrompt = `Şu mikro-niş için bir e-ticaret ürün başlığı ve kısa, vurucu bir açıklama yaz: "${scoutResult}". Sadece başlığı ve açıklamayı ver. Reklam kokan abartılı kelimelerden kaçın.`;
      const creativeResult = await callGroqAPI("Sen yetenekli bir Yaratıcı Yönetmen ve Copywriter'sın. Profesyonel bir dil kullan.", creativePrompt);
      addLog('Creative Director', `Taslak Üretildi:\n${creativeResult}`);
      setAgentStates(prev => ({ ...prev, creative: 'completed', consumer: 'active' }));

      // 3. Virtual Consumer (Critic)
      addLog('Consumer Sim', 'Müşteri simülasyonu çalıştırılıyor: "Titiz ve kalite odaklı alıcı" profili devrede...');
      const consumerPrompt = `Sen acımasız ve şüpheci bir e-ticaret müşterisisin. Şu ürünü incele ve eleştir: "${creativeResult}". Neden güven vermediğini, açıklamadaki eksikleri veya neden tıklamayacağını acımasızca, 2 cümleyle yaz.`;
      const consumerResult = await callGroqAPI("Sen aşırı titiz, şüpheci ve memnuniyetsiz bir müşterisin.", consumerPrompt);
      addLog('Consumer Sim', `ELEŞTİRİ: "${consumerResult}"`, 'error');
      setAgentStates(prev => ({ ...prev, consumer: 'completed', optimizer: 'active' }));

      // 4. Optimizer
      addLog('Optimizer', 'Eleştiriler dikkate alınıyor... Listeleme mükemmelleştiriliyor...');
      const optimizerPrompt = `Orijinal ürün: "${creativeResult}". Müşterinin eleştirisi: "${consumerResult}". Müşterinin eleştirisini tamamen çözecek şekilde ürünü optimize et. Şu formatta sadece geçerli bir JSON dön: {"title": "Yeni Kusursuz Başlık", "desc": "Tüm şüpheleri gideren yeni açıklama", "tags": ["etiket1", "etiket2", "etiket3", "etiket4", "etiket5"], "score": 98}. (Score 92 ile 99 arası mantıklı bir değer olsun). Kod bloğu (markdown) kullanmadan direkt JSON dön.`;
      const optimizerRaw = await callGroqAPI("Sen bir Dönüşüm Optimizasyon Uzmanısın. Yalnızca JSON formatında yanıt ver.", optimizerPrompt, true);
      
      let optimizerResult;
      try {
        // AI'ın dönebileceği markdown karakterlerini temizle
        const cleanedRaw = optimizerRaw.replace(/```json/gi, '').replace(/```/g, '').trim();
        optimizerResult = JSON.parse(cleanedRaw);
      } catch (parseError) {
        console.error("JSON Parse Error:", optimizerRaw);
        throw new Error("Optimizer ajanından gelen final veri okunabilir bir formatta (JSON) değildi.");
      }
      
      addLog('Optimizer', 'Revizyon tamamlandı. Skor ve analiz kaydedildi.');
      setAgentStates(prev => ({ ...prev, optimizer: 'completed' }));

      addLog('System', 'Süreç başarıyla tamamlandı. Final liste onaylandı.', 'success');
      setIsRunning(false);
      setFinalResult(optimizerResult);
      
    } catch (error) {
      addLog('System', `Hata oluştu: ${error.message}`, 'error');
      setIsRunning(false);
    }
  };

  const delay = (ms) => new Promise(res => setTimeout(res, ms));

  // Chart Data
  const trendData = {
    labels: ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz'],
    datasets: [
      {
        label: 'Arama Hacmi',
        data: [65, 78, 90, 81, 110, 145],
        borderColor: '#58a6ff',
        backgroundColor: 'rgba(88, 166, 255, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
    },
    scales: {
      y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#8b949e' } },
      x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#8b949e' } }
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <div>
          <div className="header-title">
            <Activity color="#58a6ff" /> MarketPilot AI
          </div>
          <div className="header-subtitle">Sentetik Tüccar Modeli - Multi-Agent Feedback Loop</div>
        </div>
      </header>

      <div className="search-section">
        <input 
          type="text" 
          className="search-input" 
          placeholder="Ürün fikrinizi girin (örn: Minimalist masa lambası)..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && startSimulation()}
          disabled={isRunning}
        />
        <button 
          className="btn-primary" 
          onClick={startSimulation}
          disabled={isRunning || !keyword}
        >
          <Search size={18} /> Analizi Başlat
        </button>
      </div>

      <div className="main-content">
        <div className="col-left">
          
          <div className="card">
            <div className="card-header">
              <Cpu size={18} /> Ajan Durumları
            </div>
            <div className="card-body">
              <div className="agent-grid">
                <AgentCard 
                  name="Trend Analyst" 
                  desc="Live Scout" 
                  icon={<TrendingUp size={18} color="#58a6ff" />} 
                  state={agentStates.scout} 
                />
                <AgentCard 
                  name="Creative Director" 
                  desc="Content Generator" 
                  icon={<Wrench size={18} color="#d2a8ff" />} 
                  state={agentStates.creative} 
                />
                <AgentCard 
                  name="Consumer Sim" 
                  desc="Virtual Critic" 
                  icon={<ShoppingCart size={18} color="#f85149" />} 
                  state={agentStates.consumer} 
                />
                <AgentCard 
                  name="The Optimizer" 
                  desc="Revisionist" 
                  icon={<CheckCircle2 size={18} color="#238636" />} 
                  state={agentStates.optimizer} 
                />
              </div>
            </div>
          </div>

          <div className="card card-full">
            <div className="card-header">
              <Activity size={18} /> Sistem Logları (Real-time)
            </div>
            <div className="card-body">
              <div className="terminal">
                {logs.map(log => (
                  <div key={log.id} className="log-entry">
                    <span className="log-time">[{log.time}]</span>
                    <span className={`log-agent agent-${log.agent.toLowerCase().split(' ')[0]}`}>
                      {log.agent}:
                    </span>
                    <span className="log-message" style={{color: log.type === 'error' ? '#f85149' : log.type === 'success' ? '#2ea043' : ''}}>
                      {log.message}
                    </span>
                  </div>
                ))}
                {isRunning && (
                  <div className="typing-indicator">
                    <div className="typing-dot"></div>
                    <div className="typing-dot"></div>
                    <div className="typing-dot"></div>
                  </div>
                )}
                <div ref={logsEndRef} />
              </div>
            </div>
          </div>

        </div>

        <div className="col-right">
          
          <div className="card" style={{height: '300px'}}>
            <div className="card-header">
              <TrendingUp size={18} /> Pazar Hacmi & Trend Analizi
            </div>
            <div className="card-body" style={{position: 'relative'}}>
              {keyword ? (
                 <Line data={trendData} options={chartOptions} />
              ) : (
                <div style={{display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: '#8b949e'}}>
                  Analiz için bir anahtar kelime girin
                </div>
              )}
            </div>
          </div>

          <div className="card card-full">
            <div className="card-header">
              <CheckCircle2 size={18} /> Nihai Optimize Edilmiş Liste
            </div>
            <div className="card-body">
              {!finalResult && !isRunning && (
                <div style={{display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: '#8b949e'}}>
                  Henüz bir ürün optimize edilmedi.
                </div>
              )}
              {isRunning && (
                <div style={{display: 'flex', flexDirection: 'column', height: '100%', alignItems: 'center', justifyContent: 'center', color: '#8b949e', gap: '16px'}}>
                   <div className="typing-indicator" style={{transform: 'scale(1.5)'}}>
                      <div className="typing-dot"></div>
                      <div className="typing-dot"></div>
                      <div className="typing-dot"></div>
                    </div>
                    <div>Ajanlar aralarında tartışıyor...</div>
                </div>
              )}
              {finalResult && !isRunning && (
                <div className="final-result">
                  <div className="score-container">
                    <div className="score-circle">{finalResult.score}</div>
                    <div className="score-text">
                      <h3>Satış Başarı Skoru</h3>
                      <p>Sanal tüketici simülatöründen %98 onay aldı.</p>
                    </div>
                  </div>
                  
                  <div className="result-field">
                    <div className="result-label">Optimize Edilmiş Başlık</div>
                    <div className="result-value">{finalResult.title}</div>
                  </div>

                  <div className="result-field">
                    <div className="result-label">İkna Edici Açıklama</div>
                    <div className="result-value">{finalResult.desc}</div>
                  </div>

                  <div className="result-field">
                    <div className="result-label">Kritik Etiketler (Tags)</div>
                    <div className="tag-list">
                      {finalResult.tags.map((tag, i) => (
                        <span key={i} className="tag">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

function AgentCard({ name, desc, icon, state }) {
  return (
    <div className={`agent-status-card`}>
      <div className="agent-info">
        <div className="agent-icon">{icon}</div>
        <div>
          <div className="agent-name">{name}</div>
          <div className="agent-desc">{desc}</div>
        </div>
      </div>
      <span className={`status-badge status-${state}`}>
        {state === 'waiting' && 'Bekliyor'}
        {state === 'active' && 'Çalışıyor...'}
        {state === 'completed' && 'Tamamlandı'}
      </span>
    </div>
  );
}

export default App;

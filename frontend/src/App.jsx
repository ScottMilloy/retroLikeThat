import React, { useState, useEffect } from 'react';

function App() {
  // State for live Python/Pi backend stats
  const [stats, setStats] = useState({
    cpu_usage: '0%',
    ram_usage: '0%',
    temp: '0°C',
    uptime: 'Loading...'
  });

  // Simulate or fetch data from your Python backend
  useEffect(() => {
    // Replace with your actual Python API endpoint (e.g., 'http://<PI_IP>:5000/api/stats')
    const fetchStats = async () => {
      try {
        // const res = await fetch('http://localhost:5000/api/stats');
        // const data = await res.json();
        // setStats(data);
        
        // Mock data for initial setup:
        setStats({
          cpu_usage: `${Math.floor(Math.random() * 30) + 5}%`,
          ram_usage: '42%',
          temp: `${Math.floor(Math.random() * 10) + 40}°C`,
          uptime: '4 days, 12:34'
        });
      } catch (err) {
        console.error("Error connecting to Python backend:", err);
      }
    };

    fetchStats();
    const interval = setInterval(fetchStats, 3000); // Poll every 3s
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      
      {/* HEADER */}
      <header style={{ textAlign: 'center', marginBottom: '40px' }} className="nes-container is-dark with-title">
        <h1 className="title">MAIN_MENU.EXE</h1>
        <p style={{ fontSize: '12px' }}>Welcome to the Terminal. Press START to play.</p>
      </header>

      {/* TWO COLUMN LAYOUT */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
        
        {/* LEFT COLUMN: BIO & LIVE STATS */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* ABOUT / BIO SECTION */}
          <section className="nes-container is-dark with-title">
            <h3 className="title">ABOUT_ME</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              {/* Retro Pixel Avatar Placeholder */}
              <i className="nes-icon octopus is-large"></i>
              <p style={{ fontSize: '11px', lineHeight: '1.6' }}>
                Computer Systems & Wireless Specialist. Building hyper-focused embedded environments, 
                tinkering with alternative architectures, and spinning up localized nodes. 
              </p>
            </div>
          </section>

          {/* LIVE STATS FROM PI */}
          <section className="nes-container is-dark with-title">
            <h3 className="title">NODE_STATUS</h3>
            <div style={{ fontSize: '11px' }}>
              <p><span className="nes-text is-success">CPU:</span> {stats.cpu_usage}</p>
              <progress className="nes-progress is-success" value={parseFloat(stats.cpu_usage)} max="100"></progress>
              
              <p><span className="nes-text is-primary">RAM:</span> {stats.ram_usage}</p>
              <progress className="nes-progress is-primary" value={42} max="100"></progress>
              
              <p><span className="nes-text is-error">TEMP:</span> {stats.temp}</p>
              <p><span className="nes-text is-warning">UPTIME:</span> {stats.uptime}</p>
            </div>
          </section>

        </div>

        {/* RIGHT COLUMN: PROJECTS & GAMES */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* PROJECTS SHOWCASE */}
          <section className="nes-container is-dark with-title">
            <h3 className="title">PROJECTS</h3>
            <div className="lists" style={{ fontSize: '11px' }}>
              <ul className="nes-list is-disc">
                <li style={{ marginBottom: '15px' }}>
                  <span className="nes-text is-warning">[Node-Mesh]</span> Proximity tracking node arrays using lightweight orchestration.
                </li>
                <li style={{ marginBottom: '15px' }}>
                  <span className="nes-text is-warning">[RF-Telemetry]</span> Custom antenna configurations for localized transceiver grids.
                </li>
                <li>
                  <span className="nes-text is-warning">[Retro-Web]</span> Building lightweight, 90s-inspired static interfaces.
                </li>
              </ul>
            </div>
          </section>

          {/* GAMES MENU */}
          <section className="nes-container is-dark with-title">
            <h3 className="title">GAMES_MENU</h3>
            <p style={{ fontSize: '11px' }}>Select an operation:</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button type="button" className="nes-btn is-primary" onClick={() => alert('Launching Wasteland RPG...')}>
                [1] RUN WASTELAND_RPG
              </button>
              <button type="button" className="nes-btn is-success" onClick={() => alert('Launching Pocket_Monsters...')}>
                [2] RUN MONSTER_COLLECTOR
              </button>
              <button type="button" className="nes-btn is-disabled" disabled>
                [3] MULTIPLAYER (OFFLINE)
              </button>
            </div>
          </section>

        </div>

      </div>

      {/* FOOTER */}
      <footer style={{ marginTop: '40px', textAlign: 'center', fontSize: '10px' }}>
        <p>System secure. Powered by React & Python Backend.</p>
        <i className="nes-logo"></i>
      </footer>

    </div>
  );
}

export default App;

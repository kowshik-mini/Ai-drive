import React, { useState } from 'react';
import Home from './components/Home';
import AgricultureData from './components/AgricultureData';
import WeatherData from './components/WeatherData';
import './App.css';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('chat');

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`app ${darkMode ? 'dark-mode' : 'light-mode'}`}>
      {/* Company Header - visible in both modes */}
      <div className={`company-header ${darkMode ? 'dark' : 'light'}`}>
        <div className="company-name">ORBIT EDUTECH PVT LTD</div>
      </div>
      
      <div className="app-container">
        {/* Navigation - visible in both modes */}
        <div className={`navigation ${darkMode ? 'dark' : 'light'}`}>
          <button 
            onClick={() => setActiveTab('chat')} 
            className={`nav-button ${activeTab === 'chat' ? 'active' : ''} ${darkMode ? 'dark' : 'light'}`}
          >
            AI Assistant
          </button>
          <button 
            onClick={() => setActiveTab('agriculture')} 
            className={`nav-button ${activeTab === 'agriculture' ? 'active' : ''} ${darkMode ? 'dark' : 'light'}`}
          >
            Crop Data
          </button>
          <button 
            onClick={() => setActiveTab('weather')} 
            className={`nav-button ${activeTab === 'weather' ? 'active' : ''} ${darkMode ? 'dark' : 'light'}`}
          >
            Weather Info
          </button>
          <button 
            onClick={toggleDarkMode} 
            className={`theme-toggle ${darkMode ? 'dark' : 'light'}`}
          >
            {darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>

        {/* Content Area - visible in both modes */}
        <div className={`content-area ${darkMode ? 'dark' : 'light'}`}>
          {activeTab === 'chat' && <Home darkMode={darkMode} />}
          {activeTab === 'agriculture' && <AgricultureData darkMode={darkMode} />}
          {activeTab === 'weather' && <WeatherData darkMode={darkMode} />}
        </div>
      </div>
    </div>
  );
}

export default App;
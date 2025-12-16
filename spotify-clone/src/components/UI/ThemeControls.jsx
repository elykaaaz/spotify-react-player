// src/components/UI/ThemeControls.jsx
import React from 'react';


function ThemeControls({ currentTheme, setCurrentTheme }) {
    const handleThemeChange = (theme) => {
        setCurrentTheme(theme);
    };

    return (
        <div className="sidebar-theme-controls">
            <h3>Сменить тему вручную:</h3>
            <button 
                id="themeNightBtn" 
                className={`theme-btn ${currentTheme === 'night' ? 'active' : ''}`} 
                onClick={() => handleThemeChange('night')}
            >
                Ночь
            </button>
            <button 
                id="themeMorningBtn" 
                className={`theme-btn ${currentTheme === 'morning' ? 'active' : ''}`} 
                onClick={() => handleThemeChange('morning')}
            >
                Утро
            </button>
            <button 
                id="themeDayBtn" 
                className={`theme-btn ${currentTheme === 'day' ? 'active' : ''}`} 
                onClick={() => handleThemeChange('day')}
            >
                День
            </button>
        </div>
    );
}

export default ThemeControls;
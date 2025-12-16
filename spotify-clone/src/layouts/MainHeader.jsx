// src/layouts/MainHeader.jsx
import React from 'react';

function MainHeader() {
    return (
        <header className="main-header">
            <div className="search-bar">
                <i className="fas fa-search"></i>
                {/* Для React, всегда используем value/onChange или defaultValue */}
                <input type="text" placeholder="Поиск треков, альбомов, исполнителей, подкаст" defaultValue="" />
            </div>
            <div className="header-actions">
                <i className="fas fa-bell"></i>
                <i className="fas fa-user-circle"></i>
            </div>
        </header>
    );
}

export default MainHeader;
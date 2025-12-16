// src/layouts/Sidebar.jsx
import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import ThemeControls from '../components/UI/ThemeControls';

function Sidebar({ currentTheme, setCurrentTheme }) {
    return (
        <aside className="sidebar">
            <div className="logo">Music</div>
            
            <nav className="main-nav">
                {/* Используем NavLink для автоматического активного состояния */}
                <NavLink to="/" className={({ isActive }) => "nav-item" + (isActive ? " active" : "")} id="goToHomeBtn">
                    <i className="fas fa-home"></i> <span>Главная</span>
                </NavLink>
                <NavLink to="/navigator" className={({ isActive }) => "nav-item" + (isActive ? " active" : "")}>
                    <i className="fas fa-compass"></i> <span>Навигатор</span>
                </NavLink>
                <NavLink to="/library" className={({ isActive }) => "nav-item" + (isActive ? " active" : "")}>
                    <i className="fas fa-book"></i> <span>Библиотека</span>
                </NavLink>
                <NavLink to="/subscription" className={({ isActive }) => "nav-item" + (isActive ? " active" : "")}>
                    <i className="fas fa-calendar-check"></i> <span>Подписка</span>
                </NavLink>
            </nav>
            
            <button className="add-new-btn"><i className="fas fa-plus"></i> <span>Новый</span></button>
            
            {/* Компонент для управления темой */}
            <ThemeControls currentTheme={currentTheme} setCurrentTheme={setCurrentTheme} />

            <div className="sidebar-section">
                <h3>Понравившаяся музыка</h3>
                <Link to="/liked-songs" className="nav-item" id="goToLikedSongsBtn">
                    <i className="fas fa-heart"></i> <span>Создан автоматически</span>
                </Link>
            </div>
            <div className="sidebar-section">
                <h3>Сохраненные выпуски</h3>
                <p>Создан автоматически</p>
            </div>
        </aside>
    );
}

export default Sidebar;
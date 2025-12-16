// src/components/MixCard.jsx
import React from 'react';

function MixCard({ title, subtitle, imgUrl, specialText }) {
    return (
        <div className="mix-card">
            {specialText ? (
                <div className="special-text">{specialText}</div>
            ) : (
                <img src={imgUrl} alt={title} />
            )}
            <h4 className="title">{title}</h4>
            <p className="subtitle">{subtitle}</p>
        </div>
    );
}

export default MixCard;
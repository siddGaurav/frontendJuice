import React from "react";
import "./Card.css";

const CardResuable = ({ children, className = "", onClick }) => {
    return (
        <div
            className={`custom-card ${className}`}
            onClick={onClick}
        >
            {children}
        </div>
    );
};

export default CardResuable;

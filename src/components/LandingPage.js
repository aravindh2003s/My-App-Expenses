import React from 'react';

export const LandingPage = ({ onEnter }) => {
    return (
        <div className="landing-content">
            <img
                src="/assets/app-icon.png"
                alt="App Icon"
                className="app-logo-large"
            />
            <h1>Expenses Calculator</h1>
            <p>Simple & Smart Financial Tracking</p>

            <button className="enter-btn" onClick={onEnter}>
                <span className="arrow"></span>
                Start
            </button>
        </div>
    );
};

import React from 'react';

interface LandingPageProps {
    onEnter: () => void;
}

export const LandingPage = ({ onEnter }: LandingPageProps) => {
    return (
        <div className="text-center flex flex-col items-center justify-center p-8 bg-white/90 backdrop-blur-md rounded-2xl shadow-xl max-w-md w-full mx-4 border border-white/40 transform transition-transform duration-300 hover:scale-[1.02]">
            <img
                src="/assets/app-icon.png"
                alt="App Icon"
                className="w-32 h-32 mb-6 drop-shadow-md rounded-2xl"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Expense Tracker</h1>
            <p className="text-gray-500 mb-8 font-medium">Simple & Smart Financial Tracking</p>

            <button 
                className="group relative inline-flex items-center justify-center px-8 py-3 font-bold text-white bg-primary rounded-full overflow-hidden shadow-lg transition-transform hover:-translate-y-1 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-primary/50"
                onClick={onEnter}
            >
                <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-white rounded-full group-hover:w-56 group-hover:h-56 opacity-10"></span>
                <span className="relative">Start Tracking</span>
                <svg className="relative w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </button>
        </div>
    );
};

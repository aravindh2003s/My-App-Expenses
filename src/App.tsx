import React, { useState } from 'react';
import { Header } from './components/Header';
import { Balance } from './components/Balance';
import { IncomeExpenses } from './components/IncomeExpenses';
import { TransactionList } from './components/TransactionList';
import { AddTransaction } from './components/AddTransaction';
import { Stats } from './components/Stats';
import { CashFlowAnalytics } from './components/CashFlowAnalytics';
import { LandingPage } from './components/LandingPage';
import { GlobalProvider } from './context/GlobalState';

function App() {
  const [showLanding, setShowLanding] = useState(true);

  const handleEnterApp = () => {
    const landing = document.querySelector('.landing-page');
    if (landing) {
      landing.classList.remove('opacity-100', 'visible');
      landing.classList.add('opacity-0', 'invisible');
      setTimeout(() => setShowLanding(false), 500);
    } else {
      setShowLanding(false);
    }
  };

  return (
    <GlobalProvider>
      <div className='flex justify-center p-5 min-h-screen'>

        {showLanding && (
          <div className="landing-page fixed inset-0 w-full h-screen bg-secondary flex items-center justify-center z-[1000] transition-all duration-500 opacity-100 visible">
            <LandingPage onEnter={handleEnterApp} />
          </div>
        )}

        <div className="w-full max-w-[500px] md:max-w-[1200px] mx-auto md:grid md:grid-cols-2 md:gap-[30px] md:items-start">

          {/* Left Column: Form & Key Stats */}
          <div className="col-start-1">
            <div className="card-glass">
              <Header />
              <Balance />
              <IncomeExpenses />
            </div>

            <div className="card-glass">
              <AddTransaction />
            </div>

            <div className="card-glass">
              <Stats />
            </div>
          </div>

          {/* Right Column: Analytics & History */}
          <div className="col-start-2">
            <div className="card-glass">
              <CashFlowAnalytics />
            </div>

            <div className="card-glass">
              <TransactionList />
            </div>
          </div>

        </div>
      </div>
    </GlobalProvider>
  );
}

export default App;

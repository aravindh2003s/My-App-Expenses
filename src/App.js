import React, { useState, useEffect } from 'react';
import './App.css';
import { Header } from './components/Header';
import { Balance } from './components/Balance';
import { IncomeExpenses } from './components/IncomeExpenses';
import { TransactionList } from './components/TransactionList';
import { AddTransaction } from './components/AddTransaction';
import { Stats } from './components/Stats';
import { CashFlowAnalytics } from './components/CashFlowAnalytics';

import { LandingPage } from './components/LandingPage';

function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [transactions, setTransactions] = useState(() => {
    const localData = localStorage.getItem('transactions');
    return localData ? JSON.parse(localData) : [];
  });

  const handleEnterApp = () => {
    // Start animation, then remove landing after timeout
    const landing = document.querySelector('.landing-page');
    if (landing) {
      landing.classList.remove('visible');
      setTimeout(() => setShowLanding(false), 500); // Wait for fadeOut
    } else {
      setShowLanding(false);
    }
  };

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(transaction => transaction.id !== id));
  }

  const addTransaction = (transaction) => {
    setTransactions([transaction, ...transactions]);
  }

  const markAsReceived = (id) => {
    // 1. Find the transaction
    const original = transactions.find(t => t.id === id);
    if (!original) return;

    // 2. Create a new "Repayment" transaction
    const repayment = {
      id: Math.floor(Math.random() * 100000000),
      text: `Received from: ${original.text}`,
      amount: Math.abs(original.amount), // Add money back
      date: new Date().toISOString().slice(0, 10),
      category: 'income',
      type: 'income',
      isRepayment: true
    };

    // 3. Mark original as completed
    const updatedTransactions = transactions.map(t =>
      t.id === id ? { ...t, status: 'completed' } : t
    );

    setTransactions([repayment, ...updatedTransactions]);
  }

  const clearAllTransactions = () => {
    if (window.confirm("Are you sure you want to delete all history? This cannot be undone.")) {
      setTransactions([]);
    }
  }

  return (
    <div className='App'>

      {showLanding && (
        <div className="landing-page visible">
          <LandingPage onEnter={handleEnterApp} />
        </div>
      )}

      <div className="container">

        {/* Left Column: Form & Key Stats */}
        <div className="section-left">
          <div className="card-glass">
            <Header />
            <Balance transactions={transactions} />
            <IncomeExpenses transactions={transactions} />
          </div>

          <div className="card-glass">
            <AddTransaction addTransaction={addTransaction} />
          </div>

          <div className="card-glass">
            <Stats transactions={transactions} />
          </div>
        </div>

        {/* Right Column: Analytics & History */}
        <div className="section-right">
          <div className="card-glass">
            <CashFlowAnalytics transactions={transactions} />
          </div>

          <div className="card-glass">
            <TransactionList transactions={transactions} deleteTransaction={deleteTransaction} markAsReceived={markAsReceived} clearAllTransactions={clearAllTransactions} />
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;

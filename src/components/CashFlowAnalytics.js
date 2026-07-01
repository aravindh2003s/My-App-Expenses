import React from 'react';
import { formatCurrency } from '../utils/dateUtils';

export const CashFlowAnalytics = ({ transactions }) => {
    // 1. Calculate Totals
    const income = transactions
        .filter(t => t.amount > 0)
        .reduce((sum, t) => sum + t.amount, 0);

    const fixedExpenses = Math.abs(transactions
        .filter(t => t.amount < 0 && t.category === 'fixed')
        .reduce((sum, t) => sum + t.amount, 0));

    const variableExpenses = Math.abs(transactions
        .filter(t => t.amount < 0 && (t.category === 'variable' || !t.category)) // Default legacy to variable
        .reduce((sum, t) => sum + t.amount, 0));

    const savings = Math.abs(transactions
        .filter(t => t.amount < 0 && t.category === 'savings')
        .reduce((sum, t) => sum + t.amount, 0));

    // For receivables, we track the money 'lent' (outflow from wallet) AND NOT YET RECEIVED (completed)
    const receivablesOut = Math.abs(transactions
        .filter(t => t.amount < 0 && t.category === 'receivable' && t.status !== 'completed')
        .reduce((sum, t) => sum + t.amount, 0));

    const pendingReceivablesList = transactions
        .filter(t => t.category === 'receivable' && t.amount < 0 && t.status !== 'completed')
        .map(t => ({ name: t.text, amount: Math.abs(t.amount) }));

    const totalOutflow = fixedExpenses + variableExpenses + savings + receivablesOut;
    const availableBalance = income - totalOutflow;
    const monthlySurplus = income - (fixedExpenses + variableExpenses);

    // Insights Logic
    const insights = [];
    if (availableBalance < 0) insights.push("⚠️ Critical: You are in a negative cash flow state.");
    if (receivablesOut > income * 0.2) insights.push("⚠️ High amount locked in receivables. Follow up on collections.");
    if (variableExpenses > fixedExpenses) insights.push("💡 Variable expenses are higher than fixed. Check for impulse spending.");
    if (savings < income * 0.1 && income > 0) insights.push("💡 Consider increasing savings to at least 10% of income.");
    if (availableBalance > 0) insights.push("✅ Healthy available balance!");

    return (
        <div className="analytics-container" style={{ borderTop: 'none', marginTop: 0, paddingTop: 0 }}>
            <h3 style={{ marginTop: 0 }}>Cash Flow Analytics</h3>

            {/* Flowchart Visual */}
            <div className="flowchart">
                <div className="node root">
                    <div className="label">Total Income</div>
                    <div className="value">{formatCurrency(income)}</div>
                </div>

                <div className="connector">
                    <div className="line-down"></div>
                    <div className="line-horizontal"></div>
                </div>

                <div className="branches">
                    <div className="branch">
                        <div className="line-up"></div>
                        <div className="node leaf fixed">
                            <div className="label">Fixed Exp</div>
                            <div className="value">{formatCurrency(fixedExpenses)}</div>
                        </div>
                    </div>
                    <div className="branch">
                        <div className="line-up"></div>
                        <div className="node leaf variable">
                            <div className="label">Variable Exp</div>
                            <div className="value">{formatCurrency(variableExpenses)}</div>
                        </div>
                    </div>
                    <div className="branch">
                        <div className="line-up"></div>
                        <div className="node leaf savings">
                            <div className="label">Savings</div>
                            <div className="value">{formatCurrency(savings)}</div>
                        </div>
                    </div>
                    <div className="branch">
                        <div className="line-up"></div>
                        <div className="node leaf receivable">
                            <div className="label">Receivables</div>
                            <div className="value">{formatCurrency(receivablesOut)}</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Drill Down Blocks */}
            <div className="impact-section">
                <div className="impact-card">
                    <h4>Pending Receivables</h4>
                    <ul className="simple-list">
                        {pendingReceivablesList.length > 0 ? pendingReceivablesList.map((item, idx) => (
                            <li key={idx}>{item.name}: {formatCurrency(item.amount)}</li>
                        )) : <li>No pending receivables</li>}
                    </ul>
                    <small>Cash locked here reduces your available balance.</small>
                </div>

                <div className="impact-card">
                    <h4>Net Flows</h4>
                    <div className="flow-row">
                        <span>Available Balance:</span>
                        <span className={availableBalance >= 0 ? 'money plus' : 'money minus'}>{formatCurrency(availableBalance)}</span>
                    </div>
                    <div className="flow-row">
                        <span>Monthly Surplus (Inc - Exp):</span>
                        <span className={monthlySurplus >= 0 ? 'money plus' : 'money minus'}>{formatCurrency(monthlySurplus)}</span>
                    </div>
                </div>
            </div>

            <div className="insights-section">
                <h4>Insights & Suggestions</h4>
                <ul>
                    {insights.map((insight, idx) => <li key={idx}>{insight}</li>)}
                </ul>
            </div>
        </div>
    );
};

import React from 'react';
import { getWeekSpending, getMonthSpending, formatCurrency } from '../utils/dateUtils';

export const Stats = ({ transactions }) => {
    // We treat transactions with negative amounts as expenses
    const expenses = transactions.map(t => ({
        ...t,
        type: t.amount < 0 ? 'expense' : 'income',
        amount: Math.abs(t.amount) // Utility expects positive numbers for sum usually, or we adjust util
    }));

    // Wait, my utils expected 'expense' type and positive amounts? 
    // Let's check utils. 
    // Utils: t.type === 'expense'. 
    // And sum + Number(t.amount).

    // So if I store expenses as negative numbers in `transactions` (which is standard for balance)
    // I need to adapt the data for the utils.

    const weekSpending = getWeekSpending(expenses);
    const monthSpending = getMonthSpending(expenses);

    return (
        <div className="stats-container">
            <div>
                <h4>Weekly Spending</h4>
                <p>{formatCurrency(weekSpending)}</p>
            </div>
            <div>
                <h4>Monthly Spending</h4>
                <p>{formatCurrency(monthSpending)}</p>
            </div>
        </div>
    )
}

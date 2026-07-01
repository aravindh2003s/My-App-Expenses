import React from 'react';
import { formatCurrency } from '../utils/dateUtils';

export const IncomeExpenses = ({ transactions }) => {
    const amounts = transactions.map(transaction => Number(transaction.amount));

    const income = amounts
        .filter(item => item > 0)
        .reduce((acc, item) => acc + item, 0)
        .toFixed(2);

    const expense = (
        amounts.filter(item => item < 0).reduce((acc, item) => acc + item, 0) *
        -1
    ).toFixed(2);

    return (
        <div className="inc-exp-container">
            <div>
                <h4>Income</h4>
                <p className="money plus">{formatCurrency(income)}</p>
            </div>
            <div>
                <h4>Expense</h4>
                <p className="money minus">{formatCurrency(expense)}</p>
            </div>
        </div>
    )
}

import React, { useContext } from 'react';
import { getWeekSpending, getMonthSpending, formatCurrency } from '../utils/dateUtils';
import { GlobalContext } from '../context/GlobalState';

export const Stats = () => {
    const { transactions } = useContext(GlobalContext);
    const expenses = transactions.map(t => ({
        ...t,
        type: t.amount < 0 ? 'expense' : 'income',
        amount: Math.abs(t.amount) 
    }));

    const weekSpending = getWeekSpending(expenses as any);
    const monthSpending = getMonthSpending(expenses as any);

    return (
        <div className="flex gap-4">
            <div className="flex-1 text-center bg-white p-3 rounded-lg shadow-sm border border-gray-100">
                <h4 className="m-0 text-xs font-semibold text-gray-500 uppercase">Weekly Spending</h4>
                <p className="text-lg font-bold text-gray-800 mt-1">{formatCurrency(weekSpending)}</p>
            </div>
            <div className="flex-1 text-center bg-white p-3 rounded-lg shadow-sm border border-gray-100">
                <h4 className="m-0 text-xs font-semibold text-gray-500 uppercase">Monthly Spending</h4>
                <p className="text-lg font-bold text-gray-800 mt-1">{formatCurrency(monthSpending)}</p>
            </div>
        </div>
    )
}

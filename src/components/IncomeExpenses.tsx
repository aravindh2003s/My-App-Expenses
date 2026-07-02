import React, { useContext } from 'react';
import { formatCurrency } from '../utils/dateUtils';
import { GlobalContext } from '../context/GlobalState';

export const IncomeExpenses = () => {
    const { transactions } = useContext(GlobalContext);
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
        <div className="flex gap-4 mb-5 mt-4">
            <div className="flex-1 text-center bg-white p-4 rounded-xl shadow-md border border-gray-100">
                <h4 className="m-0 uppercase text-xs text-gray-500 font-semibold">Income</h4>
                <p className="text-xl font-bold text-green-500 mt-1">{formatCurrency(Number(income))}</p>
            </div>
            <div className="flex-1 text-center bg-white p-4 rounded-xl shadow-md border border-gray-100">
                <h4 className="m-0 uppercase text-xs text-gray-500 font-semibold">Expense</h4>
                <p className="text-xl font-bold text-red-500 mt-1">{formatCurrency(Number(expense))}</p>
            </div>
        </div>
    )
}

import React, { useContext } from 'react';
import { formatCurrency } from '../utils/dateUtils';
import { GlobalContext } from '../context/GlobalState';

export const Balance = () => {
    const { transactions } = useContext(GlobalContext);
    const amounts = transactions.map(transaction => Number(transaction.amount)); // Ensure amount is number
    const total = amounts.reduce((acc, item) => acc + item, 0).toFixed(2);

    return (
        <div className="text-center">
            <h4 className="m-0 uppercase text-sm text-gray-500 font-semibold">Your Balance</h4>
            <h1 className="text-4xl font-bold text-gray-800 my-2">{formatCurrency(Number(total))}</h1>
        </div>
    )
}

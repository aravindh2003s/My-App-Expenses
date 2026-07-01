import React from 'react';
import { formatCurrency } from '../utils/dateUtils';

export const Balance = ({ transactions }) => {
    const amounts = transactions.map(transaction => Number(transaction.amount)); // Ensure amount is number
    const total = amounts.reduce((acc, item) => acc + item, 0).toFixed(2);

    return (
        <>
            <h4>Your Balance</h4>
            <h1>{formatCurrency(total)}</h1>
        </>
    )
}

import React from 'react';
import { formatCurrency } from '../utils/dateUtils';

export const TransactionList = ({ transactions, deleteTransaction, markAsReceived, clearAllTransactions }) => {
    return (
        <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #eee', marginBottom: '20px' }}>
                <h3 style={{ border: 'none', margin: 0, padding: 0 }}>History</h3>
                {transactions.length > 0 && (
                    <button
                        onClick={clearAllTransactions}
                        style={{
                            backgroundColor: '#e74c3c',
                            color: 'white',
                            border: 'none',
                            padding: '5px 10px',
                            borderRadius: '5px',
                            cursor: 'pointer',
                            fontSize: '0.8rem'
                        }}
                    >
                        Clear History
                    </button>
                )}
            </div>
            <ul className="list">
                {transactions.map(transaction => {
                    let className = 'plus';
                    if (transaction.category === 'receivable') {
                        className = 'receivable';
                    } else if (transaction.amount < 0) {
                        className = 'minus';
                    }

                    return (
                        <li key={transaction.id} className={className} style={{ flexWrap: 'wrap' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                                <span>{transaction.text}</span>
                                <span>{formatCurrency(Math.abs(transaction.amount))}</span>
                            </div>

                            <div style={{ fontSize: '0.8em', color: '#777', width: '100%', display: 'flex', alignItems: 'center', marginTop: '5px' }}>
                                {transaction.date}
                                {transaction.category && <span style={{ marginLeft: '10px', fontStyle: 'italic' }}>({transaction.category})</span>}
                                {transaction.category === 'receivable' && transaction.status !== 'completed' && (
                                    <button
                                        onClick={() => markAsReceived(transaction.id)}
                                        className="received-btn"
                                        style={{ marginLeft: 'auto', marginRight: '30px' }}
                                    >
                                        Mark Received
                                    </button>
                                )}
                                {transaction.status === 'completed' && <span style={{ marginLeft: 'auto', marginRight: '30px', color: 'green', fontWeight: 'bold' }}>✓ Received</span>}
                            </div>
                            <button onClick={() => deleteTransaction(transaction.id)} className="delete-btn">x</button>
                        </li>
                    )
                })}
            </ul>
        </>
    )
}

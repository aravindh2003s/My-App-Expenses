import React, { useContext } from 'react';
import { formatCurrency } from '../utils/dateUtils';
import { GlobalContext } from '../context/GlobalState';

export const TransactionList = () => {
    const { transactions, deleteTransaction, markAsReceived, clearAllTransactions } = useContext(GlobalContext);
    return (
        <>
            <div className="flex justify-between items-center border-b border-gray-300 pb-2 mb-4">
                <h3 className="font-bold text-gray-700 m-0">History</h3>
                {transactions.length > 0 && (
                    <button
                        onClick={clearAllTransactions}
                        className="bg-red-500 text-white border-none py-1 px-3 rounded hover:bg-red-600 cursor-pointer text-sm transition"
                    >
                        Clear History
                    </button>
                )}
            </div>
            <ul className="list-none p-0 m-0">
                {transactions.map(transaction => {
                    let borderClass = 'border-green-500';
                    if (transaction.category === 'receivable') {
                        borderClass = 'border-orange-400';
                    } else if (transaction.amount < 0) {
                        borderClass = 'border-red-500';
                    }

                    return (
                        <li key={transaction.id} className={`bg-white shadow-sm flex flex-col p-3 mb-2 rounded relative group border-r-4 ${borderClass}`}>
                            <div className="flex justify-between items-center w-full text-gray-700 font-semibold">
                                <span>{transaction.text}</span>
                                <span>{formatCurrency(Math.abs(transaction.amount))}</span>
                            </div>

                            <div className="text-xs text-gray-400 flex items-center mt-2 w-full">
                                {transaction.date}
                                {transaction.category && <span className="ml-2 italic">({transaction.category})</span>}
                                {transaction.category === 'receivable' && transaction.status !== 'completed' && (
                                    <button
                                        onClick={() => markAsReceived(transaction.id)}
                                        className="ml-auto mr-6 bg-green-500 text-white border-none py-1 px-2 rounded cursor-pointer transition hover:bg-green-600"
                                    >
                                        Mark Received
                                    </button>
                                )}
                                {transaction.status === 'completed' && <span className="ml-auto mr-6 text-green-500 font-bold">✓ Received</span>}
                            </div>
                            
                            {/* Delete button (shows on hover) */}
                            <button 
                                onClick={() => deleteTransaction(transaction.id)} 
                                className="absolute right-[-10px] top-1/2 transform -translate-y-1/2 bg-red-500 text-white border-none rounded-sm px-2 py-1 opacity-0 group-hover:opacity-100 group-hover:right-0 transition-all cursor-pointer shadow-md"
                            >
                                x
                            </button>
                        </li>
                    )
                })}
            </ul>
        </>
    )
}

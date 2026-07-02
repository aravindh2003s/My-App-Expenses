import React, { useState, useContext, FormEvent } from 'react';
import { GlobalContext } from '../context/GlobalState';

export const AddTransaction = () => {
    const { addTransaction } = useContext(GlobalContext);
    const [text, setText] = useState('');
    const [amount, setAmount] = useState<number | string>(0);
    const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
    const [category, setCategory] = useState('variable'); 

    const onSubmit = (e: FormEvent) => {
        e.preventDefault();

        let finalAmount = +amount;
        let type = 'expense';

        if (category === 'income') {
            finalAmount = Math.abs(finalAmount);
            type = 'income';
        } else if (category === 'receivable') {
            finalAmount = -Math.abs(finalAmount); 
            type = 'receivable';
        } else {
            finalAmount = -Math.abs(finalAmount);
            type = 'expense';
        }

        const newTransaction = {
            id: Math.floor(Math.random() * 100000000),
            text,
            amount: finalAmount,
            date,
            category,
            type
        }

        addTransaction(newTransaction);
        setText('');
        setAmount(0);
        setCategory('variable');
    }

    return (
        <>
            <h3 className="border-b border-gray-300 pb-2 mb-4 font-bold text-gray-700">Add new transaction</h3>
            <form onSubmit={onSubmit}>
                <div className="mb-4">
                    <label className="block text-gray-700 font-semibold mb-2" htmlFor="category">Type</label>
                    <select className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary" value={category} onChange={(e) => setCategory(e.target.value)}>
                        <option value="income">Income</option>
                        <option value="fixed">Fixed Expense</option>
                        <option value="variable">Variable Expense</option>
                        <option value="savings">Savings / Investments</option>
                        <option value="receivable">Lent (Pending Receivable)</option>
                    </select>
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 font-semibold mb-2" htmlFor="text">{category === 'receivable' ? 'Person Name' : 'Notes/Description'}</label>
                    <input className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary" type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder={category === 'receivable' ? "Enter person name..." : "Enter notes..."} />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 font-semibold mb-2" htmlFor="amount">Amount (Positive)</label>
                    <input className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0" min="0" step="0.01" />
                </div>
                <div className="mb-5">
                    <label className="block text-gray-700 font-semibold mb-2" htmlFor="date">Date</label>
                    <input className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
                </div>
                <button className="w-full bg-primary text-white p-3 rounded font-bold hover:bg-[#8571ec] transition duration-200">Add Transaction</button>
            </form>
        </>
    )
}

import React, { useState } from 'react';

export const AddTransaction = ({ addTransaction }) => {
    const [text, setText] = useState('');
    const [amount, setAmount] = useState(0);
    const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
    const [category, setCategory] = useState('variable'); // Default to variable expense

    const onSubmit = e => {
        e.preventDefault();

        let finalAmount = +amount;
        let type = 'expense';

        // Logic to set sign and type based on category
        if (category === 'income') {
            finalAmount = Math.abs(finalAmount);
            type = 'income';
        } else if (category === 'receivable') {
            finalAmount = -Math.abs(finalAmount); // Money leaving wallet
            type = 'receivable';
        } else {
            // Expenses and Savings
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
            <h3>Add new transaction</h3>
            <form onSubmit={onSubmit}>
                <div className="form-control">
                    <label htmlFor="category">Type</label>
                    <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ width: '100%', padding: '10px', fontSize: '16px', border: '1px solid #dedede', borderRadius: '2px', marginBottom: '10px', backgroundColor: 'white' }}>
                        <option value="income">Income</option>
                        <option value="fixed">Fixed Expense</option>
                        <option value="variable">Variable Expense</option>
                        <option value="savings">Savings / Investments</option>
                        <option value="receivable">Lent (Pending Receivable)</option>
                    </select>
                </div>
                <div className="form-control">
                    <label htmlFor="text">{category === 'receivable' ? 'Person Name' : 'Notes/Description'}</label>
                    <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder={category === 'receivable' ? "Enter person name..." : "Enter notes..."} />
                </div>
                <div className="form-control">
                    <label htmlFor="amount">Amount (Positive)</label>
                    <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0" min="0" step="0.01" />
                </div>
                <div className="form-control">
                    <label htmlFor="date">Date</label>
                    <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
                </div>
                <button className="btn">Add Transaction</button>
            </form>
        </>
    )
}

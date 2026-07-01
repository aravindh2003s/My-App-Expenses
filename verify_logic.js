
// Mock of App.js logic

let transactions = [];

function setTransactions(newTransactions) {
    transactions = newTransactions;
}

const addTransaction = (transaction) => {
    setTransactions([transaction, ...transactions]);
}

const markAsReceived = (id) => {
    // 1. Find the transaction
    const original = transactions.find(t => t.id === id);
    if (!original) {
        console.log("Transaction not found");
        return;
    }

    // 2. Create a new "Repayment" transaction
    const repayment = {
        id: Math.floor(Math.random() * 100000000),
        text: `Received from: ${original.text}`,
        amount: Math.abs(original.amount), // Add money back
        date: new Date().toISOString().slice(0, 10),
        category: 'income',
        type: 'income',
        isRepayment: true
    };

    // 3. Mark original as completed
    const updatedTransactions = transactions.map(t =>
        t.id === id ? { ...t, status: 'completed' } : t
    );

    setTransactions([repayment, ...updatedTransactions]);
}

const calculateBalance = () => {
    const amounts = transactions.map(transaction => Number(transaction.amount));
    return amounts.reduce((acc, item) => acc + item, 0).toFixed(2);
}

// Test Steps
console.log("Initial Balance: " + calculateBalance());

console.log("Adding Lent Transaction -100");
const lentTx = {
    id: 1,
    text: "Lent to Bob",
    amount: -100,
    category: "receivable",
    type: "receivable"
};
addTransaction(lentTx);
console.log("Balance after lending: " + calculateBalance());

console.log("Marking as Received");
markAsReceived(1);
console.log("Balance after receiving: " + calculateBalance());
console.log("Transactions:", JSON.stringify(transactions, null, 2));

if (calculateBalance() === "0.00") {
    console.log("SUCCESS: Balance is back to 0.00");
} else {
    console.log("FAILURE: Balance is " + calculateBalance());
}

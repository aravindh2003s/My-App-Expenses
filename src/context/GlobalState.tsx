import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { collection, getDocs, addDoc, deleteDoc, doc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';

export interface Transaction {
  id: number;
  text: string;
  amount: number;
  date: string;
  category: string;
  type: string;
  status?: string;
  isRepayment?: boolean;
}

interface GlobalContextType {
  transactions: Transaction[];
  deleteTransaction: (id: number) => void;
  addTransaction: (transaction: Transaction) => void;
  markAsReceived: (id: number) => void;
  clearAllTransactions: () => void;
}

// Create Context
export const GlobalContext = createContext<GlobalContextType>({
  transactions: [],
  deleteTransaction: () => {},
  addTransaction: () => {},
  markAsReceived: () => {},
  clearAllTransactions: () => {}
});

// Provider Component
export const GlobalProvider = ({ children }: { children: ReactNode }) => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const transactionsCollectionRef = collection(db, 'transactions');

  // Load from Firebase
  useEffect(() => {
    const getTransactions = async () => {
      try {
        const data = await getDocs(transactionsCollectionRef);
        setTransactions(data.docs.map((doc) => doc.data() as Transaction));
      } catch (error) {
        console.error("Error fetching transactions: ", error);
      }
    };
    getTransactions();
  }, []);

  // Actions
  const deleteTransaction = async (id: number) => {
    try {
      const transactionDoc = doc(db, 'transactions', id.toString());
      await deleteDoc(transactionDoc);
      setTransactions(transactions.filter(transaction => transaction.id !== id));
    } catch (error) {
      console.error("Error deleting transaction: ", error);
    }
  };

  const addTransaction = async (transaction: Transaction) => {
    try {
      await setDoc(doc(db, 'transactions', transaction.id.toString()), transaction);
      setTransactions([transaction, ...transactions]);
    } catch (error) {
      console.error("Error adding transaction: ", error);
    }
  };

  const markAsReceived = async (id: number) => {
    // 1. Find the transaction
    const original = transactions.find(t => t.id === id);
    if (!original) return;

    // 2. Create a new "Repayment" transaction
    const repayment: Transaction = {
      id: Math.floor(Math.random() * 100000000),
      text: `Received from: ${original.text}`,
      amount: Math.abs(original.amount),
      date: new Date().toISOString().slice(0, 10),
      category: 'income',
      type: 'income',
      isRepayment: true
    };

    try {
      // Add repayment
      await setDoc(doc(db, 'transactions', repayment.id.toString()), repayment);
      
      // Update original
      const updatedOriginal = { ...original, status: 'completed' };
      await setDoc(doc(db, 'transactions', id.toString()), updatedOriginal);

      // Update state
      const updatedTransactions = transactions.map(t =>
        t.id === id ? updatedOriginal : t
      );
      setTransactions([repayment, ...updatedTransactions]);
    } catch (error) {
      console.error("Error updating transaction: ", error);
    }
  };

  const clearAllTransactions = async () => {
    if (window.confirm("Are you sure you want to delete all history? This cannot be undone.")) {
      try {
        // In a real app you'd batch delete or loop, for now we just clear local state for simplicity, 
        // but let's do a loop over local docs to delete them from firestore.
        for (const t of transactions) {
           await deleteDoc(doc(db, 'transactions', t.id.toString()));
        }
        setTransactions([]);
      } catch (error) {
        console.error("Error clearing transactions: ", error);
      }
    }
  };

  return (
    <GlobalContext.Provider value={{
      transactions,
      deleteTransaction,
      addTransaction,
      markAsReceived,
      clearAllTransactions
    }}>
      {children}
    </GlobalContext.Provider>
  );
};

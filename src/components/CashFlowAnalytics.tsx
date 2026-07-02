import React, { useContext } from 'react';
import { formatCurrency } from '../utils/dateUtils';
import { GlobalContext } from '../context/GlobalState';

export const CashFlowAnalytics = () => {
    const { transactions } = useContext(GlobalContext);
    const income = transactions.filter(t => t.amount > 0).reduce((sum, t) => sum + t.amount, 0);
    const fixedExpenses = Math.abs(transactions.filter(t => t.amount < 0 && t.category === 'fixed').reduce((sum, t) => sum + t.amount, 0));
    const variableExpenses = Math.abs(transactions.filter(t => t.amount < 0 && (t.category === 'variable' || !t.category)).reduce((sum, t) => sum + t.amount, 0));
    const savings = Math.abs(transactions.filter(t => t.amount < 0 && t.category === 'savings').reduce((sum, t) => sum + t.amount, 0));
    const receivablesOut = Math.abs(transactions.filter(t => t.amount < 0 && t.category === 'receivable' && t.status !== 'completed').reduce((sum, t) => sum + t.amount, 0));

    const pendingReceivablesList = transactions.filter(t => t.category === 'receivable' && t.amount < 0 && t.status !== 'completed').map(t => ({ name: t.text, amount: Math.abs(t.amount) }));

    const totalOutflow = fixedExpenses + variableExpenses + savings + receivablesOut;
    const availableBalance = income - totalOutflow;
    const monthlySurplus = income - (fixedExpenses + variableExpenses);

    const insights: string[] = [];
    if (availableBalance < 0) insights.push("⚠️ Critical: You are in a negative cash flow state.");
    if (receivablesOut > income * 0.2) insights.push("⚠️ High amount locked in receivables. Follow up on collections.");
    if (variableExpenses > fixedExpenses) insights.push("💡 Variable expenses are higher than fixed. Check for impulse spending.");
    if (savings < income * 0.1 && income > 0) insights.push("💡 Consider increasing savings to at least 10% of income.");
    if (availableBalance > 0) insights.push("✅ Healthy available balance!");

    return (
        <div className="mt-0">
            <h3 className="font-bold text-gray-700 mb-4 pb-2 border-b border-gray-300">Cash Flow Analytics</h3>

            <div className="flex flex-col items-center mb-6">
                <div className="bg-green-100 border border-green-300 rounded-lg p-3 w-40 text-center mb-2">
                    <div className="text-xs font-bold text-green-700 uppercase">Total Income</div>
                    <div className="text-lg font-bold text-green-800">{formatCurrency(income)}</div>
                </div>

                <div className="w-px h-6 bg-gray-300"></div>
                <div className="w-full max-w-sm border-t border-gray-300 h-px relative">
                    <div className="absolute top-0 left-[12.5%] w-px h-4 bg-gray-300"></div>
                    <div className="absolute top-0 left-[37.5%] w-px h-4 bg-gray-300"></div>
                    <div className="absolute top-0 left-[62.5%] w-px h-4 bg-gray-300"></div>
                    <div className="absolute top-0 left-[87.5%] w-px h-4 bg-gray-300"></div>
                </div>

                <div className="flex justify-between w-full max-w-sm mt-4 text-center px-2">
                    <div className="bg-red-100 border border-red-300 rounded p-2 flex-1 mx-1">
                        <div className="text-[10px] font-bold text-red-700 uppercase leading-tight mb-1">Fixed Exp</div>
                        <div className="text-sm font-bold text-red-800">{formatCurrency(fixedExpenses)}</div>
                    </div>
                    <div className="bg-orange-100 border border-orange-300 rounded p-2 flex-1 mx-1">
                        <div className="text-[10px] font-bold text-orange-700 uppercase leading-tight mb-1">Var Exp</div>
                        <div className="text-sm font-bold text-orange-800">{formatCurrency(variableExpenses)}</div>
                    </div>
                    <div className="bg-blue-100 border border-blue-300 rounded p-2 flex-1 mx-1">
                        <div className="text-[10px] font-bold text-blue-700 uppercase leading-tight mb-1">Savings</div>
                        <div className="text-sm font-bold text-blue-800">{formatCurrency(savings)}</div>
                    </div>
                    <div className="bg-purple-100 border border-purple-300 rounded p-2 flex-1 mx-1">
                        <div className="text-[10px] font-bold text-purple-700 uppercase leading-tight mb-1">Lent</div>
                        <div className="text-sm font-bold text-purple-800">{formatCurrency(receivablesOut)}</div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                    <h4 className="m-0 mb-3 text-sm font-bold text-gray-700 border-b border-gray-200 pb-2">Pending Receivables</h4>
                    <ul className="list-none p-0 m-0 text-sm">
                        {pendingReceivablesList.length > 0 ? pendingReceivablesList.map((item, idx) => (
                            <li key={idx} className="flex justify-between mb-1 py-1 border-b border-gray-100 last:border-0 text-gray-600">
                                <span>{item.name}</span>
                                <span className="font-semibold text-gray-800">{formatCurrency(item.amount)}</span>
                            </li>
                        )) : <li className="text-gray-500 italic py-2">No pending receivables</li>}
                    </ul>
                    <small className="block mt-2 text-[10px] text-gray-400">Cash locked here reduces available balance.</small>
                </div>

                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                    <h4 className="m-0 mb-3 text-sm font-bold text-gray-700 border-b border-gray-200 pb-2">Net Flows</h4>
                    <div className="flex justify-between mb-2 text-sm text-gray-600">
                        <span>Available Balance:</span>
                        <span className={`font-bold ${availableBalance >= 0 ? 'text-green-600' : 'text-red-600'}`}>{formatCurrency(availableBalance)}</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                        <span>Monthly Surplus:</span>
                        <span className={`font-bold ${monthlySurplus >= 0 ? 'text-green-600' : 'text-red-600'}`}>{formatCurrency(monthlySurplus)}</span>
                    </div>
                </div>
            </div>

            <div className="bg-[#f0f4f8] border border-[#d1e1f0] rounded-lg p-4">
                <h4 className="m-0 mb-3 text-sm font-bold text-[#2b4c6e]">Insights & Suggestions</h4>
                <ul className="list-none p-0 m-0 text-sm">
                    {insights.map((insight, idx) => (
                        <li key={idx} className="mb-2 last:mb-0 text-[#3d5a73] flex items-start">
                            <span className="mr-2 mt-0.5">•</span>
                            <span>{insight}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

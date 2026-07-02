export const getWeekSpending = (transactions: { date: string; type: string; amount: number }[]) => {
    const now = new Date();
    const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()));
    startOfWeek.setHours(0, 0, 0, 0);

    return transactions
        .filter(t => {
            const tDate = new Date(t.date);
            return tDate >= startOfWeek && t.type === 'expense';
        })
        .reduce((sum, t) => sum + Number(t.amount), 0);
};

export const getMonthSpending = (transactions: { date: string; type: string; amount: number }[]) => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    return transactions
        .filter(t => {
            const tDate = new Date(t.date);
            return tDate.getMonth() === currentMonth &&
                tDate.getFullYear() === currentYear &&
                t.type === 'expense';
        })
        .reduce((sum, t) => sum + Number(t.amount), 0);
};

export const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR'
    }).format(amount);
};

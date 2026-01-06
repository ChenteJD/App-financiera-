import React, { useState } from 'react';
import Alert from '../components/ui/Alert';

const Dashboard = ({ balance, goal, budget, transactions, onSetBalance, onSetBudget }) => {
    const goalParams = goal || { name: 'Sin Meta', amount: 0 };
    const remaining = Math.max(0, goalParams.amount - balance);
    const progress = goalParams.amount > 0 ? Math.min(100, (balance / goalParams.amount) * 100) : 0;

    const [isEditing, setIsEditing] = useState(false);
    const [tempBalance, setTempBalance] = useState(balance);

    // Budget Logic
    const [isEditingBudget, setIsEditingBudget] = useState(false);
    const [tempBudget, setTempBudget] = useState(budget);

    // Weekly Expense Logic
    const now = new Date();
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay()); // Sunday as start
    startOfWeek.setHours(0, 0, 0, 0);

    const weeklyExpenses = transactions
        ? transactions
            .filter(t => {
                const tDate = new Date(t.date);
                return t.type === 'expense' && tDate >= startOfWeek;
            })
            .reduce((acc, curr) => acc + Number(curr.cost), 0)
        : 0;

    const budgetProgress = budget > 0 ? Math.min(100, (weeklyExpenses / budget) * 100) : 0;
    const isOverBudget = budget > 0 && weeklyExpenses > budget;

    const handleBalanceSubmit = (e) => {
        e.preventDefault();
        onSetBalance(Number(tempBalance));
        setIsEditing(false);
    };

    const handleBudgetSubmit = (e) => {
        e.preventDefault();
        onSetBudget(Number(tempBudget));
        setIsEditingBudget(false);
    };

    return (
        <div className="p-4 space-y-4">
            {/* Balance Card */}
            <div className="uiverse-card p-6 text-center relative group border-t-4 border-white/30 shadow-primary/20 bg-[#41A632] dark:bg-[#05260A] dark:border-primary-dark">
                <h2 className="!text-white dark:!text-[#DFF2DC] text-sm font-bold uppercase tracking-wide">Saldo Actual</h2>

                {isEditing ? (
                    <form onSubmit={handleBalanceSubmit} className="mt-2 flex justify-center gap-2 items-center">
                        <input
                            type="number"
                            value={tempBalance}
                            onChange={(e) => setTempBalance(e.target.value)}
                            className="uiverse-input text-center font-bold text-lg !text-[#05260A] dark:!text-[#DFF2DC] dark:bg-white/10"
                            style={{ width: '120px', padding: '5px' }}
                            autoFocus
                        />
                        <button type="submit" className="uiverse-button text-xs !bg-white !text-[#41A632]" style={{ padding: '5px 10px' }}>OK</button>
                    </form>
                ) : (
                    <div className="flex justify-center items-center gap-2 mt-2 cursor-pointer" onClick={() => { setTempBalance(balance); setIsEditing(true); }}>
                        <h1 className="text-4xl font-extrabold !text-white dark:!text-[#DFF2DC] tracking-tighter">
                            ${balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </h1>
                        <span className="text-white/50 text-xs">✎</span>
                    </div>
                )}
            </div>

            {/* Goal Card */}
            {goal && (
                <div className="uiverse-card p-5 border-l-4 border-white/50 bg-[#41A632] dark:bg-[#05260A] dark:border-secondary">
                    <div className="flex justify-between items-end mb-2">
                        <h3 className="!text-white dark:!text-[#DFF2DC] font-bold">{goal.name}</h3>
                        <span className="!text-white dark:!text-[#DFF2DC] font-bold text-sm">{Math.round(progress)}%</span>
                    </div>
                    <div className="w-full bg-black/20 dark:bg-gray-700 rounded-full h-2.5 mb-2 shadow-inner border border-white/10">
                        <div
                            className="bg-white dark:bg-primary h-2.5 rounded-full transition-all duration-1000 ease-out shadow-sm"
                            style={{ width: `${progress}%` }}
                        ></div>
                    </div>
                    <p className="text-sm font-semibold !text-white dark:!text-[#DFF2DC]">
                        {remaining > 0
                            ? `Te faltan $${remaining.toLocaleString()} para tu meta.`
                            : "¡Meta alcanzada! 🎉"}
                    </p>
                </div>
            )}

            {/* Budget Card */}
            <div className={`uiverse-card p-5 border-l-4 ${isOverBudget ? 'border-red-200' : 'border-white/50'} bg-[#41A632] dark:bg-[#05260A]`}>
                <div className="flex justify-between items-center mb-2">
                    <h3 className="!text-white dark:!text-[#DFF2DC] font-bold">Presupuesto Semanal</h3>
                    {isEditingBudget ? (
                        <form onSubmit={handleBudgetSubmit} className="flex gap-1 items-center">
                            <input
                                type="number"
                                value={tempBudget}
                                onChange={(e) => setTempBudget(e.target.value)}
                                className="uiverse-input !text-[#05260A] dark:!text-[#DFF2DC] dark:bg-white/10"
                                style={{ width: '80px', padding: '2px 5px', height: '30px' }}
                                autoFocus
                            />
                            <button type="submit" className="text-xs text-white dark:!text-[#DFF2DC] font-bold ml-1">OK</button>
                        </form>
                    ) : (
                        <span onClick={() => { setTempBudget(budget); setIsEditingBudget(true); }} className="text-sm font-bold !text-white dark:!text-[#DFF2DC] cursor-pointer hover:text-white/80 transition-colors">
                            Estándar: ${budget.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ✎
                        </span>
                    )}
                </div>

                <div className="flex justify-between text-xs font-semibold !text-white dark:!text-[#DFF2DC] mb-1">
                    <span>Gastado: ${weeklyExpenses.toLocaleString()}</span>
                    <span>{Math.round(budgetProgress)}%</span>
                </div>

                <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2.5 shadow-inner border border-secondary/20">
                    <div
                        className={`h-2.5 rounded-full transition-all duration-1000 ease-out shadow-sm ${isOverBudget ? 'bg-red-500' : 'bg-primary'}`}
                        style={{ width: `${Math.min(100, budgetProgress)}%` }}
                    ></div>
                </div>
                {isOverBudget && (
                    <div className="mt-4">
                        <Alert
                            variant="destructive"
                            title="Límite Excedido"
                            description={`Has gastado más de tu presupuesto semanal de $${budget.toLocaleString()}.`}
                        />
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;

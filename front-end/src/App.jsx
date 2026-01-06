import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import GoalForm from './components/GoalForm';
import Transactions from './components/Transactions';
import Analysis from './components/Analysis';
import Squares from './components/Squares';
import { getLocalData, setGoal as saveGoal, addTransaction as saveTransaction, updateBalance, saveLocalData } from './utils/storage';
import './uiverse.css';

function App() {
  const [data, setData] = useState({ balance: 0, goal: null, transactions: [], categories: [], budget: 0 });
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // Load initial data
    const localData = getLocalData();
    setData(localData);

    // Load Theme
    const isDark = localStorage.getItem('theme') === 'dark';
    if (isDark) {
      document.documentElement.classList.add('dark');
      setDarkMode(true);
    }
  }, []);

  const toggleTheme = () => {
    if (darkMode) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setDarkMode(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setDarkMode(true);
    }
  };

  const handleSetGoal = (name, amount) => {
    const newData = saveGoal(name, amount);
    setData(newData);
  };

  const handleAddTransaction = (transaction) => {
    const newData = saveTransaction(transaction);
    setData(newData);
  };

  const handleSetBalance = (newBalance) => {
    const newData = updateBalance(newBalance);
    setData(newData);
  };

  const handleSetBudget = (amount) => {
    const newData = { ...data, budget: Number(amount) };
    saveLocalData(newData);
    setData(newData);
  };

  const handleAddCategory = (newCategory) => {
    const currentCategories = data.categories || [];
    if (!currentCategories.includes(newCategory)) {
      const updatedCategories = [...currentCategories, newCategory];
      const newData = { ...data, categories: updatedCategories };
      saveLocalData(newData);
      setData(newData);
    }
  };

  return (
    <div
      className="min-h-screen pb-10 transition-colors duration-300 font-sans relative overflow-hidden"
      style={{
        background: 'linear-gradient(to bottom right, #ffffff, #DFF2DC, #5D8C56, #05260A, #000000)'
      }}
    >

      {/* ReactBits Animated Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Squares
          speed={0.2}
          squareSize={50}
          direction='diagonal'
          borderColor={darkMode ? '#41A632' : '#5D8C56'}
          hoverFillColor='#41A632'
        />
      </div>

      <div className="relative z-10">
        <Header darkMode={darkMode} onToggleTheme={toggleTheme} />
        <main className="container mx-auto max-w-md">
          <Dashboard
            balance={data.balance}
            goal={data.goal}
            budget={data.budget || 0}
            transactions={data.transactions}
            onSetBalance={handleSetBalance}
            onSetBudget={handleSetBudget}
          />
          <GoalForm onSetGoal={handleSetGoal} />
          <Transactions
            transactions={data.transactions}
            categories={data.categories}
            onAddTransaction={handleAddTransaction}
            onAddCategory={handleAddCategory}
          />
          <Analysis transactions={data.transactions} />
        </main>
      </div>
    </div>
  );
}

export default App;

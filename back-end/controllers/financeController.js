const FinanceModel = require('../models/financeModel');

exports.getDashboardData = async (req, res) => {
  try {
    const goalData = await FinanceModel.getGoal();
    const transactionsData = await FinanceModel.getTransactions();
    
    // Process data to calculate balance
    const goal = goalData.Items.find(item => item.id === 'GOAL') || {};
    const transactions = transactionsData.Items || [];
    
    // Simple calculation: Income - Expense
    // Assuming transaction has { cost, type: 'income'/'expense' }
    // User structure says: "Ingresos y Gastos (Nombre y Costo)"
    // We'll assume cost is positive for income, negative for expense, or we store a type.
    // Let's assume we store 'amount' (signed) for simplicity or verify frontend payload.
    
    res.json({ goal, transactions });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error fetching dashboard data' });
  }
};

exports.setGoal = async (req, res) => {
  try {
    const { name, amount } = req.body;
    await FinanceModel.setGoal({ name, amount: Number(amount) });
    res.json({ message: 'Goal updated' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error setting goal' });
  }
};

exports.addTransaction = async (req, res) => {
  try {
    const { name, cost, type } = req.body; // type: 'income' or 'expense'
    await FinanceModel.addTransaction({ name, cost: Number(cost), category: type });
    res.json({ message: 'Transaction added' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error adding transaction' });
  }
};

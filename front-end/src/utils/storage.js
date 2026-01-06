const STORAGE_KEY = 'mi_lana_data';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'; // Simplify for now

export const getLocalData = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  const defaultCategories = ['Comida', 'Transporte', 'Entretenimiento', 'Salud', 'Otros'];
  if (!data) return { balance: 0, goal: null, transactions: [], categories: defaultCategories };
  
  const parsed = JSON.parse(data);
  if (!parsed.categories) parsed.categories = defaultCategories;
  return parsed;
};

export const saveLocalData = (data) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const updateBalance = (amount) => {
  const data = getLocalData();
  data.balance = amount;
  saveLocalData(data);
  return data;
};

export const setGoal = (name, amount) => {
  const data = getLocalData();
  data.goal = { name, amount: Number(amount) };
  saveLocalData(data);
  return data;
};

// Use this to get local server IP if needed, but we'll assume relative or configurable
const getApiUrl = () => {
    // If running on host, we might need the actual IP. 
    // For now, let's assume the user accesses via the same IP/Port or correct configuration.
    // Ideally we use a relative path if served by same origin, but they are separate ports (5173 vs 5000).
    return 'http://localhost:5000/api'; 
    // NOTE: If using --host on mobile, localhost won't work for the phone. 
    // The user needs to set VITE_API_URL to their PC's IP. 
    // We will leave as localhost for now but add a comment.
};

export const syncWithCloud = async () => {
  const data = getLocalData();
  const url = getApiUrl();
  
  try {
    // 1. Push Goal
    if (data.goal) {
      await fetch(`${url}/goal`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data.goal)
      });
    }

    // 2. Push unsynced transactions
    const unsynced = data.transactions.filter(t => !t.synced);
    for (const tx of unsynced) {
      await fetch(`${url}/transaction`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(tx)
      });
      tx.synced = true; // Mark as synced
    }
    
    saveLocalData(data); // Save synced status
    return { success: true, message: 'Sincronización completada' };
  } catch (error) {
    console.error("Sync error:", error);
    return { success: false, message: 'Error al sincronizar. Revisa tu conexión o el servidor.' };
  }
};

export const addCategory = (category) => {
    const data = getLocalData();
    if (!data.categories.includes(category)) {
        data.categories.push(category);
        saveLocalData(data);
    }
    return data;
};

export const addTransaction = (transaction) => {
  const data = getLocalData();
  data.transactions.push({ 
      ...transaction, 
      id: Date.now(), 
      date: new Date().toISOString(),
      synced: false 
  });
  
  if (transaction.type === 'income') {
    data.balance += Number(transaction.cost);
  } else if (transaction.type === 'expense') {
    data.balance -= Number(transaction.cost);
  }
  
  saveLocalData(data);
  return data;
};

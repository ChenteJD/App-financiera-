import React, { useState } from 'react';
import Input from '../components/ui/Input';

const Transactions = ({ transactions, onAddTransaction, categories, onAddCategory }) => {
    const [name, setName] = useState('');
    const [cost, setCost] = useState('');
    const [type, setType] = useState('expense'); // 'income' or 'expense'
    const [category, setCategory] = useState('');

    // Custom category state
    const [isCreatingCategory, setIsCreatingCategory] = useState(false);
    const [newCategoryName, setNewCategoryName] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (name && cost) {
            onAddTransaction({ name, cost: parseFloat(cost), type, category: category || 'Otros' });
            setName('');
            setCost('');
            setCategory('');
            setType('expense'); // Reset to default
        }
    };

    const handleCreateCategory = () => {
        if (newCategoryName.trim()) {
            onAddCategory(newCategoryName.trim());
            setCategory(newCategoryName.trim()); // Select the new category
            setNewCategoryName('');
            setIsCreatingCategory(false);
        }
    };

    const currentCategories = categories || ['Comida', 'Transporte', 'Entretenimiento', 'Salud', 'Otros'];

    return (
        <div className="px-4 pb-20">
            <h3 className="font-bold text-lg !text-[#05260A] dark:!text-[#DFF2DC] mb-3 ml-1">Movimientos</h3>

            {/* Add Transaction Form */}
            <form onSubmit={handleSubmit} className="uiverse-card p-4 mb-6 relative z-10 bg-[#41A632] dark:bg-[#05260A]">
                <div className="flex gap-2 mb-3">
                    <button
                        type="button"
                        onClick={() => setType('expense')}
                        className={`flex-1 py-2 rounded-xl transition-all font-bold text-sm ${type === 'expense'
                            ? 'bg-orange-600 text-white shadow-sm ring-1 ring-orange-600'
                            : 'text-white/60 hover:text-white hover:bg-white/10'
                            }`}
                    >
                        Gasto
                    </button>
                    <button
                        type="button"
                        onClick={() => setType('income')}
                        className={`flex-1 py-2 rounded-lg font-medium text-sm transition ${type === 'income' ? 'bg-white text-[#41A632] shadow-inner font-bold' : 'bg-white/20 text-white hover:bg-white/30'}`}
                    >
                        Ingreso
                    </button>
                </div>

                {type === 'expense' && (
                    <div className="mb-3">
                        {!isCreatingCategory ? (
                            <div className="flex gap-2">
                                <select
                                    value={category}
                                    onChange={(e) => {
                                        if (e.target.value === 'NEW_CATEGORY_OPTION') {
                                            setIsCreatingCategory(true);
                                        } else {
                                            setCategory(e.target.value);
                                        }
                                    }}
                                    className="uiverse-input flex-1 bg-[#41A632] !text-white border-white/30 dark:bg-white/10 dark:!text-[#DFF2DC] dark:border-white/20 focus:bg-[#3bf6ff]/10 dark:focus:bg-white/20 transition-colors"
                                >
                                    <option value="" disabled className="text-white/70 bg-[#41A632] dark:bg-[#05260A]">Selecciona Categoría</option>
                                    {currentCategories.map(c => (
                                        <option key={c} value={c} className="!text-white dark:!text-[#DFF2DC] bg-[#41A632] dark:bg-[#05260A]">{c}</option>
                                    ))}
                                    <option value="NEW_CATEGORY_OPTION" className="font-bold text-white bg-[#41A632] dark:bg-[#05260A]">+ Crear Nueva Categoría...</option>
                                </select>
                            </div>
                        ) : (
                            <div className="flex gap-2 items-center animate-in fade-in slide-in-from-left-2 duration-300">
                                <Input
                                    value={newCategoryName}
                                    onChange={(e) => setNewCategoryName(e.target.value)}
                                    placeholder="Nombre de nueva categoría"
                                    className="flex-1 bg-white !text-[#05260A] dark:bg-white/10 dark:!text-[#DFF2DC] border-white/50"
                                    autoFocus
                                />
                                <button
                                    type="button"
                                    onClick={handleCreateCategory}
                                    className="bg-white text-[#41A632] p-2 rounded-xl font-bold shadow-md hover:scale-105 transition"
                                >
                                    ✓
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setIsCreatingCategory(false); setNewCategoryName(''); }}
                                    className="text-white hover:text-red-200 px-2"
                                >
                                    ✕
                                </button>
                            </div>
                        )}
                    </div>
                )}

                <div className="flex gap-2">
                    <div className="flex-[2]">
                        <Input
                            id="tx-desc"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Descripción"
                            className="uiverse-input font-light !bg-[#41A632] !text-white !placeholder-white !opacity-100 border-white/30 dark:bg-white/10 dark:!text-[#DFF2DC] dark:border-white/20 focus:bg-[#3bf6ff]/10 dark:focus:bg-white/20 transition-colors"
                            required
                        />
                    </div>
                    <div className="flex-1 relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white dark:text-[#DFF2DC] font-light z-10">$</span>
                        <Input
                            id="tx-cost"
                            type="number"
                            step="0.01"
                            value={cost}
                            onChange={(e) => setCost(e.target.value)}
                            placeholder="0.00"
                            className="uiverse-input !pl-9 font-light !bg-[#41A632] !text-white !placeholder-white !opacity-100 border-white/30 dark:bg-white/10 dark:!text-[#DFF2DC] dark:border-white/20 focus:bg-[#3bf6ff]/10 dark:focus:bg-white/20 transition-colors"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="uiverse-button w-12 h-10 !rounded-xl !p-0 flex items-center justify-center text-xl shadow-lg mt-0.5 !bg-white !text-[#41A632]"
                        title="Agregar"
                    >
                        +
                    </button>
                </div>
            </form>

            {/* Transactions List */}
            <div className="space-y-3 relative z-0">
                {transactions.length === 0 ? (
                    <p className="text-center !text-white italic text-sm py-4">No hay movimientos recientes.</p>
                ) : (
                    transactions.slice().reverse().map((tx) => (
                        <div key={tx.id} className="uiverse-card p-4 flex justify-between items-center hover:bg-white/50 transition bg-[#41A632] dark:bg-[#05260A] border border-white/10 dark:border-white/10">
                            <div>
                                <p className="font-semibold !text-white dark:!text-[#DFF2DC]">{tx.name}</p>
                                <div className="flex gap-2 items-center">
                                    {tx.type === 'expense' && (
                                        <span className="text-[10px] bg-black/20 !text-white dark:!text-[#DFF2DC] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                                            {tx.category || 'Otros'}
                                        </span>
                                    )}
                                    <p className="text-xs text-white/80 dark:!text-[#DFF2DC]">{new Date(tx.date).toLocaleDateString()}</p>
                                </div>
                            </div>
                            <span className={`font-bold ${tx.type === 'income' ? '!text-white dark:!text-[#DFF2DC]' : '!text-white dark:!text-[#DFF2DC]'}`}>
                                {tx.type === 'income' ? '+' : '-'}${Number(tx.cost).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </span>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Transactions;

import React, { useState } from 'react';
import Input from './ui/Input';

const GoalForm = ({ onSetGoal }) => {
    const [name, setName] = useState('');
    const [amount, setAmount] = useState('');
    const [isOpen, setIsOpen] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (name && amount) {
            onSetGoal(name, amount);
            setIsOpen(false);
            setName('');
            setAmount('');
        }
    };

    if (!isOpen) {
        return (
            <div className="px-4 mb-4">
                <button
                    onClick={() => setIsOpen(true)}
                    className="w-full bg-mint/50 text-primary-dark dark:text-mint dark:bg-white/10 py-3 rounded-xl font-bold border border-secondary/30 hover:bg-mint transition shadow-sm"
                >
                    {"+ Definir Nueva Meta"}
                </button>
            </div>
        );
    }

    return (
        <div className="px-4 mb-4">
            <div className="uiverse-card p-5 bg-white/70 dark:bg-black/40 dark:border-primary-dark">
                <h3 className="font-bold text-lg !text-[#05260A] dark:!text-[#DFF2DC] mb-3">Definir Meta Financiera</h3>
                <form onSubmit={handleSubmit} className="space-y-3">
                    <div>
                        <Input
                            label="NOMBRE"
                            id="goal-name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Ej. Viaje a Cancún"
                            className="bg-white/60 dark:bg-white/10 dark:!text-[#DFF2DC] !text-[#05260A]"
                            required
                        />
                    </div>
                    <div>
                        <Input
                            label="MONTO ($)"
                            id="goal-amount"
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            placeholder="0.00"
                            className="bg-white/60 dark:bg-white/10 dark:!text-[#DFF2DC] !text-[#05260A]"
                            required
                        />
                    </div>
                    <div className="flex gap-2 pt-2">
                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            className="flex-1 py-2 !text-[#05260A] dark:!text-[#DFF2DC] bg-gray-100 dark:bg-gray-800 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            className="flex-1 uiverse-button justify-center font-bold shadow-md"
                        >
                            Guardar Meta
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default GoalForm;

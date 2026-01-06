import React, { useState } from 'react';
import { syncWithCloud } from '../utils/storage';

const Header = ({ darkMode, onToggleTheme }) => {
    const [isSyncing, setIsSyncing] = useState(false);

    const handleSync = async () => {
        setIsSyncing(true);
        const result = await syncWithCloud();
        alert(result.message);
        setIsSyncing(false);
    };

    return (
        <header className="sticky top-0 z-50 bg-white/30 dark:bg-black/30 backdrop-blur-xl border-b border-white/20 shadow-sm transition-all duration-300 pt-4 pb-2 px-4">
            <div className="container mx-auto flex justify-between items-center">
                <h1 className="text-xl font-extrabold tracking-tight text-[#05260A] dark:text-[#DFF2DC]">
                    Mi App Financiera
                </h1>
                <div className="flex flex-col items-end gap-2">
                    <button
                        onClick={handleSync}
                        disabled={isSyncing}
                        className={`uiverse-button text-xs py-1 px-4 ${isSyncing ? 'opacity-50' : ''}`}
                        style={{ padding: '4px 12px', fontSize: '0.75rem', height: 'auto', minHeight: 'unset' }}
                    >
                        {isSyncing ? '...' : '☁ Subir'}
                    </button>

                    {/* Uiverse Toggle Switch */}
                    <label className="uiverse-toggle scale-75 origin-right" title="Cambiar Tema">
                        <input type="checkbox" checked={darkMode} onChange={onToggleTheme} />
                        <span className="uiverse-slider"></span>
                    </label>
                </div>
            </div>
        </header>
    );
};

export default Header;

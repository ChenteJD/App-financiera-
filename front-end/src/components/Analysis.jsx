import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const COLORS = ['#41A632', '#05260A', '#5D8C56', '#C9F2BD', '#DFF2DC'];

const Analysis = ({ transactions }) => {
    // Filter expenses
    const expenses = transactions.filter(t => t.type === 'expense');

    // Group by category
    const dataMap = expenses.reduce((acc, curr) => {
        const cat = curr.category || 'Otros';
        acc[cat] = (acc[cat] || 0) + Number(curr.cost);
        return acc;
    }, {});

    const data = Object.keys(dataMap).map(key => ({
        name: key,
        value: dataMap[key]
    }));

    if (expenses.length === 0) {
        return (
            <div className="p-4 text-center !text-white italic text-sm font-medium">
                Registra gastos para ver el análisis.
            </div>
        );
    }

    return (
        <div className="p-4 pb-24">
            <h3 className="font-bold text-lg !text-[#05260A] dark:!text-[#DFF2DC] mb-3 ml-1">Análisis de Gastos</h3>
            <div className="uiverse-card p-4 h-64 bg-white dark:bg-[#05260A] border-gray-100 dark:border-white/10">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            fill="#8884d8"
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip
                            formatter={(value) => `$${value}`}
                            contentStyle={{ borderRadius: '12px', background: 'white', color: '#05260A', border: '1px solid #eee', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                            itemStyle={{ color: '#05260A', fontWeight: 'bold' }}
                        />
                        <Legend verticalAlign="bottom" height={36} iconType="circle" />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default Analysis;

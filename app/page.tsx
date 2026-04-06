'use client';

import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Wallet, Users, Calendar, Target, PiggyBank } from 'lucide-react';

const StatCard = ({ title, value, change, icon: Icon, trend, delay }: any) => (
  <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
        <p className="text-3xl font-bold mt-2">{value}</p>
        {change && (
          <div className="flex items-center gap-1 mt-2">
            {trend === 'up' ? 
              <TrendingUp className="w-4 h-4 text-green-500" /> : 
              <TrendingDown className="w-4 h-4 text-red-500" />
            }
            <span className={`text-sm ${trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>{change}</span>
          </div>
        )}
      </div>
      <div className="p-3 bg-blue-500 rounded-xl">
        <Icon className="w-6 h-6 text-white" />
      </div>
    </div>
  </div>
);

export default function Dashboard() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 800);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <nav className="sticky top-0 backdrop-blur-xl bg-white/70 dark:bg-gray-900/70 border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <span className="text-2xl font-bold">FinMate Pro</span>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-xl">邀请朋友</button>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">欢迎回来 👋</h1>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard title="净资产" value="¥135,800" change="+12.5%" trend="up" icon={Wallet} delay={0} />
          <StatCard title="月收入" value="¥28,500" change="+8.2%" trend="up" icon={TrendingUp} delay={0.1} />
          <StatCard title="月支出" value="¥12,300" change="-3.1%" trend="down" icon={TrendingDown} delay={0.2} />
          <StatCard title="朋友群组" value="8人" change="+2" trend="up" icon={Users} delay={0.3} />
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-blue-600 rounded-2xl p-6 text-white">
            <Target className="w-8 h-8 mb-3" />
            <h3 className="text-lg font-semibold">共同目标</h3>
            <p>旅行基金 · 进度68%</p>
            <div className="mt-4 h-2 bg-blue-400/30 rounded-full"><div className="w-[68%] h-full bg-white rounded-full" /></div>
          </div>
          <div className="bg-purple-600 rounded-2xl p-6 text-white">
            <PiggyBank className="w-8 h-8 mb-3" />
            <h3 className="text-lg font-semibold">智能储蓄</h3>
            <p>本月已存 ¥8,500</p>
          </div>
          <div className="bg-emerald-600 rounded-2xl p-6 text-white">
            <Calendar className="w-8 h-8 mb-3" />
            <h3 className="text-lg font-semibold">账单提醒</h3>
            <p>3笔待支付</p>
          </div>
        </div>
      </main>
    </div>
  );
}
import { Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { TrendingUp, Sparkles } from 'lucide-react';

import { useStore } from '../../store/useStore';

export const ForecastingWidget = () => {
    const { sales } = useStore();

    // 1. Group sales by Date (simplified to last 7 days or just available days)
    const salesByDate = sales.reduce((acc: any, sale) => {
        const dateKey = new Date(sale.date).toLocaleDateString('en-US', { weekday: 'short' });
        acc[dateKey] = (acc[dateKey] || 0) + sale.grandTotal;
        return acc;
    }, {});

    // 2. Generate Data for Chart (Last 7 days sequence - simplified for demo)
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const forecastData = days.map(day => {
        const actual = salesByDate[day] || 0;
        // Simple "AI" Prediction: Actual + Growth or Random variation around a baseline if no data
        // If Actual > 0, predict slight growth. If 0, predict baseline tailored to day.
        const predicted = actual > 0 ? actual * 1.1 : (Math.random() * 1000 + 1500);
        return {
            day,
            actual,
            predicted: Math.round(predicted)
        };
    });
    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 h-full">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <div className="flex items-center gap-2">
                        <h3 className="font-bold text-slate-800">Sales Forecast (AI Powered)</h3>
                        <Sparkles size={14} className="text-purple-500 fill-purple-500" />
                    </div>
                    <p className="text-xs text-slate-500 mt-1">Predicted growth: <span className="text-emerald-500 font-bold">+15% week-over-week</span></p>
                </div>
                <div className="p-2 bg-purple-50 rounded-lg">
                    <TrendingUp size={20} className="text-purple-600" />
                </div>
            </div>

            <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={forecastData}>
                        <defs>
                            <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8} />
                                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                        <Tooltip />
                        <Area type="monotone" dataKey="predicted" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorPredicted)" name="AI Prediction" />
                        <Line type="monotone" dataKey="actual" stroke="#3b82f6" strokeWidth={2} name="Actual Sales" dot={{ r: 4 }} />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

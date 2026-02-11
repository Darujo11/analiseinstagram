import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const GrowthChart = ({ data }) => {
    if (!data || data.length === 0) return null;

    return (
        <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800 shadow-xl mb-8">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-white">
                <span className="w-2 h-8 bg-pink-500 rounded-full"></span>
                Crescimento de Seguidores (Últimos 6 Meses)
            </h3>
            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorFollowers" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#ec4899" stopOpacity={0.8} />
                                <stop offset="95%" stopColor="#ec4899" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                        <XAxis
                            dataKey="name"
                            stroke="#9ca3af"
                            axisLine={false}
                            tickLine={false}
                            dy={10}
                        />
                        <YAxis
                            stroke="#9ca3af"
                            axisLine={false}
                            tickLine={false}
                            dx={-10}
                            tickFormatter={(value) =>
                                value >= 1000000 ? `${(value / 1000000).toFixed(1)}M` :
                                    value >= 1000 ? `${(value / 1000).toFixed(1)}k` : value
                            }
                        />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', color: '#fff' }}
                            itemStyle={{ color: '#ec4899' }}
                            formatter={(value) => [value.toLocaleString(), 'Seguidores']}
                        />
                        <Area
                            type="monotone"
                            dataKey="followers"
                            stroke="#ec4899"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#colorFollowers)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default GrowthChart;

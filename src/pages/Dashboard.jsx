import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowLeft, FaHeart, FaComment, FaChartLine, FaUserFriends, FaImages, FaCheckCircle, FaLock } from 'react-icons/fa';
import { analyzeProfile } from '../services/mockData';
import GrowthChart from '../components/GrowthChart';

const Dashboard = () => {
    const { username } = useParams();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const result = await analyzeProfile(username);
                setData(result);
            } catch (error) {
                console.error("Error fetching data:", error);
            } finally {
                setLoading(false);
            }
        };

        if (username) {
            fetchData();
        }
    }, [username]);

    if (loading) {
        return <DashboardSkeleton />;
    }

    if (!data) {
        return (
            <div className="min-h-screen bg-gray-900 flex items-center justify-center text-white">
                <p>Profile not found.</p>
                <Link to="/" className="text-pink-500 ml-2 hover:underline">Go back</Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-950 text-white font-sans selection:bg-pink-500/30">
            {/* Navigation */}
            <nav className="border-b border-white/5 bg-black/40 backdrop-blur-xl sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                    <Link to="/" className="flex items-center text-gray-400 hover:text-white transition-all group">
                        <FaArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" /> Nova Pesquisa
                    </Link>
                    <div className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-purple-400 tracking-tighter">
                        Relatório: @{data.username}
                    </div>
                    <div className="w-32 hidden md:block"></div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

                {/* Profile Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white/5 backdrop-blur-md rounded-3xl p-8 mb-10 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                >
                    <div className="flex flex-col md:flex-row items-center md:items-start gap-10">
                        <div className="relative group">
                            <div className="w-40 h-40 rounded-full p-1.5 bg-gradient-to-tr from-yellow-400 via-pink-600 to-purple-700 shadow-2xl group-hover:rotate-6 transition-transform duration-500">
                                <img
                                    src={data.profilePicUrl}
                                    alt={data.username}
                                    className="w-full h-full rounded-full border-8 border-[#0a0a0a] bg-gray-800 object-cover"
                                />
                            </div>
                            {data.isVerified && (
                                <FaCheckCircle className="absolute bottom-4 right-4 text-blue-500 text-3xl bg-white rounded-full border-4 border-[#0a0a0a] shadow-lg" />
                            )}
                        </div>

                        <div className="flex-1 text-center md:text-left">
                            <h1 className="text-4xl font-black mb-3 flex items-center justify-center md:justify-start gap-3">
                                {data.fullName}
                                {data.isPrivate && <FaLock className="text-gray-500 text-xl" title="Conta Privada" />}
                            </h1>
                            <p className="text-gray-300 text-lg mb-8 max-w-2xl font-light italic leading-relaxed">"{data.biography}"</p>

                            <div className="grid grid-cols-3 gap-8 max-w-md mx-auto md:mx-0">
                                <StatBox label="Seguidores" value={data.followers.toLocaleString()} />
                                <StatBox label="Seguindo" value={data.following.toLocaleString()} />
                                <StatBox label="Posts" value={data.postsCount.toLocaleString()} />
                            </div>
                        </div>

                        <div className="text-center md:text-right">
                            <div className="bg-gradient-to-br from-pink-600/20 to-purple-600/20 rounded-3xl p-8 border border-pink-500/20 shadow-inner">
                                <p className="text-pink-400 text-sm font-bold uppercase tracking-widest mb-2">Taxa de Engajamento</p>
                                <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-yellow-400">{data.engagementRate}%</div>
                                <p className="text-xs text-gray-500 mt-3 font-medium">
                                    Performance {parseFloat(data.engagementRate) > 3 ? 'Excepcional' : 'Acima da Média'} 🚀
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Analytics Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                    <AnalyticCard
                        icon={<FaHeart />}
                        label="Média de Curtidas"
                        value={data.avgLikes.toLocaleString()}
                        colorClass="text-pink-500"
                    />
                    <AnalyticCard
                        icon={<FaComment />}
                        label="Média de Comentários"
                        value={data.avgComments.toLocaleString()}
                        colorClass="text-blue-500"
                    />
                    <AnalyticCard
                        icon={<FaChartLine />}
                        label="Score de Crescimento"
                        value="A+"
                        colorClass="text-purple-500"
                    />
                    <AnalyticCard
                        icon={<FaImages />}
                        label="Tipo de Conteúdo"
                        value="Misto"
                        colorClass="text-yellow-500"
                    />
                </div>

                {/* Growth Chart */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <GrowthChart data={data.growthHistory} />
                </motion.div>

                {/* Top Posts */}
                <h2 className="text-3xl font-black mb-8 flex items-center gap-3">
                    <FaChartLine className="text-pink-500" /> Postagens de Maior Performance
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {data.posts.map((post, index) => (
                        <motion.div
                            key={post.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-gray-900 rounded-xl overflow-hidden border border-gray-800 group hover:border-pink-500/50 transition-colors"
                        >
                            <div className="relative aspect-square overflow-hidden">
                                <img
                                    src={post.imageUrl}
                                    alt="Post"
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6">
                                    <div className="flex items-center gap-2 font-bold select-none">
                                        <FaHeart className="text-white" /> {post.likes.toLocaleString()}
                                    </div>
                                    <div className="flex items-center gap-2 font-bold select-none">
                                        <FaComment className="text-white" /> {post.comments.toLocaleString()}
                                    </div>
                                </div>
                                {post.type === 'video' && (
                                    <div className="absolute top-2 right-2 bg-black/50 p-1 rounded">
                                        <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-white border-b-[6px] border-b-transparent ml-0.5"></div>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>

            </main>
        </div>
    );
};

const StatBox = ({ label, value }) => (
    <div>
        <div className="text-xl font-bold text-white">{value}</div>
        <div className="text-xs text-gray-500 uppercase tracking-wider">{label}</div>
    </div>
);

const AnalyticCard = ({ icon, label, value, colorClass }) => (
    <motion.div
        whileHover={{ y: -5 }}
        className={`bg-gray-900 p-6 rounded-xl border border-gray-800 relative overflow-hidden`}
    >
        <div className={`absolute top-0 right-0 p-4 opacity-10 ${colorClass} text-6xl`}>
            {icon}
        </div>
        <div className={`text-2xl mb-2 ${colorClass}`}>{icon}</div>
        <div className="text-3xl font-bold text-white mb-1">{value}</div>
        <div className="text-sm text-gray-400">{label}</div>
    </motion.div>
);

const DashboardSkeleton = () => (
    <div className="min-h-screen bg-gray-950 p-8 animate-pulse">
        <div className="max-w-7xl mx-auto">
            <div className="h-16 w-full bg-gray-900 rounded-lg mb-8"></div>
            <div className="h-64 bg-gray-900 rounded-2xl mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                {[...Array(4)].map((_, i) => (
                    <div key={i} className="h-32 bg-gray-900 rounded-xl"></div>
                ))}
            </div>
            <div className="h-80 bg-gray-900 rounded-xl mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                    <div key={i} className="aspect-square bg-gray-900 rounded-xl"></div>
                ))}
            </div>
        </div>
    </div>
);

export default Dashboard;

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaInstagram, FaSearch, FaChartLine, FaShieldAlt, FaHistory, FaTimes } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const Home = () => {
    const [username, setUsername] = useState('');
    const [loading, setLoading] = useState(false);
    const [recentSearches, setRecentSearches] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const saved = localStorage.getItem('recentSearches');
        if (saved) {
            setRecentSearches(JSON.parse(saved));
        }
    }, []);

    const addToRecent = (user) => {
        const updated = [user, ...recentSearches.filter(u => u !== user)].slice(0, 5);
        setRecentSearches(updated);
        localStorage.setItem('recentSearches', JSON.stringify(updated));
    };

    const removeRecent = (e, user) => {
        e.stopPropagation();
        const updated = recentSearches.filter(u => u !== user);
        setRecentSearches(updated);
        localStorage.setItem('recentSearches', JSON.stringify(updated));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        searchUser(username);
    };

    const searchUser = (user) => {
        if (!user.trim()) return;
        setLoading(true);
        addToRecent(user);

        // Simulate initial check delay
        setTimeout(() => {
            setLoading(false);
            navigate(`/analyze/${user}`);
        }, 800);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex flex-col items-center justify-center p-4 text-white relative overflow-hidden">
            {/* Background Orbs */}
            <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
            <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-yellow-600 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
            <div className="absolute bottom-[-10%] left-[20%] w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-2xl w-full text-center z-10"
            >
                <div className="flex justify-center mb-6">
                    <FaInstagram className="text-6xl text-pink-500 drop-shadow-lg" />
                </div>

                <h1 className="text-5xl md:text-7xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-purple-400 to-yellow-500 drop-shadow-2xl">
                    InstaInsight
                </h1>

                <p className="text-xl md:text-2xl text-gray-200 mb-10 font-light tracking-wide">
                    Descubra métricas ocultas. Analise a performance de qualquer perfil. <br />
                    <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-300 to-yellow-200">Sem login. 100% Anônimo.</span>
                </p>

                <form onSubmit={handleSubmit} className="relative max-w-lg mx-auto mb-8">
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-pink-600 via-purple-600 to-yellow-500 rounded-2xl blur opacity-30 group-hover:opacity-100 transition duration-1000"></div>
                        <div className="relative flex items-center bg-black/40 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/10 focus-within:border-pink-500/50 transition-all shadow-2xl">
                            <span className="pl-6 text-pink-500 font-bold text-xl">@</span>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="usuário_do_instagram"
                                className="w-full bg-transparent text-white p-6 focus:outline-none placeholder-gray-500 text-lg"
                            />
                            <button
                                type="submit"
                                disabled={loading}
                                className="bg-gradient-to-r from-pink-600 to-purple-600 text-white px-8 h-full font-black hover:scale-105 active:scale-95 transition-all focus:outline-none disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2 m-2 rounded-xl shadow-lg"
                            >
                                {loading ? (
                                    <div className="h-6 w-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                                ) : (
                                    <>Analisar <FaSearch /></>
                                )}
                            </button>
                        </div>
                    </div>
                </form>

                {/* Recent Searches */}
                <AnimatePresence>
                    {recentSearches.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="max-w-md mx-auto mb-16"
                        >
                            <p className="text-xs font-bold uppercase tracking-widest text-pink-500/60 mb-4 flex items-center justify-center gap-2">
                                <FaHistory className="animate-pulse" /> Pesquisas Recentes
                            </p>
                            <div className="flex flex-wrap justify-center gap-2">
                                {recentSearches.map((user) => (
                                    <motion.button
                                        key={user}
                                        onClick={() => searchUser(user)}
                                        whileHover={{ y: -2, backgroundColor: 'rgba(236, 72, 153, 0.2)' }}
                                        className="bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-5 py-2 text-sm font-medium hover:border-pink-500/50 flex items-center gap-2 transition-all shadow-lg"
                                    >
                                        @{user}
                                        <div
                                            onClick={(e) => removeRecent(e, user)}
                                            className="hover:text-red-500 p-1 rounded-full hover:bg-white/10 transition-colors"
                                        >
                                            <FaTimes className="text-[10px]" />
                                        </div>
                                    </motion.button>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                    <FeatureCard
                        icon={<FaChartLine className="text-pink-500" />}
                        title="Engajamento Real"
                        desc="Cálculos precisos baseados em interações dinâmicas."
                    />
                    <FeatureCard
                        icon={<FaShieldAlt className="text-purple-500" />}
                        title="Seguro & Privado"
                        desc="Não coletamos dados. Sua privacidade é nossa prioridade."
                    />
                    <FeatureCard
                        icon={<FaInstagram className="text-yellow-500" />}
                        title="Auditoria de Perfil"
                        desc="Analise o crescimento e a autenticidade dos seguidores."
                    />
                </div>
            </motion.div>
        </div>
    );
};

const FeatureCard = ({ icon, title, desc }) => (
    <motion.div
        whileHover={{ scale: 1.05 }}
        className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700/50 hover:border-pink-500/30 transition-colors"
    >
        <div className="text-3xl mb-4">{icon}</div>
        <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
        <p className="text-gray-400 text-sm">{desc}</p>
    </motion.div>
);

export default Home;

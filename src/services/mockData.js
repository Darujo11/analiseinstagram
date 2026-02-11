/**
 * Mock Data Service for Instagram Analyzer
 * Simulates fetching data from Instagram API
 */

export const analyzeProfile = async (username) => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1500 + Math.random() * 1000));

  // Use username as a seed for consistent "random" numbers
  // Simple hash function to generate a number from string
  const seed = username.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const random = (offset = 0) => {
    const x = Math.sin(seed + offset) * 10000;
    return x - Math.floor(x);
  };

  const followersCount = Math.floor(random(1) * 1000000) + 500;
  const followingCount = Math.floor(random(2) * 2000) + 50;
  const postsCount = Math.floor(random(3) * 500) + 10;
  const engagementRate = (random(4) * 5 + 0.5).toFixed(2);
  const avgLikes = Math.floor(followersCount * (parseFloat(engagementRate) / 100));

  const isVerified = random(5) > 0.8;
  const isPrivate = random(6) > 0.95;

  // Generate some mock posts
  const posts = Array.from({ length: 9 }).map((_, i) => ({
    id: i,
    likes: Math.floor(avgLikes * (0.8 + random(i + 10) * 0.4)),
    comments: Math.floor(avgLikes * 0.05 * (0.8 + random(i + 20) * 0.4)),
    type: random(i + 30) > 0.7 ? 'video' : 'image',
    imageUrl: `https://picsum.photos/seed/${seed + i}/400/400`,
  }));

  // Generate growth history for the last 6 months
  const growthHistory = Array.from({ length: 6 }).map((_, i) => {
    const month = new Date();
    month.setMonth(month.getMonth() - (5 - i));
    return {
      name: month.toLocaleString('default', { month: 'short' }),
      followers: Math.floor(followersCount * (0.8 + (i * 0.05) + random(i + 50) * 0.05)),
      engagement: (parseFloat(engagementRate) + (random(i + 60) - 0.5)).toFixed(1)
    };
  });

  return {
    username,
    fullName: username.charAt(0).toUpperCase() + username.slice(1),
    biography: `Esta é uma bio simulada para @${username}. 📸 Criando conteúdo | ✈️ Viagens | ☕ Amante de café`,
    followers: followersCount,
    following: followingCount,
    postsCount,
    engagementRate,
    avgLikes,
    avgComments: Math.floor(avgLikes * 0.05),
    isVerified,
    isPrivate,
    profilePicUrl: `https://api.dicebear.com/9.x/initials/svg?seed=${username}`,
    posts,
    growthHistory
  };
};

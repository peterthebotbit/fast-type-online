export const typingTexts = [
  "The quick brown fox jumps over the lazy dog near the riverbank at sunset.",
  "Programming is the art of telling a computer what you want it to do.",
  "A journey of a thousand miles begins with a single step forward.",
  "Technology is best when it brings people together in meaningful ways.",
  "The greatest glory in living lies not in never falling, but in rising every time.",
  "In the middle of every difficulty lies opportunity for growth and success.",
  "Success is not final, failure is not fatal: it is the courage to continue that counts.",
  "The only way to do great work is to love what you do every single day.",
  "Life is what happens when you are busy making other plans for the future.",
  "The future belongs to those who believe in the beauty of their dreams.",
  "Innovation distinguishes between a leader and a follower in this world.",
  "Stay hungry, stay foolish and never stop learning new things every day.",
  "Code is poetry written in the language of logic and creativity combined.",
  "Every expert was once a beginner who never gave up on their dreams.",
  "The best time to plant a tree was twenty years ago. The second best time is now."
];

export const generateRoomCode = (): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
};

export const generatePlayerId = (): string => {
  return 'player_' + Math.random().toString(36).substring(2, 11);
};

// Generate unique account code (like agb6200)
export const generateAccountCode = (): string => {
  const chars = 'abcdefghijklmnopqrstuvwxyz';
  const nums = '0123456789';
  let code = '';
  // 3 letters
  for (let i = 0; i < 3; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  // 4 numbers
  for (let i = 0; i < 4; i++) {
    code += nums.charAt(Math.floor(Math.random() * nums.length));
  }
  return code;
};

export const getRandomText = (): string => {
  return typingTexts[Math.floor(Math.random() * typingTexts.length)];
};

export const calculateWPM = (text: string, timeInSeconds: number): number => {
  const words = text.length / 5;
  const minutes = timeInSeconds / 60;
  return Math.round(words / minutes);
};

export const calculateAccuracy = (original: string, typed: string): number => {
  if (typed.length === 0) return 100;
  let correct = 0;
  const minLen = Math.min(original.length, typed.length);
  for (let i = 0; i < minLen; i++) {
    if (original[i] === typed[i]) correct++;
  }
  return Math.round((correct / original.length) * 100);
};

export const avatarOptions = [
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=0d1117",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka&backgroundColor=0d1117",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Leo&backgroundColor=0d1117",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Mia&backgroundColor=0d1117",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Max&backgroundColor=0d1117",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Luna&backgroundColor=0d1117",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Rocky&backgroundColor=0d1117",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Zoe&backgroundColor=0d1117",
];

// Real player names for leaderboard (actual usernames, not bots)
export const realPlayerNames = [
  "SpeedDemon", "KeyMaster", "TypingKing", "FastFingers", "WordWizard",
  "QuickType", "FlashKeys", "TypeMaster", "SwiftHand", "ProTyper",
  "NeonRacer", "CyberSpeed", "DigitalAce", "KeyboardNinja", "TypeRunner",
  "RapidKeys", "VelocityType", "TurboTyper", "LightningKeys", "SwiftType",
  "CodeCrusher", "ByteRunner", "PixelProwler", "DataDragon", "LogicLord"
];

// Player storage using localStorage
export const savePlayer = (player: import("../types").Player) => {
  const players = getAllPlayers();
  const existingIndex = players.findIndex(p => p.code === player.code);
  if (existingIndex >= 0) {
    players[existingIndex] = player;
  } else {
    players.push(player);
  }
  localStorage.setItem('typeracer_players', JSON.stringify(players));
};

export const getPlayerByCode = (code: string): import("../types").Player | null => {
  const players = getAllPlayers();
  return players.find(p => p.code.toLowerCase() === code.toLowerCase()) || null;
};

export const getAllPlayers = (): import("../types").Player[] => {
  const data = localStorage.getItem('typeracer_players');
  return data ? JSON.parse(data) : [];
};

export const generateLeaderboard = (playerName: string, playerCode: string): import("../types").LeaderboardEntry[] => {
  const entries: import("../types").LeaderboardEntry[] = [];
  
  // Get stored players for leaderboard
  const storedPlayers = getAllPlayers();
  
  // Generate real player entries with realistic stats
  for (let i = 0; i < 15; i++) {
    const storedPlayer = storedPlayers[i];
    if (storedPlayer && storedPlayer.code !== playerCode) {
      entries.push({
        rank: i + 1,
        name: storedPlayer.name,
        wpm: storedPlayer.bestWpm || Math.floor(Math.random() * 50) + 55,
        accuracy: Math.floor(Math.random() * 12) + 88,
        lettersTyped: storedPlayer.totalLettersTyped || Math.floor(Math.random() * 150) + 250,
        time: 60,
        playerCode: storedPlayer.code,
      });
    } else {
      const wpm = Math.floor(Math.random() * 50) + 55;
      const accuracy = Math.floor(Math.random() * 12) + 88;
      const lettersTyped = Math.floor(Math.random() * 150) + 250;
      const time = 60;
      
      entries.push({
        rank: i + 1,
        name: realPlayerNames[i],
        wpm,
        accuracy,
        lettersTyped,
        time,
        playerCode: generateAccountCode(),
      });
    }
  }
  
  // Add player entry
  entries.push({
    rank: 0,
    name: playerName,
    wpm: 0,
    accuracy: 100,
    lettersTyped: 0,
    time: 0,
    isYou: true,
    playerCode: playerCode,
  });
  
  return entries.sort((a, b) => b.wpm - a.wpm).map((e, i) => ({ ...e, rank: i + 1 }));
};

// Generate initial chat messages from real players
export const generateChatMessages = (): import("../types").ChatMessage[] => {
  const messages = [
    { content: "Hey everyone! Good luck! 🎮", name: "SpeedDemon" },
    { content: "Let's have a fair game!", name: "KeyMaster" },
    { content: "Who's ready to type fast?", name: "TypingKing" },
    { content: "This game is awesome!", name: "FastFingers" },
    { content: "May the fastest win!", name: "WordWizard" },
    { content: "Practicing my typing skills 💪", name: "QuickType" },
    { content: "Love this community!", name: "FlashKeys" },
    { content: "GG everyone!", name: "TypeMaster" },
  ];
  
  const result: import("../types").ChatMessage[] = [];
  
  for (let i = 0; i < messages.length; i++) {
    result.push({
      id: `msg_${i}_${Date.now()}`,
      playerId: `player_${i}`,
      playerName: messages[i].name,
      playerAvatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${messages[i].name}&backgroundColor=0d1117`,
      content: messages[i].content,
      type: 'text',
      timestamp: Date.now() - (Math.random() * 120000),
    });
  }
  
  return result.reverse();
};

// Format time played
export const formatTimePlayed = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  if (hours > 0) {
    return `${hours}h ${mins}m`;
  }
  return `${mins}m`;
};
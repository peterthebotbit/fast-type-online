import { motion } from "framer-motion";
import { Users, Lock, Trophy, Clock, Target, Zap, LogOut, User } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Player, LeaderboardEntry, ChatMessage } from "../types";
import { LiveChat } from "./LiveChat";

interface MainMenuProps {
  player: Player;
  leaderboard: LeaderboardEntry[];
  chatMessages: ChatMessage[];
  onFindMatch: () => void;
  onCreatePrivate: () => void;
  onJoinPrivate: () => void;
  onSendMessage: (message: ChatMessage) => void;
  onViewProfile: (playerCode: string) => void;
  onLogout: () => void;
}

export function MainMenu({ 
  player, 
  leaderboard, 
  chatMessages,
  onFindMatch, 
  onCreatePrivate, 
  onJoinPrivate,
  onSendMessage,
  onViewProfile,
  onLogout
}: MainMenuProps) {
  // Ensure arrays are defined
  const safeLeaderboard = Array.isArray(leaderboard) ? leaderboard : [];
  const safeChatMessages = Array.isArray(chatMessages) ? chatMessages : [];

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Matrix rain effect */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        {[...Array(40)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-green-500 font-mono text-xs"
            initial={{ y: -20, x: Math.random() * window.innerWidth }}
            animate={{ y: window.innerHeight + 20 }}
            transition={{
              duration: Math.random() * 8 + 5,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 5,
            }}
          >
            {[...Array(25)].map((_, j) => (
              <div key={j}>{String.fromCharCode(Math.random() * 94 + 33)}</div>
            ))}
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 py-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-6"
        >
          <div className="flex items-center gap-3">
            <img src={player.avatar} alt="Avatar" className="w-10 h-10 rounded-full border-2 border-green-500" />
            <div>
              <p className="text-green-400 font-mono font-bold">{player.name}</p>
              <p className="text-green-700 text-xs font-mono">// {player.code.toUpperCase()}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-green-500 font-mono font-bold text-lg">TYPE<span className="text-green-400">RACER</span></p>
              <p className="text-green-700 text-xs font-mono">v1.0.0 // hohogames</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={onLogout}
              className="bg-black border-green-700 text-green-500 hover:bg-green-950 hover:text-green-400"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-6xl font-black text-green-500 font-mono mb-2">
            {"> "}TYPE<span className="text-green-400">RACER</span>
          </h1>
          <p className="text-green-700 font-mono">// Race. Type. Win.</p>
        </motion.div>

        {/* Main content grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {/* Left side - Menu Options */}
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card 
                className="bg-black border-2 border-green-500 hover:border-green-400 transition-all cursor-pointer group shadow-[0_0_20px_rgba(34,197,94,0.2)]"
                onClick={onFindMatch}
              >
                <CardContent className="p-5 flex items-center gap-4">
                  <div className="w-12 h-12 bg-black border-2 border-green-500 rounded-lg flex items-center justify-center group-hover:shadow-[0_0_15px_rgba(34,197,94,0.5)] transition-all">
                    <Users className="w-6 h-6 text-green-500" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-green-400 font-bold text-lg font-mono">{"> "}FIND_MATCH</h3>
                    <p className="text-green-700 text-sm font-mono">// Join random game</p>
                  </div>
                  <span className="text-green-500 font-mono">→</span>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card 
                className="bg-black border-2 border-green-700 hover:border-green-500 transition-all cursor-pointer group"
                onClick={onCreatePrivate}
              >
                <CardContent className="p-5 flex items-center gap-4">
                  <div className="w-12 h-12 bg-black border-2 border-green-700 rounded-lg flex items-center justify-center group-hover:border-green-500 transition-all">
                    <Lock className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-green-500 font-bold text-lg font-mono">{"> "}CREATE_PRIVATE</h3>
                    <p className="text-green-700 text-sm font-mono">// Start private room</p>
                  </div>
                  <span className="text-green-600 font-mono">→</span>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card 
                className="bg-black border-2 border-green-700 hover:border-green-500 transition-all cursor-pointer group"
                onClick={onJoinPrivate}
              >
                <CardContent className="p-5 flex items-center gap-4">
                  <div className="w-12 h-12 bg-black border-2 border-green-700 rounded-lg flex items-center justify-center group-hover:border-green-500 transition-all">
                    <Trophy className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-green-500 font-bold text-lg font-mono">{"> "}JOIN_PRIVATE</h3>
                    <p className="text-green-700 text-sm font-mono">// Enter room code</p>
                  </div>
                  <span className="text-green-600 font-mono">→</span>
                </CardContent>
              </Card>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card className="bg-black border border-green-900">
                <CardContent className="p-4">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="flex items-center justify-center gap-2 mb-1">
                        <Zap className="w-4 h-4 text-green-500" />
                        <span className="text-2xl font-bold text-green-400 font-mono">1,234</span>
                      </div>
                      <p className="text-green-700 text-xs font-mono">ONLINE</p>
                    </div>
                    <div>
                      <div className="flex items-center justify-center gap-2 mb-1">
                        <Target className="w-4 h-4 text-green-500" />
                        <span className="text-2xl font-bold text-green-400 font-mono">56</span>
                      </div>
                      <p className="text-green-700 text-xs font-mono">ACTIVE</p>
                    </div>
                    <div>
                      <div className="flex items-center justify-center gap-2 mb-1">
                        <Clock className="w-4 h-4 text-green-500" />
                        <span className="text-2xl font-bold text-green-400 font-mono">89</span>
                      </div>
                      <p className="text-green-700 text-xs font-mono">AVG_WPM</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Middle - Live Chat */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="h-[500px]"
          >
            <LiveChat
              player={player}
              messages={safeChatMessages}
              onSendMessage={onSendMessage}
            />
          </motion.div>

          {/* Right side - Leaderboard */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="bg-black border-2 border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.2)] h-full">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-4">
                  <Trophy className="w-5 h-5 text-green-500" />
                  <h3 className="text-green-400 font-bold font-mono">{"> "}LEADERBOARD</h3>
                </div>
                
                <div className="space-y-2 max-h-[400px] overflow-y-auto">
                  {safeLeaderboard.map((entry, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => entry.playerCode && !entry.isYou && onViewProfile(entry.playerCode)}
                      className={`flex items-center gap-3 p-2 rounded-lg border transition-all ${
                        entry.isYou 
                          ? 'bg-green-500/20 border-green-500' 
                          : 'bg-black border-green-700 hover:border-green-500 cursor-pointer'
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-mono font-bold text-sm ${
                        entry.rank === 1 ? 'bg-yellow-500/20 text-yellow-500 border border-yellow-500' :
                        entry.rank === 2 ? 'bg-gray-400/20 text-gray-400 border border-gray-400' :
                        entry.rank === 3 ? 'bg-amber-600/20 text-amber-600 border border-amber-600' :
                        'bg-green-900/20 text-green-600 border border-green-700'
                      }`}>
                        {entry.rank}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className={`font-mono text-sm truncate ${
                            entry.isYou ? 'text-green-400' : 'text-green-500'
                          }`}>
                            {entry.name}
                          </p>
                          {entry.isYou && (
                            <span className="text-xs bg-green-500/30 text-green-400 px-1 rounded font-mono">YOU</span>
                          )}
                        </div>
                        <p className="text-green-700 text-xs font-mono">{entry.wpm} WPM</p>
                      </div>
                      <div className="text-right">
                        <p className="text-green-400 font-mono text-sm font-bold">{entry.wpm}</p>
                        <p className="text-green-700 text-xs font-mono">WPM</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-8"
        >
          <p className="text-green-700 text-xs font-mono">
            {"// "}Made by <span className="text-green-500 font-semibold">hohogames</span> • Click on leaderboard entries to view profiles
          </p>
        </motion.div>
      </div>
    </div>
  );
}
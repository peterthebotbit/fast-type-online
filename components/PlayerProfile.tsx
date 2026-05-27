import { motion } from "framer-motion";
import { Trophy, Clock, Target, Zap, Gamepad2, Medal, ArrowLeft, Key } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Player } from "../types";
import { formatTimePlayed } from "../utils/gameUtils";

interface PlayerProfileProps {
  player: Player;
  isOwnProfile: boolean;
  onBack: () => void;
}

export function PlayerProfile({ player, isOwnProfile, onBack }: PlayerProfileProps) {
  const winRate = player.gamesPlayed > 0 
    ? Math.round((player.gamesWon / player.gamesPlayed) * 100) 
    : 0;

  const joinDate = new Date(player.joinDate).toLocaleDateString();

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Matrix rain effect */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-green-500 font-mono text-xs"
            initial={{ y: -20, x: Math.random() * window.innerWidth }}
            animate={{ y: window.innerHeight + 20 }}
            transition={{
              duration: Math.random() * 8 + 5,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {[...Array(20)].map((_, j) => (
              <div key={j}>{String.fromCharCode(Math.random() * 94 + 33)}</div>
            ))}
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 py-6 max-w-2xl">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-6"
        >
          <Button
            onClick={onBack}
            variant="outline"
            className="bg-black border-green-700 text-green-500 hover:bg-green-950 hover:text-green-400 font-mono"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {"> "}BACK
          </Button>
        </motion.div>

        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="bg-black border-2 border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.3)] mb-6">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <img 
                  src={player.avatar} 
                  alt={player.name}
                  className="w-20 h-20 rounded-full border-2 border-green-500"
                />
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-green-400 font-mono">{player.name}</h1>
                  <div className="flex items-center gap-2 mt-1">
                    <Key className="w-4 h-4 text-green-600" />
                    <span className="text-green-600 font-mono text-sm">{player.code.toUpperCase()}</span>
                  </div>
                  <p className="text-green-700 text-xs font-mono mt-1">Joined: {joinDate}</p>
                </div>
                {isOwnProfile && (
                  <div className="bg-green-500/20 border border-green-500 rounded-lg px-3 py-1">
                    <span className="text-green-400 text-xs font-mono">YOU</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="bg-black border border-green-700">
              <CardContent className="p-4 text-center">
                <Zap className="w-6 h-6 text-green-500 mx-auto mb-2" />
                <p className="text-2xl font-bold text-green-400 font-mono">{player.bestWpm}</p>
                <p className="text-green-700 text-xs font-mono">BEST WPM</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="bg-black border border-green-700">
              <CardContent className="p-4 text-center">
                <Target className="w-6 h-6 text-green-500 mx-auto mb-2" />
                <p className="text-2xl font-bold text-green-400 font-mono">{player.averageWpm}</p>
                <p className="text-green-700 text-xs font-mono">AVG WPM</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="bg-black border border-green-700">
              <CardContent className="p-4 text-center">
                <Gamepad2 className="w-6 h-6 text-green-500 mx-auto mb-2" />
                <p className="text-2xl font-bold text-green-400 font-mono">{player.gamesPlayed}</p>
                <p className="text-green-700 text-xs font-mono">GAMES</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="bg-black border border-green-700">
              <CardContent className="p-4 text-center">
                <Medal className="w-6 h-6 text-green-500 mx-auto mb-2" />
                <p className="text-2xl font-bold text-green-400 font-mono">{winRate}%</p>
                <p className="text-green-700 text-xs font-mono">WIN RATE</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Detailed Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="bg-black border-2 border-green-700">
            <CardHeader>
              <CardTitle className="text-green-400 font-mono flex items-center gap-2">
                <Trophy className="w-5 h-5" />
                {"> "}DETAILED_STATS
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-green-900">
                <span className="text-green-600 font-mono">Games Won</span>
                <span className="text-green-400 font-mono font-bold">{player.gamesWon} / {player.gamesPlayed}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-green-900">
                <span className="text-green-600 font-mono">Total Letters Typed</span>
                <span className="text-green-400 font-mono font-bold">{player.totalLettersTyped.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-green-900">
                <span className="text-green-600 font-mono">Time Played</span>
                <span className="text-green-400 font-mono font-bold">{formatTimePlayed(player.totalTimePlayed)}</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-green-600 font-mono">Account Age</span>
                <span className="text-green-400 font-mono font-bold">
                  {Math.floor((Date.now() - player.joinDate) / 86400000)} days
                </span>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-8"
        >
          <p className="text-green-700 text-xs font-mono">
            {"// "}Made by <span className="text-green-500 font-semibold">hohogames</span>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
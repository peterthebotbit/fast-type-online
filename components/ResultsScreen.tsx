import { motion } from "framer-motion";
import { Trophy, RotateCcw, Home, Target, Zap, Clock } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Player } from "../types";

interface ResultsScreenProps {
  player: Player;
  stats: {
    wpm: number;
    accuracy: number;
    time: number;
    lettersTyped: number;
  };
  onPlayAgain: () => void;
  onMainMenu: () => void;
}

export function ResultsScreen({ player, stats, onPlayAgain, onMainMenu }: ResultsScreenProps) {
  const isWinner = stats.wpm > 60;

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden">
      {/* Matrix rain */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-green-500 font-mono text-xs"
            initial={{ y: -20, x: Math.random() * window.innerWidth }}
            animate={{ y: window.innerHeight + 20 }}
            transition={{
              duration: Math.random() * 5 + 5,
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

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md relative z-10"
      >
        <Card className="bg-black border-2 border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.3)] overflow-hidden">
          {/* Winner banner */}
          {isWinner && (
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              className="bg-green-500 p-4 text-center"
            >
              <motion.div
                animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Trophy className="w-12 h-12 text-black mx-auto mb-2" />
              </motion.div>
              <h2 className="text-2xl font-bold text-black font-mono">YOU WIN!</h2>
            </motion.div>
          )}

          <CardHeader className="text-center pt-6">
            <img
              src={player.avatar}
              alt={player.name}
              className="w-20 h-20 rounded-full mx-auto mb-4 border-2 border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.5)]"
            />
            <CardTitle className="text-2xl font-bold text-green-400 font-mono">{player.name}</CardTitle>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-2 gap-3">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-black border border-green-700 rounded-lg p-4 text-center"
              >
                <Zap className="w-5 h-5 text-green-500 mx-auto mb-1" />
                <p className="text-3xl font-bold text-green-400 font-mono">{stats.wpm}</p>
                <p className="text-green-700 text-xs font-mono">WPM</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-black border border-green-700 rounded-lg p-4 text-center"
              >
                <Target className="w-5 h-5 text-green-500 mx-auto mb-1" />
                <p className="text-3xl font-bold text-green-400 font-mono">{stats.accuracy}%</p>
                <p className="text-green-700 text-xs font-mono">ACCURACY</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-black border border-green-700 rounded-lg p-4 text-center"
              >
                <Clock className="w-5 h-5 text-green-500 mx-auto mb-1" />
                <p className="text-3xl font-bold text-green-400 font-mono">{stats.time}s</p>
                <p className="text-green-700 text-xs font-mono">TIME</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-black border border-green-700 rounded-lg p-4 text-center"
              >
                <span className="text-green-500 text-lg font-mono block mb-1">ABC</span>
                <p className="text-3xl font-bold text-green-400 font-mono">{stats.lettersTyped}</p>
                <p className="text-green-700 text-xs font-mono">CHARS</p>
              </motion.div>
            </div>

            {/* Performance message */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-center"
            >
              <p className="text-green-500 font-mono">
                {stats.wpm >= 80
                  ? "// Incredible typing speed!"
                  : stats.wpm >= 60
                  ? "// Great performance!"
                  : stats.wpm >= 40
                  ? "// Good effort!"
                  : "// Keep practicing!"}
              </p>
            </motion.div>

            {/* Action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="space-y-3"
            >
              <Button
                onClick={onPlayAgain}
                className="w-full bg-green-600 hover:bg-green-500 text-black font-bold py-6 font-mono shadow-[0_0_20px_rgba(34,197,94,0.3)]"
              >
                <RotateCcw className="w-5 h-5 mr-2" />
                {"> "}PLAY_AGAIN
              </Button>
              <Button
                onClick={onMainMenu}
                variant="outline"
                className="w-full bg-transparent border-green-700 text-green-500 hover:bg-green-950 hover:text-green-400 font-mono"
              >
                <Home className="w-5 h-5 mr-2" />
                {"> "}MAIN_MENU
              </Button>
            </motion.div>
          </CardContent>
        </Card>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-center text-green-700 text-sm mt-6 font-mono"
        >
          {"// "}Made by <span className="text-green-500 font-semibold">hohogames</span>
        </motion.p>
      </motion.div>
    </div>
  );
}
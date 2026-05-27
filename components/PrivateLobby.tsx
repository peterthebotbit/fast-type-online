import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Copy, Check, Play, X, Users, Clock } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { GameRoom } from "../types";

interface PrivateLobbyProps {
  room: GameRoom;
  isHost: boolean;
  onStartGame: () => void;
  onLeave: () => void;
  onRoomUpdate: (room: GameRoom) => void;
}

export function PrivateLobby({ room, isHost, onStartGame, onLeave }: PrivateLobbyProps) {
  const [copied, setCopied] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);

  const copyCode = () => {
    navigator.clipboard.writeText(room.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    if (countdown !== null && countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0) {
      onStartGame();
    }
  }, [countdown, onStartGame]);

  const handleStart = () => {
    setCountdown(3);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden">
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

      {/* Countdown overlay */}
      {countdown !== null && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
        >
          <motion.div
            key={countdown}
            initial={{ scale: 2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            className="text-9xl font-bold text-green-400 font-mono"
          >
            {countdown}
          </motion.div>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 w-full max-w-lg"
      >
        <Card className="bg-black border-2 border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.3)]">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-green-400 font-mono">
              {"> "}PRIVATE_LOBBY
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Room Code */}
            <div className="text-center">
              <p className="text-green-700 text-sm font-mono mb-2">// Share this code with friends</p>
              <div className="flex items-center justify-center gap-3">
                <div className="bg-black border-2 border-green-500 rounded-lg px-6 py-3">
                  <span className="text-3xl font-bold text-green-400 font-mono tracking-widest">
                    {room.code}
                  </span>
                </div>
                <Button
                  onClick={copyCode}
                  variant="outline"
                  size="sm"
                  className="bg-black border-green-700 text-green-500 hover:bg-green-950"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </Button>
              </div>
            </div>

            {/* Players */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Users className="w-4 h-4 text-green-500" />
                <span className="text-green-500 font-mono text-sm">
                  {"> "}PLAYERS ({room.players.length}/4)
                </span>
              </div>
              <div className="space-y-2">
                {room.players.map((player, index) => (
                  <motion.div
                    key={player.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3 p-3 bg-black border border-green-700 rounded-lg"
                  >
                    <img
                      src={player.avatar}
                      alt={player.name}
                      className="w-10 h-10 rounded-full border border-green-500"
                    />
                    <div className="flex-1">
                      <p className="text-green-400 font-mono font-bold">{player.name}</p>
                      <p className="text-green-700 text-xs font-mono">
                        {player.id === room.host ? "// HOST" : "// PLAYER"}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-green-500 text-xs font-mono">READY</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Game Info */}
            <div className="flex items-center justify-center gap-6 text-center">
              <div>
                <Clock className="w-5 h-5 text-green-500 mx-auto mb-1" />
                <p className="text-green-400 font-mono text-sm">~60s</p>
                <p className="text-green-700 text-xs font-mono">TIME</p>
              </div>
              <div>
                <Users className="w-5 h-5 text-green-500 mx-auto mb-1" />
                <p className="text-green-400 font-mono text-sm">{room.players.length}</p>
                <p className="text-green-700 text-xs font-mono">PLAYERS</p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              {isHost ? (
                <Button
                  onClick={handleStart}
                  className="flex-1 bg-green-600 hover:bg-green-500 text-black font-bold py-6 font-mono shadow-[0_0_20px_rgba(34,197,94,0.3)]"
                  disabled={room.players.length < 1}
                >
                  <Play className="w-5 h-5 mr-2" />
                  {"> "}START_GAME
                </Button>
              ) : (
                <div className="flex-1 bg-green-900/30 border border-green-700 rounded-lg p-4 text-center">
                  <p className="text-green-500 font-mono text-sm">// Waiting for host...</p>
                </div>
              )}
              <Button
                onClick={onLeave}
                variant="outline"
                className="bg-black border-green-700 text-green-500 hover:bg-green-950 hover:text-green-400 font-mono"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            <p className="text-center text-green-700 text-xs font-mono">
              {"// "}Made by <span className="text-green-500 font-semibold">hohogames</span>
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
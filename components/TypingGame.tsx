import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Clock, Target, Zap, AlertTriangle } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Player, GameRoom } from "../types";

interface TypingGameProps {
  room: GameRoom;
  player: Player;
  onFinish: (stats: { wpm: number; accuracy: number; time: number; lettersTyped: number }) => void;
}

export function TypingGame({ room, player, onFinish }: TypingGameProps) {
  const [typedText, setTypedText] = useState("");
  const [startTime, setStartTime] = useState<number | null>(null);
  const [isFinished, setIsFinished] = useState(false);
  const [opponentProgress, setOpponentProgress] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [lettersTyped, setLettersTyped] = useState(0);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const text = room.text;

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Timer countdown
  useEffect(() => {
    if (isFinished || timeLeft <= 0) return;
    
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleFinish(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isFinished]);

  // Opponent simulation
  useEffect(() => {
    if (isFinished) return;
    
    const interval = setInterval(() => {
      setOpponentProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.random() * 3;
      });
    }, 200);

    return () => clearInterval(interval);
  }, [isFinished]);

  const handleFinish = (timedOut = false) => {
    if (isFinished) return;
    setIsFinished(true);

    const timeElapsed = startTime ? (Date.now() - startTime) / 1000 : 60;
    const wpm = Math.round((typedText.length / 5) / (timeElapsed / 60)) || 0;
    
    let correct = 0;
    for (let i = 0; i < Math.min(text.length, typedText.length); i++) {
      if (text[i] === typedText[i]) correct++;
    }
    const accuracy = typedText.length > 0 ? Math.round((correct / typedText.length) * 100) : 100;

    onFinish({
      wpm,
      accuracy,
      time: Math.round(timeElapsed),
      lettersTyped: typedText.length,
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newTyped = e.target.value;
    
    if (!startTime && newTyped.length > 0) {
      setStartTime(Date.now());
    }

    setTypedText(newTyped);
    setLettersTyped(newTyped.length);

    // Check if completed
    if (newTyped.length >= text.length) {
      handleFinish();
    }
  };

  const getCharacterClass = (index: number) => {
    if (index >= typedText.length) return "text-green-700";
    return typedText[index] === text[index] ? "text-green-400" : "text-red-500 bg-red-500/20";
  };

  const progress = (typedText.length / text.length) * 100;

  return (
    <div className="min-h-screen bg-black p-4 relative overflow-hidden">
      {/* Matrix rain */}
      <div className="absolute inset-0 overflow-hidden opacity-10 pointer-events-none">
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

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-6"
        >
          <div className="flex items-center gap-3">
            <img src={player.avatar} alt="Avatar" className="w-10 h-10 rounded-full border-2 border-green-500" />
            <span className="text-green-400 font-mono font-bold">{player.name}</span>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-green-500" />
              <span className="text-green-400 font-mono">{lettersTyped}</span>
              <span className="text-green-700 text-sm font-mono">chars</span>
            </div>
          </div>
        </motion.div>

        {/* Timer */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-6"
        >
          <Card className={`bg-black border-2 ${timeLeft <= 10 ? 'border-red-500 shadow-[0_0_30px_rgba(239,68,68,0.3)]' : 'border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.3)]'}`}>
            <CardContent className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                {timeLeft <= 10 ? (
                  <AlertTriangle className="w-6 h-6 text-red-500 animate-pulse" />
                ) : (
                  <Clock className="w-6 h-6 text-green-500" />
                )}
                <span className={`text-4xl font-mono font-bold ${timeLeft <= 10 ? 'text-red-500' : 'text-green-400'}`}>
                  {timeLeft}s
                </span>
              </div>
              <div className="text-right">
                <p className="text-green-700 text-sm font-mono">// TIME_LIMIT</p>
                <p className="text-green-500 font-mono">60 SECONDS</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Progress bars */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-3 mb-6"
        >
          {/* Player progress */}
          <div className="flex items-center gap-3">
            <img src={player.avatar} alt="You" className="w-8 h-8 rounded-full border border-green-500" />
            <div className="flex-1">
              <div className="h-4 bg-black border border-green-700 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-green-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>
            </div>
            <span className="text-green-400 font-mono text-sm w-12">{Math.round(progress)}%</span>
          </div>

          {/* Opponent progress */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full border border-green-700 bg-black flex items-center justify-center">
              <Target className="w-4 h-4 text-green-600" />
            </div>
            <div className="flex-1">
              <div className="h-4 bg-black border border-green-900 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-green-700"
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(opponentProgress, 100)}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>
            </div>
            <span className="text-green-600 font-mono text-sm w-12">{Math.round(Math.min(opponentProgress, 100))}%</span>
          </div>
        </motion.div>

        {/* Typing area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="bg-black border-2 border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.2)]">
            <CardContent className="p-6">
              {/* Text display */}
              <div className="mb-4 p-4 bg-black border border-green-700 rounded-lg font-mono text-lg leading-relaxed">
                {text.split("").map((char, index) => (
                  <span key={index} className={getCharacterClass(index)}>
                    {char}
                  </span>
                ))}
              </div>

              {/* Hidden input */}
              <textarea
                ref={inputRef}
                value={typedText}
                onChange={handleChange}
                disabled={isFinished}
                className="w-full p-4 bg-black border-2 border-green-700 rounded-lg text-green-400 font-mono focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500 resize-none"
                rows={3}
                placeholder="Start typing here..."
                spellCheck={false}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
              />

              <p className="text-green-700 text-sm mt-2 font-mono text-center">
                // Type the text above. Accuracy matters!
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-3 gap-4 mt-6"
        >
          <Card className="bg-black border border-green-700">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-green-400 font-mono">
                {startTime ? Math.round((typedText.length / 5) / ((Date.now() - startTime) / 60000)) || 0 : 0}
              </p>
              <p className="text-green-700 text-xs font-mono">WPM</p>
            </CardContent>
          </Card>
          <Card className="bg-black border border-green-700">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-green-400 font-mono">
                {typedText.length > 0 
                  ? Math.round((typedText.split("").filter((c, i) => c === text[i]).length / typedText.length) * 100)
                  : 100}%
              </p>
              <p className="text-green-700 text-xs font-mono">ACCURACY</p>
            </CardContent>
          </Card>
          <Card className="bg-black border border-green-700">
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-green-400 font-mono">{typedText.length}</p>
              <p className="text-green-700 text-xs font-mono">CHARS</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center text-green-700 text-sm mt-6 font-mono"
        >
          {"// "}Made by <span className="text-green-500 font-semibold">hohogames</span>
        </motion.p>
      </div>
    </div>
  );
}
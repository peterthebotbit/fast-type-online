import { useState } from "react";
import { motion } from "framer-motion";
import { User, ArrowRight, Image as ImageIcon, Key, LogIn } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Player } from "../types";
import { generatePlayerId, avatarOptions, generateAccountCode, savePlayer } from "../utils/gameUtils";

interface ProfileSetupProps {
  onComplete: (player: Player) => void;
  onSwitchToLogin: () => void;
}

export function ProfileSetup({ onComplete, onSwitchToLogin }: ProfileSetupProps) {
  const [name, setName] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState(avatarOptions[0]);
  const [customAvatar, setCustomAvatar] = useState("");
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [createdCode, setCreatedCode] = useState<string | null>(null);
  const [showCodeScreen, setShowCodeScreen] = useState(false);

  const handleSubmit = () => {
    if (!name.trim()) return;

    const code = generateAccountCode();
    const player: Player = {
      id: generatePlayerId(),
      code: code,
      name: name.trim(),
      avatar: showCustomInput && customAvatar.trim() ? customAvatar.trim() : selectedAvatar,
      customAvatar: showCustomInput && customAvatar.trim() ? customAvatar.trim() : undefined,
      wpm: 0,
      accuracy: 100,
      progress: 0,
      ready: false,
      gamesPlayed: 0,
      gamesWon: 0,
      bestWpm: 0,
      averageWpm: 0,
      totalLettersTyped: 0,
      totalTimePlayed: 0,
      joinDate: Date.now(),
    };

    savePlayer(player);
    setCreatedCode(code);
    setShowCodeScreen(true);
  };

  const handleContinue = () => {
    if (!createdCode) return;
    const player = JSON.parse(localStorage.getItem('typeracer_players') || '[]').find((p: Player) => p.code === createdCode);
    if (player) {
      onComplete(player);
    }
  };

  if (showCodeScreen && createdCode) {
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

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md relative z-10"
        >
          <Card className="bg-black border-2 border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.3)]">
            <CardHeader className="text-center pb-2">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-20 h-20 mx-auto mb-4 bg-green-500/20 border-2 border-green-500 rounded-full flex items-center justify-center"
              >
                <Key className="w-10 h-10 text-green-500" />
              </motion.div>
              <CardTitle className="text-2xl font-bold text-green-400 font-mono">
                {"> "}ACCOUNT_CREATED
              </CardTitle>
              <p className="text-green-700 text-sm font-mono">// Save this code!</p>
            </CardHeader>

            <CardContent className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-center"
              >
                <p className="text-green-600 text-sm font-mono mb-2">// Your account code:</p>
                <div className="bg-black border-2 border-green-500 rounded-lg p-4 shadow-[0_0_20px_rgba(34,197,94,0.3)]">
                  <p className="text-4xl font-bold text-green-400 font-mono tracking-widest">
                    {createdCode.toUpperCase()}
                  </p>
                </div>
                <p className="text-green-700 text-xs font-mono mt-3">
                  ⚠️ Write this down! You need it to log back in.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="bg-green-500/10 border border-green-700 rounded-lg p-3"
              >
                <p className="text-green-500 text-xs font-mono text-center">
                  • Use this code to access your account later<br/>
                  • Your stats and scores will be saved<br/>
                  • Share your code to show off your profile!
                </p>
              </motion.div>

              <Button
                onClick={handleContinue}
                className="w-full bg-green-600 hover:bg-green-500 text-black font-bold py-6 font-mono shadow-[0_0_20px_rgba(34,197,94,0.3)]"
              >
                <ArrowRight className="w-5 h-5 mr-2" />
                {"> "}CONTINUE_TO_GAME
              </Button>

              <p className="text-center text-green-700 text-xs font-mono">
                {"// "}Made by <span className="text-green-500 font-semibold">hohogames</span>
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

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

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md relative z-10"
      >
        <Card className="bg-black border-2 border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.3)]">
          <CardHeader className="text-center pb-2">
            <motion.div
              initial={{ y: -20 }}
              animate={{ y: 0 }}
              className="w-16 h-16 mx-auto mb-4 bg-black border-2 border-green-500 rounded-full flex items-center justify-center"
            >
              <User className="w-8 h-8 text-green-500" />
            </motion.div>
            <CardTitle className="text-2xl font-bold text-green-400 font-mono">
              {"> "}CREATE_PROFILE
            </CardTitle>
            <p className="text-green-700 text-sm font-mono">// Enter your details</p>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Name Input */}
            <div>
              <label className="text-green-500 text-sm mb-2 block font-mono">// Username</label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name..."
                maxLength={20}
                className="bg-black border-green-700 text-green-400 placeholder-green-900 focus:border-green-500 font-mono"
              />
            </div>

            {/* Avatar Selection */}
            <div>
              <label className="text-green-500 text-sm mb-2 block font-mono">// Choose Avatar</label>
              <div className="grid grid-cols-4 gap-2">
                {avatarOptions.map((avatar, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setSelectedAvatar(avatar);
                      setShowCustomInput(false);
                    }}
                    className={`p-1 rounded-lg border-2 transition-all ${
                      selectedAvatar === avatar && !showCustomInput
                        ? "border-green-500 bg-green-500/20"
                        : "border-green-900 hover:border-green-700"
                    }`}
                  >
                    <img src={avatar} alt={`Avatar ${index + 1}`} className="w-12 h-12 rounded-full" />
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Custom Avatar URL */}
            <div>
              <Button
                variant="outline"
                onClick={() => setShowCustomInput(!showCustomInput)}
                className="w-full bg-black border-green-700 text-green-500 hover:bg-green-950 hover:text-green-400 font-mono"
              >
                <ImageIcon className="w-4 h-4 mr-2" />
                {showCustomInput ? "// Hide custom URL" : "// Use custom image URL"}
              </Button>
              
              {showCustomInput && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-3"
                >
                  <Input
                    value={customAvatar}
                    onChange={(e) => setCustomAvatar(e.target.value)}
                    placeholder="Paste image URL..."
                    className="bg-black border-green-700 text-green-400 placeholder-green-900 focus:border-green-500 font-mono"
                  />
                  {customAvatar && (
                    <div className="mt-2 flex justify-center">
                      <img
                        src={customAvatar}
                        alt="Custom avatar preview"
                        className="w-16 h-16 rounded-full border-2 border-green-500 object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                    </div>
                  )}
                </motion.div>
              )}
            </div>

            {/* Submit Button */}
            <Button
              onClick={handleSubmit}
              disabled={!name.trim()}
              className="w-full bg-green-600 hover:bg-green-500 text-black font-bold py-6 font-mono shadow-[0_0_20px_rgba(34,197,94,0.3)] disabled:opacity-30"
            >
              <ArrowRight className="w-5 h-5 mr-2" />
              {"> "}CREATE_ACCOUNT
            </Button>

            {/* Login Link */}
            <div className="text-center">
              <button
                onClick={onSwitchToLogin}
                className="text-green-600 hover:text-green-400 text-sm font-mono flex items-center justify-center gap-2 mx-auto"
              >
                <LogIn className="w-4 h-4" />
                Already have an account? Login with code
              </button>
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
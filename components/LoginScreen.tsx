import { useState } from "react";
import { motion } from "framer-motion";
import { Key, ArrowRight, UserPlus, AlertTriangle } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Player } from "../types";
import { getPlayerByCode } from "../utils/gameUtils";

interface LoginScreenProps {
  onLogin: (player: Player) => void;
  onSwitchToCreate: () => void;
}

export function LoginScreen({ onLogin, onSwitchToCreate }: LoginScreenProps) {
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleLogin = () => {
    if (!code.trim()) {
      setError("Please enter your account code");
      return;
    }

    const player = getPlayerByCode(code.trim());
    
    if (player) {
      onLogin(player);
    } else {
      setError("Invalid code. Please check and try again.");
    }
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
              className="w-16 h-16 mx-auto mb-4 bg-black border-2 border-green-500 rounded-full flex items-center justify-center"
            >
              <Key className="w-8 h-8 text-green-500" />
            </motion.div>
            <CardTitle className="text-2xl font-bold text-green-400 font-mono">
              {"> "}LOGIN
            </CardTitle>
            <p className="text-green-700 text-sm font-mono">// Enter your account code</p>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 bg-red-500/20 border border-red-500 rounded-lg flex items-center gap-2"
              >
                <AlertTriangle className="w-4 h-4 text-red-500" />
                <p className="text-red-400 text-sm font-mono">{error}</p>
              </motion.div>
            )}

            {/* Code Input */}
            <div>
              <label className="text-green-500 text-sm mb-2 block font-mono">// Account Code</label>
              <Input
                value={code}
                onChange={(e) => {
                  setCode(e.target.value.toLowerCase());
                  setError(null);
                }}
                placeholder="e.g., abc1234"
                maxLength={7}
                className="bg-black border-green-700 text-green-400 placeholder-green-900 focus:border-green-500 font-mono text-lg tracking-widest text-center"
              />
            </div>

            {/* Login Button */}
            <Button
              onClick={handleLogin}
              disabled={!code.trim()}
              className="w-full bg-green-600 hover:bg-green-500 text-black font-bold py-6 font-mono shadow-[0_0_20px_rgba(34,197,94,0.3)] disabled:opacity-30"
            >
              <ArrowRight className="w-5 h-5 mr-2" />
              {"> "}LOGIN
            </Button>

            {/* Create Account Link */}
            <div className="text-center">
              <button
                onClick={onSwitchToCreate}
                className="text-green-600 hover:text-green-400 text-sm font-mono flex items-center justify-center gap-2 mx-auto"
              >
                <UserPlus className="w-4 h-4" />
                Don't have an account? Create one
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
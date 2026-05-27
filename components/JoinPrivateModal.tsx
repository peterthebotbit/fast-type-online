import { useState } from "react";
import { motion } from "framer-motion";
import { X, Lock } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";

interface JoinPrivateModalProps {
  onJoin: (code: string) => void;
  onClose: () => void;
}

export function JoinPrivateModal({ onJoin, onClose }: JoinPrivateModalProps) {
  const [code, setCode] = useState("");

  const handleSubmit = () => {
    if (code.length === 6) {
      onJoin(code.toUpperCase());
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        onClick={(e) => e.stopPropagation()}
      >
        <Card className="bg-black border-2 border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.3)] w-full max-w-sm">
          <CardHeader className="relative">
            <button
              onClick={onClose}
              className="absolute right-4 top-4 text-green-600 hover:text-green-400"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-black border-2 border-green-500 rounded-lg flex items-center justify-center">
                <Lock className="w-5 h-5 text-green-500" />
              </div>
              <CardTitle className="text-xl font-bold text-green-400 font-mono">{"> "}JOIN_PRIVATE</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-green-700 text-sm mb-2 block font-mono">// Enter Room Code</label>
              <Input
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="ABC123"
                maxLength={6}
                className="bg-black border-green-700 text-green-400 text-center text-2xl font-mono tracking-wider placeholder:text-green-900 focus:border-green-500"
              />
            </div>
            <Button
              onClick={handleSubmit}
              disabled={code.length !== 6}
              className="w-full bg-green-600 hover:bg-green-500 text-black font-bold disabled:opacity-30 font-mono"
            >
              {"> "}JOIN_ROOM
            </Button>
            <p className="text-green-700 text-xs text-center font-mono">
              // Ask your friend for the 6-character room code
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
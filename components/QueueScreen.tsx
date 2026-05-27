import { useEffect } from "react";
import { motion } from "framer-motion";
import { Users, X } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";

interface QueueScreenProps {
  onMatchFound: () => void;
  onLeave: () => void;
}

export function QueueScreen({ onMatchFound, onLeave }: QueueScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onMatchFound();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onMatchFound]);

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
        className="relative z-10"
      >
        <Card className="bg-black border-2 border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.3)] w-full max-w-md">
          <CardContent className="p-8 text-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-20 h-20 mx-auto mb-6 border-4 border-green-500 border-t-transparent rounded-full"
            />
            
            <h2 className="text-2xl font-bold text-green-400 font-mono mb-2">
              {"> "}FINDING_MATCH
            </h2>
            <p className="text-green-700 font-mono mb-6">// Searching for opponents...</p>

            <div className="flex items-center justify-center gap-2 mb-6">
              <Users className="w-5 h-5 text-green-500" />
              <span className="text-green-400 font-mono">
                {Math.floor(Math.random() * 50) + 100} players online
              </span>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <Button
                onClick={onLeave}
                variant="outline"
                className="bg-black border-green-700 text-green-500 hover:bg-green-950 hover:text-green-400 font-mono"
              >
                <X className="w-4 h-4 mr-2" />
                {"> "}LEAVE_QUEUE
              </Button>
            </motion.div>

            <p className="text-green-700 text-xs font-mono mt-6">
              {"// "}Made by <span className="text-green-500 font-semibold">hohogames</span>
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Image, X, AlertTriangle } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Player, ChatMessage } from "../types";
import { checkBlockedContent, isOnCooldown, setCooldown } from "../utils/moderation";
import { generatePlayerId } from "../utils/gameUtils";

interface LiveChatProps {
  player: Player;
  messages: ChatMessage[];
  onSendMessage: (message: ChatMessage) => void;
}

export function LiveChat({ player, messages, onSendMessage }: LiveChatProps) {
  const [inputValue, setInputValue] = useState("");
  const [showImageInput, setShowImageInput] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [showRules, setShowRules] = useState(false);
  const [warningMessage, setWarningMessage] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Ensure messages is always an array
  const safeMessages = Array.isArray(messages) ? messages : [];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [safeMessages]);

  const handleSendText = () => {
    if (!inputValue.trim()) return;

    // Check cooldown
    const { onCooldown, remainingMinutes, remainingSeconds } = isOnCooldown(player.id);
    if (onCooldown) {
      setWarningMessage(`You are on cooldown for ${remainingMinutes}m ${remainingSeconds}s more.`);
      setTimeout(() => setWarningMessage(null), 3000);
      setInputValue("");
      return;
    }

    // Check for blocked content
    const { isBlocked, matchedWord } = checkBlockedContent(inputValue);
    
    if (isBlocked) {
      setCooldown(player.id);
      setWarningMessage(`⚠️ Blocked content detected: "${matchedWord}". You've received a 14-minute cooldown for violating community guidelines.`);
      setTimeout(() => setWarningMessage(null), 5000);
      setInputValue("");
      return;
    }

    const newMessage: ChatMessage = {
      id: generatePlayerId(),
      playerId: player.id,
      playerName: player.name,
      playerAvatar: player.avatar,
      content: inputValue.trim(),
      type: 'text',
      timestamp: Date.now(),
    };

    onSendMessage(newMessage);
    setInputValue("");
  };

  const handleSendImage = () => {
    if (!imageUrl.trim()) return;

    // Check cooldown
    const { onCooldown, remainingMinutes, remainingSeconds } = isOnCooldown(player.id);
    if (onCooldown) {
      setWarningMessage(`You are on cooldown for ${remainingMinutes}m ${remainingSeconds}s more.`);
      setTimeout(() => setWarningMessage(null), 3000);
      setImageUrl("");
      setShowImageInput(false);
      return;
    }

    const newMessage: ChatMessage = {
      id: generatePlayerId(),
      playerId: player.id,
      playerName: player.name,
      playerAvatar: player.avatar,
      content: imageUrl.trim(),
      type: 'image',
      timestamp: Date.now(),
    };

    onSendMessage(newMessage);
    setImageUrl("");
    setShowImageInput(false);
  };

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <Card className="bg-black border-2 border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.2)] h-full flex flex-col">
      <CardHeader className="pb-2 flex-shrink-0">
        <div className="flex items-center justify-between">
          <CardTitle className="text-green-400 font-mono text-lg">{"> "}LIVE_CHAT</CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowRules(!showRules)}
            className="text-green-600 hover:text-green-400 font-mono text-xs"
          >
            {showRules ? "// Hide rules" : "// Show rules"}
          </Button>
        </div>
        
        {showRules && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-2 p-3 bg-black border border-green-700 rounded-lg text-xs font-mono"
          >
            <p className="text-green-500 font-bold mb-2">// COMMUNITY RULES:</p>
            <ul className="text-green-600 space-y-1">
              <li>• No bullying or harassment</li>
              <li>• No racism or discrimination</li>
              <li>• No criticism or hate speech</li>
              <li>• No doxing or sharing addresses</li>
              <li>• No personal information (phone, email, IP)</li>
              <li>• Be respectful to everyone</li>
              <li className="text-green-500 mt-2">⚠️ Violations = 14 min cooldown</li>
            </ul>
          </motion.div>
        )}
      </CardHeader>

      <CardContent className="flex-1 flex flex-col min-h-0 p-4 pt-0">
        {/* Warning message */}
        <AnimatePresence>
          {warningMessage && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-2 p-2 bg-red-500/20 border border-red-500 rounded-lg flex items-center gap-2"
            >
              <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0" />
              <p className="text-red-400 text-xs font-mono">{warningMessage}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Messages area */}
        <div className="flex-1 overflow-y-auto space-y-2 mb-3 min-h-[200px] max-h-[400px]">
          <AnimatePresence initial={false}>
            {safeMessages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-2 ${msg.playerId === player.id ? 'flex-row-reverse' : ''}`}
              >
                <img
                  src={msg.playerAvatar}
                  alt={msg.playerName}
                  className="w-8 h-8 rounded-full border border-green-500 flex-shrink-0"
                />
                <div className={`max-w-[70%] ${msg.playerId === player.id ? 'text-right' : ''}`}>
                  <div className="flex items-center gap-2 mb-1">
                    {msg.playerId === player.id && (
                      <span className="text-green-700 text-xs font-mono">{formatTime(msg.timestamp)}</span>
                    )}
                    <span className={`text-xs font-mono ${msg.playerId === player.id ? 'text-green-400' : 'text-green-500'}`}>
                      {msg.playerName}
                    </span>
                    {msg.playerId !== player.id && (
                      <span className="text-green-700 text-xs font-mono">{formatTime(msg.timestamp)}</span>
                    )}
                  </div>
                  <div className={`p-2 rounded-lg border ${
                    msg.playerId === player.id
                      ? 'bg-green-500/10 border-green-500'
                      : 'bg-black border-green-700'
                  }`}>
                    {msg.type === 'image' ? (
                      <img
                        src={msg.content}
                        alt="Shared image"
                        className="max-w-full rounded max-h-32 object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect fill="%230d1117" width="100" height="100"/><text fill="%2316a34a" x="50%" y="50%" text-anchor="middle" dy=".3em" font-family="monospace" font-size="12">Invalid Image</text></svg>';
                        }}
                      />
                    ) : (
                      <p className="text-green-400 text-sm font-mono break-words">{msg.content}</p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>

        {/* Image input */}
        <AnimatePresence>
          {showImageInput && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-2"
            >
              <div className="flex gap-2">
                <Input
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="Paste image URL..."
                  className="bg-black border-green-700 text-green-400 placeholder-green-900 font-mono text-sm"
                />
                <Button
                  onClick={handleSendImage}
                  size="sm"
                  className="bg-green-600 hover:bg-green-500 text-black font-mono"
                >
                  Send
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Input area */}
        <div className="flex gap-2 flex-shrink-0">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowImageInput(!showImageInput)}
            className="bg-black border-green-700 text-green-500 hover:bg-green-950 hover:text-green-400"
          >
            {showImageInput ? <X className="w-4 h-4" /> : <Image className="w-4 h-4" />}
          </Button>
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendText()}
            placeholder="Type a message..."
            className="bg-black border-green-700 text-green-400 placeholder-green-900 font-mono"
          />
          <Button
            onClick={handleSendText}
            size="sm"
            className="bg-green-600 hover:bg-green-500 text-black font-mono"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>

        {/* Online indicator */}
        <div className="mt-2 flex items-center justify-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-green-700 text-xs font-mono">
            // Live • {Math.floor(Math.random() * 50) + 100} online
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
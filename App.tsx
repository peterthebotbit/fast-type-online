import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import { Player, GameRoom, GameState, LeaderboardEntry, ChatMessage } from "./types";
import { generateRoomCode, getRandomText, generateLeaderboard, generateChatMessages, savePlayer } from "./utils/gameUtils";
import { ProfileSetup } from "./components/ProfileSetup";
import { LoginScreen } from "./components/LoginScreen";
import { MainMenu } from "./components/MainMenu";
import { QueueScreen } from "./components/QueueScreen";
import { PrivateLobby } from "./components/PrivateLobby";
import { TypingGame } from "./components/TypingGame";
import { ResultsScreen } from "./components/ResultsScreen";
import { PlayerProfile } from "./components/PlayerProfile";
import { JoinPrivateModal } from "./components/JoinPrivateModal";

export default function App() {
  const [gameState, setGameState] = useState<GameState>({
    phase: "profile",
    player: null,
    room: null,
    isHost: false,
    viewedPlayer: null,
  });
  
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [gameStats, setGameStats] = useState<{ wpm: number; accuracy: number; time: number; lettersTyped: number } | null>(null);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);

  const handleProfileComplete = (player: Player) => {
    setGameState({ ...gameState, player, phase: "menu" });
    setLeaderboard(generateLeaderboard(player.name, player.code));
    setChatMessages(generateChatMessages());
  };

  const handleLogin = (player: Player) => {
    setGameState({ ...gameState, player, phase: "menu" });
    setLeaderboard(generateLeaderboard(player.name, player.code));
    setChatMessages(generateChatMessages());
  };

  const handleSwitchToLogin = () => {
    setGameState({ ...gameState, phase: "login" });
  };

  const handleSwitchToCreate = () => {
    setGameState({ ...gameState, phase: "profile" });
  };

  const handleFindMatch = () => {
    setGameState({ ...gameState, phase: "queue" });
  };

  const handleMatchFound = useCallback(() => {
    if (!gameState.player) return;
    
    const opponentPlayer: Player = {
      id: "opponent_" + Math.random().toString(36).substring(2, 9),
      code: generateRoomCode().toLowerCase(),
      name: "SpeedDemon",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=SpeedDemon&backgroundColor=0d1117",
      wpm: 0,
      accuracy: 100,
      progress: 0,
      ready: true,
      gamesPlayed: 45,
      gamesWon: 32,
      bestWpm: 98,
      averageWpm: 72,
      totalLettersTyped: 12500,
      totalTimePlayed: 7200,
      joinDate: Date.now() - 86400000 * 30,
    };

    const room: GameRoom = {
      code: generateRoomCode(),
      host: gameState.player.id,
      players: [gameState.player, opponentPlayer],
      status: "playing",
      text: getRandomText(),
      createdAt: Date.now(),
    };

    setGameState({
      ...gameState,
      room,
      phase: "game",
    });
  }, [gameState]);

  const handleCreatePrivate = () => {
    if (!gameState.player) return;

    const room: GameRoom = {
      code: generateRoomCode(),
      host: gameState.player.id,
      players: [gameState.player],
      status: "waiting",
      text: getRandomText(),
      createdAt: Date.now(),
    };

    setGameState({
      ...gameState,
      room,
      isHost: true,
      phase: "lobby",
    });
  };

  const handleJoinPrivate = (code: string) => {
    if (!gameState.player) return;

    const hostPlayer: Player = {
      id: "host_" + Math.random().toString(36).substring(2, 9),
      code: generateRoomCode().toLowerCase(),
      name: "KeyMaster",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=KeyMaster&backgroundColor=0d1117",
      wpm: 0,
      accuracy: 100,
      progress: 0,
      ready: true,
      gamesPlayed: 67,
      gamesWon: 45,
      bestWpm: 105,
      averageWpm: 78,
      totalLettersTyped: 18900,
      totalTimePlayed: 10800,
      joinDate: Date.now() - 86400000 * 45,
    };

    const room: GameRoom = {
      code,
      host: hostPlayer.id,
      players: [hostPlayer, gameState.player],
      status: "waiting",
      text: getRandomText(),
      createdAt: Date.now(),
    };

    setGameState({
      ...gameState,
      room,
      isHost: false,
      phase: "lobby",
    });
    setShowJoinModal(false);
  };

  const handleStartGame = () => {
    if (!gameState.room) return;
    
    setGameState({
      ...gameState,
      room: { ...gameState.room, status: "playing" },
      phase: "game",
    });
  };

  const handleGameFinish = (stats: { wpm: number; accuracy: number; time: number; lettersTyped: number }) => {
    if (!gameState.player) return;
    
    setGameStats(stats);
    
    const updatedPlayer: Player = {
      ...gameState.player,
      gamesPlayed: gameState.player.gamesPlayed + 1,
      gamesWon: stats.wpm > 70 ? gameState.player.gamesWon + 1 : gameState.player.gamesWon,
      bestWpm: Math.max(gameState.player.bestWpm, stats.wpm),
      averageWpm: Math.round((gameState.player.averageWpm * gameState.player.gamesPlayed + stats.wpm) / (gameState.player.gamesPlayed + 1)),
      totalLettersTyped: gameState.player.totalLettersTyped + stats.lettersTyped,
      totalTimePlayed: gameState.player.totalTimePlayed + stats.time,
    };
    
    savePlayer(updatedPlayer);
    setGameState({ ...gameState, player: updatedPlayer, phase: "results" });
    
    setLeaderboard(prev => {
      const updated = prev.map(entry => 
        entry.isYou 
          ? { ...entry, wpm: stats.wpm, accuracy: stats.accuracy, lettersTyped: stats.lettersTyped, time: stats.time }
          : entry
      );
      return updated.sort((a, b) => b.wpm - a.wpm).map((e, i) => ({ ...e, rank: i + 1 }));
    });
  };

  const handlePlayAgain = () => {
    setGameStats(null);
    setGameState({
      ...gameState,
      room: null,
      phase: "menu",
    });
  };

  const handleMainMenu = () => {
    setGameStats(null);
    setGameState({
      phase: "menu",
      player: gameState.player,
      room: null,
      isHost: false,
      viewedPlayer: null,
    });
  };

  const handleLeaveQueue = () => {
    setGameState({ ...gameState, phase: "menu" });
  };

  const handleLeaveLobby = () => {
    setGameState({
      ...gameState,
      room: null,
      isHost: false,
      phase: "menu",
    });
  };

  const handleRoomUpdate = (room: GameRoom) => {
    setGameState({ ...gameState, room });
  };

  const handleSendMessage = (message: ChatMessage) => {
    setChatMessages(prev => [...prev, message]);
  };

  const handleViewProfile = (playerCode: string) => {
    const players = JSON.parse(localStorage.getItem('typeracer_players') || '[]');
    const viewedPlayer = players.find((p: Player) => p.code === playerCode);
    if (viewedPlayer) {
      setGameState({ ...gameState, phase: "profile-view", viewedPlayer });
    }
  };

  const handleBackFromProfile = () => {
    setGameState({ ...gameState, phase: "menu", viewedPlayer: null });
  };

  const handleLogout = () => {
    setGameState({
      phase: "profile",
      player: null,
      room: null,
      isHost: false,
      viewedPlayer: null,
    });
  };

  return (
    <AnimatePresence mode="wait">
      {gameState.phase === "profile" && (
        <ProfileSetup 
          key="profile" 
          onComplete={handleProfileComplete} 
          onSwitchToLogin={handleSwitchToLogin}
        />
      )}

      {gameState.phase === "login" && (
        <LoginScreen 
          key="login" 
          onLogin={handleLogin}
          onSwitchToCreate={handleSwitchToCreate}
        />
      )}

      {gameState.phase === "menu" && gameState.player && (
        <MainMenu
          key="menu"
          player={gameState.player}
          leaderboard={leaderboard}
          chatMessages={chatMessages}
          onFindMatch={handleFindMatch}
          onCreatePrivate={handleCreatePrivate}
          onJoinPrivate={() => setShowJoinModal(true)}
          onSendMessage={handleSendMessage}
          onViewProfile={handleViewProfile}
          onLogout={handleLogout}
        />
      )}

      {gameState.phase === "queue" && (
        <QueueScreen
          key="queue"
          onMatchFound={handleMatchFound}
          onLeave={handleLeaveQueue}
        />
      )}

      {gameState.phase === "lobby" && gameState.room && (
        <PrivateLobby
          key="lobby"
          room={gameState.room}
          isHost={gameState.isHost}
          onStartGame={handleStartGame}
          onLeave={handleLeaveLobby}
          onRoomUpdate={handleRoomUpdate}
        />
      )}

      {gameState.phase === "game" && gameState.room && (
        <TypingGame
          key="game"
          room={gameState.room}
          player={gameState.player!}
          onFinish={handleGameFinish}
        />
      )}

      {gameState.phase === "results" && gameStats && gameState.player && (
        <ResultsScreen
          key="results"
          stats={gameStats}
          player={gameState.player}
          room={gameState.room}
          onPlayAgain={handlePlayAgain}
          onMainMenu={handleMainMenu}
        />
      )}

      {gameState.phase === "profile-view" && gameState.viewedPlayer && (
        <PlayerProfile
          key="profile-view"
          player={gameState.viewedPlayer}
          isOwnProfile={gameState.viewedPlayer.code === gameState.player?.code}
          onBack={handleBackFromProfile}
        />
      )}

      {showJoinModal && (
        <JoinPrivateModal
          onJoin={handleJoinPrivate}
          onClose={() => setShowJoinModal(false)}
        />
      )}
    </AnimatePresence>
  );
}
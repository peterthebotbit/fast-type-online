// Blocked words list - comprehensive
const blockedWords = [
  // Bullying/Harassment
  'bully', 'bullying', 'bullied', 'harass', 'harassment',
  // Racism/Discrimination
  'racist', 'racism', 'racial', 'discriminate', 'discrimination',
  'sexist', 'sexism', 'homophob', 'transphob', 'nazi', 'fascist',
  // Criticism/Hate
  'criticize', 'criticism', 'critic', 'hate', 'hateful', 'loser',
  'stupid', 'idiot', 'dumb', 'ugly', 'fat', 'worthless',
  // Doxing/Personal Info
  'dox', 'doxing', 'doxxing', 'address', 'location', 'phone',
  // Violence/Threats
  'kill', 'die', 'death', 'threat', 'threaten', 'assault', 'abuse',
  // Drugs/Illegal
  'drug', 'drugs', 'cocaine', 'heroin', 'meth', 'weapon', 'gun', 'bomb',
  // Adult Content
  'nude', 'naked', 'porn', 'sex',
  // Profanity
  'fuck', 'shit', 'damn', 'hell', 'ass', 'bastard', 'bitch', 'crap',
  'piss', 'dick', 'cock', 'pussy', 'whore', 'slut', 'fag', 'retard',
];

// Check if message contains blocked content
export const checkBlockedContent = (message: string): { isBlocked: boolean; matchedWord: string | null } => {
  const lowerMessage = message.toLowerCase();
  
  for (const word of blockedWords) {
    const regex = new RegExp(`\\b${word}\\b`, 'i');
    if (regex.test(lowerMessage)) {
      return { isBlocked: true, matchedWord: word };
    }
  }
  
  // Check for addresses (street patterns)
  const addressPattern = /\d+\s+[a-zA-Z]+\s+(street|st|avenue|ave|road|rd|lane|ln|drive|dr|blvd|boulevard|way|court|ct|place|pl)/i;
  if (addressPattern.test(message)) {
    return { isBlocked: true, matchedWord: 'address' };
  }
  
  // Check for phone numbers
  const phonePattern = /(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/;
  if (phonePattern.test(message)) {
    return { isBlocked: true, matchedWord: 'phone number' };
  }
  
  // Check for emails
  const emailPattern = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
  if (emailPattern.test(message)) {
    return { isBlocked: true, matchedWord: 'email' };
  }
  
  // Check for IP addresses
  const ipPattern = /\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/;
  if (ipPattern.test(message)) {
    return { isBlocked: true, matchedWord: 'IP address' };
  }
  
  return { isBlocked: false, matchedWord: null };
};

// Cooldown tracking - 14 minutes
const cooldownMap = new Map<string, number>();

export const setCooldown = (playerId: string) => {
  cooldownMap.set(playerId, Date.now() + (14 * 60 * 1000)); // 14 minutes
};

export const isOnCooldown = (playerId: string): { onCooldown: boolean; remainingMinutes: number; remainingSeconds: number } => {
  const cooldownEnd = cooldownMap.get(playerId);
  if (!cooldownEnd) return { onCooldown: false, remainingMinutes: 0, remainingSeconds: 0 };
  
  const now = Date.now();
  if (now >= cooldownEnd) {
    cooldownMap.delete(playerId);
    return { onCooldown: false, remainingMinutes: 0, remainingSeconds: 0 };
  }
  
  const remainingMs = cooldownEnd - now;
  const remainingMinutes = Math.floor(remainingMs / 60000);
  const remainingSeconds = Math.floor((remainingMs % 60000) / 1000);
  return { onCooldown: true, remainingMinutes, remainingSeconds };
};

export const clearCooldown = (playerId: string) => {
  cooldownMap.delete(playerId);
};
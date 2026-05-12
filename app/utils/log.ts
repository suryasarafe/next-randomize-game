"use client"
import { useState } from "react";

export const BattleLogging = () => {
  const [battleLog, setBattleLog] = useState<string[]>([]);

  const writeLog = (log: string) => {
    setBattleLog(prev => {
      const str = `Log.${prev.length+1}: ${log}`;
      return [str, ...prev]
    });
  }

  const clearLog = () => {
    setBattleLog([]);
  }
  return {
    battleLog,
    writeLog,
    clearLog,
  }
}
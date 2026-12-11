import * as SQLite from "expo-sqlite";
import { Skill, StudyLog } from "../types/StudyLog";

const db = SQLite.openDatabaseSync("ielts_tracker.db");

export function initDatabase() {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS study_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      skill TEXT NOT NULL,
      minutes INTEGER NOT NULL,
      date TEXT NOT NULL,
      note TEXT NOT NULL DEFAULT ''
    );
  `);
}

export function getAllLogs(): StudyLog[] {
  return db.getAllSync<StudyLog>(
    "SELECT * FROM study_logs ORDER BY date DESC, id DESC"
  );
}

export function insertLog(
  skill: Skill,
  minutes: number,
  date: string,
  note: string
) {
  db.runSync(
    "INSERT INTO study_logs (skill, minutes, date, note) VALUES (?, ?, ?, ?)",
    [skill, minutes, date, note]
  );
}

export function deleteLogById(id: number) {
  db.runSync("DELETE FROM study_logs WHERE id = ?", [id]);
}
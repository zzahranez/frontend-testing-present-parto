interface PresenceToday {
  pagi: string;
  sore: string;
}

interface MonthlySummary {
  hadir: number;
  sakit: number;
  tidak_hadir: number;
  terlambat: number;
}

interface LastWeekActivity {
  tanggal: string;       // ISO date string, ex: "2025-07-15T00:00:00Z"
  jam_masuk: string;     // Time string, ex: "07:30:00"
  jam_pulang: string;    // Time string, ex: "16:05:00"
  status: string;        // ex: "Hadir"
}

export interface DataUsers {
  user_name: string;
  presence_today: PresenceToday;
  monthly_summary: MonthlySummary;
  last_week_activities : LastWeekActivity[]; // <--- pakai underscore!
}
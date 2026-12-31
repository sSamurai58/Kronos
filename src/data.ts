export const periods = ["День", "Неделя", "Месяц", "Год", "Всё время"] as const;
export type Period = (typeof periods)[number];

export type ScreenName = "auth" | "home" | "finance" | "habits" | "sport" | "settings";

export const demoProfile = { name: "Алексей", letter: "А", level: 5, exp: 40 };

export const demoFinance: Record<Period, { spend: number; income: number; rows: [string, string, number][] }> = {
  День: { spend: 1840, income: 0, rows: [["Продукты", "Расход", -1500], ["Кофе", "Расход", -280], ["Проезд", "Расход", -60]] },
  Неделя: { spend: 9620, income: 0, rows: [["Продукты", "Расход", -4200], ["Транспорт", "Расход", -980], ["Кафе", "Расход", -1440], ["Дом", "Расход", -3000]] },
  Месяц: { spend: 38400, income: 72000, rows: [["Зарплата", "Доход", 72000], ["Продукты", "Расход", -16800], ["Жильё", "Расход", -15000], ["Транспорт", "Расход", -6600]] },
  Год: { spend: 412000, income: 864000, rows: [["Доход за год", "Доход", 864000], ["Расход за год", "Расход", -412000]] },
  "Всё время": { spend: 690000, income: 1410000, rows: [["Доход", "Доход", 1410000], ["Расход", "Расход", -690000]] },
};

export const demoHabits: [string, "want" | "avoid", string, boolean][] = [
  ["water", "want", "Выпить воду", true],
  ["warmup", "want", "Зарядка", false],
  ["read", "want", "Чтение", true],
  ["sweet", "avoid", "Сладкое вечером", false],
];

export const demoHabitStats: Record<Exclude<Period, "День">, string> = {
  Неделя: "71%",
  Месяц: "64%",
  Год: "58%",
  "Всё время": "61%",
};

export const demoSportStats: Record<Period, string> = {
  День: "1",
  Неделя: "4",
  Месяц: "16",
  Год: "140",
  "Всё время": "210",
};

export function money(value: number): string {
  const sign = value > 0 ? "+" : value < 0 ? "−" : "";
  return `${sign}${Math.abs(value).toLocaleString("ru-RU")} ₽`;
}

import { useMemo, useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
  type TextStyle,
  type ViewStyle,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider, useSafeAreaInsets } from "react-native-safe-area-context";
import {
  demoFinance,
  demoHabitStats,
  demoHabits,
  demoProfile,
  demoSportStats,
  money,
  periods,
  type Period,
  type ScreenName,
} from "./src/data";
import { IconTile, type IconName } from "./src/icons";
import { resolvePalette, themes, type Palette, type ThemeName } from "./src/theme";

const fontFamily = Platform.select({
  web: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Segoe UI", sans-serif',
  default: undefined,
});

const sectionScreens: ScreenName[] = ["finance", "habits", "sport", "settings"];
const navItems: [ScreenName, string][] = [
  ["home", "Главная"],
  ["finance", "Финансы"],
  ["sport", "Спорт"],
  ["habits", "Привычки"],
  ["settings", "Настройки"],
];

export default function App() {
  return (
    <SafeAreaProvider>
      <KronosApp />
    </SafeAreaProvider>
  );
}

function KronosApp() {
  const insets = useSafeAreaInsets();
  const systemScheme = useColorScheme();
  const [screen, setScreen] = useState<ScreenName>("auth");
  const [period, setPeriod] = useState<Period>("День");
  const [theme, setTheme] = useState<ThemeName>("Как в системе");
  const [logout, setLogout] = useState(false);
  const [checks, setChecks] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(demoHabits.map(([id, , , on]) => [id, on])),
  );

  const palette = useMemo(
    () => resolvePalette(theme, systemScheme === "dark"),
    [theme, systemScheme],
  );

  const habitDone = demoHabits.filter(([id]) => checks[id]).length;

  function go(next: ScreenName) {
    setScreen(next);
    setLogout(false);
  }

  return (
    <View style={[styles.root, { backgroundColor: palette.bg, paddingTop: insets.top }]}>
      <StatusBar style={palette.scheme === "dark" ? "light" : "dark"} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.column}>
          {screen === "auth" ? <AuthScreen palette={palette} onEnter={() => go("home")} /> : null}
          {screen === "home" ? (
            <HomeScreen palette={palette} habitDone={habitDone} onGo={go} />
          ) : null}
          {screen === "finance" ? (
            <FinanceScreen palette={palette} period={period} onPeriod={setPeriod} />
          ) : null}
          {screen === "habits" ? (
            <HabitsScreen
              palette={palette}
              period={period}
              checks={checks}
              habitDone={habitDone}
              onPeriod={setPeriod}
              onToggle={(id) => setChecks((current) => ({ ...current, [id]: !current[id] }))}
            />
          ) : null}
          {screen === "sport" ? <SportScreen palette={palette} period={period} onPeriod={setPeriod} /> : null}
          {screen === "settings" ? (
            <SettingsScreen palette={palette} theme={theme} onTheme={setTheme} onLogout={() => setLogout(true)} />
          ) : null}
        </View>
      </ScrollView>
      {sectionScreens.includes(screen) ? (
        <View style={[styles.tabbar, { paddingBottom: Math.max(16, insets.bottom), backgroundColor: palette.bg }]}>
          <View style={[styles.nav, { backgroundColor: palette.card, borderColor: palette.line }]}>
            {navItems.map(([id, label]) => {
              const active = id === screen;
              return (
                <Pressable
                  key={id}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                  onPress={() => go(id)}
                  style={({ pressed }) => [
                    styles.navItem,
                    active ? { backgroundColor: palette.tile } : null,
                    pressed ? styles.pressed : null,
                  ]}
                >
                  <Text style={[styles.navLabel, { color: active ? palette.accent : palette.secondary, fontFamily }]}>
                    {label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      ) : null}
      {logout && screen === "settings" ? (
        <View style={styles.logoutLayer}>
          <View style={[styles.sheet, { backgroundColor: palette.card, borderColor: palette.line }]}>
            <Text style={[styles.sheetTitle, { color: palette.text, fontFamily }]}>Выйти из аккаунта?</Text>
            <View style={styles.sheetActions}>
              <Pressable
                accessibilityRole="button"
                onPress={() => go("auth")}
                style={({ pressed }) => [
                  styles.button,
                  { backgroundColor: palette.accent },
                  pressed ? styles.pressed : null,
                ]}
              >
                <Text style={[styles.buttonLabel, { color: palette.accentText, fontFamily }]}>Выйти</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                onPress={() => setLogout(false)}
                style={({ pressed }) => [
                  styles.button,
                  styles.ghost,
                  { backgroundColor: palette.card, borderColor: palette.line },
                  pressed ? styles.pressed : null,
                ]}
              >
                <Text style={[styles.buttonLabel, { color: palette.text, fontFamily }]}>Отмена</Text>
              </Pressable>
            </View>
          </View>
        </View>
      ) : null}
    </View>
  );
}

function AuthScreen({ palette, onEnter }: { palette: Palette; onEnter: () => void }) {
  return (
    <View style={styles.auth}>
      <View style={styles.brand}>
        <Text style={[styles.display, { color: palette.text, fontFamily }]}>Kronos</Text>
        <Text style={[styles.caption, { color: palette.secondary, fontFamily }]}>Финансы, тренировки и привычки</Text>
      </View>
      <View style={styles.authActions}>
        <AuthButton label="Войти через Apple" onPress={onEnter} background={palette.scheme === "dark" ? "#ffffff" : "#000000"} color={palette.scheme === "dark" ? "#000000" : "#ffffff"} />
        <AuthButton label="Войти через Google" onPress={onEnter} background="#ffffff" color="#1a73e8" border="rgba(23, 23, 23, 0.12)" />
        <AuthButton label="Войти через VK" onPress={onEnter} background="#0066dd" color="#ffffff" />
        <AuthButton label="Войти через Telegram" onPress={onEnter} background="#167aa8" color="#ffffff" />
        <View style={styles.reserve}>
          <AuthButton label="Войти по почте или номеру телефона" onPress={onEnter} background={palette.card} color={palette.secondary} border={palette.line} />
        </View>
      </View>
    </View>
  );
}

function AuthButton({
  label,
  onPress,
  background,
  color,
  border,
}: {
  label: string;
  onPress: () => void;
  background: string;
  color: string;
  border?: string;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: background, borderColor: border ?? background, borderWidth: border ? 1 : 0 },
        pressed ? styles.pressed : null,
      ]}
    >
      <Text style={[styles.buttonLabel, { color, fontFamily }]}>{label}</Text>
    </Pressable>
  );
}

function HomeScreen({
  palette,
  habitDone,
  onGo,
}: {
  palette: Palette;
  habitDone: number;
  onGo: (screen: ScreenName) => void;
}) {
  const day = demoFinance["День"];
  return (
    <View style={styles.screen}>
      <View style={styles.profile}>
        <View style={styles.grow}>
          <Text style={[styles.display, { color: palette.text, fontFamily }]}>{demoProfile.name}</Text>
          <Text style={[styles.caption, { color: palette.secondary, fontFamily }]}>
            Уровень {demoProfile.level} · {demoProfile.exp} exp
          </Text>
        </View>
        <View style={[styles.avatar, { backgroundColor: palette.accent }]}>
          <Text style={[styles.avatarLetter, { color: palette.accentText, fontFamily }]}>{demoProfile.letter}</Text>
        </View>
      </View>
      <View style={styles.statGrid}>
        <StatTile palette={palette} icon="level" value={String(demoProfile.level)} label="Уровень" />
        <StatTile palette={palette} icon="exp" value={String(demoProfile.exp)} label="exp" />
      </View>
      <RowCard palette={palette} icon="wallet" title="Финансы" subtitle={`Расход за день ${money(-day.spend)}`} onPress={() => onGo("finance")} />
      <RowCard palette={palette} icon="sport" title="Спорт" subtitle="Сегодня отмечено" onPress={() => onGo("sport")} />
      <RowCard palette={palette} icon="habits" title="Привычки" subtitle={`${habitDone} из ${demoHabits.length} сегодня`} onPress={() => onGo("habits")} />
      <Pressable
        accessibilityRole="button"
        onPress={() => onGo("settings")}
        style={({ pressed }) => [
          styles.button,
          styles.ghost,
          { backgroundColor: palette.card, borderColor: palette.line },
          pressed ? styles.pressed : null,
        ]}
      >
        <Text style={[styles.buttonLabel, { color: palette.secondary, fontFamily }]}>Настройки</Text>
      </Pressable>
    </View>
  );
}

function FinanceScreen({
  palette,
  period,
  onPeriod,
}: {
  palette: Palette;
  period: Period;
  onPeriod: (period: Period) => void;
}) {
  const demo = demoFinance[period];
  return (
    <View style={styles.screen}>
      <Text style={[styles.display, styles.sectionTitle, { color: palette.text, fontFamily }]}>Финансы</Text>
      <PeriodBar palette={palette} period={period} onPeriod={onPeriod} />
      <View style={[styles.card, { backgroundColor: palette.card, borderColor: palette.line }]}>
        <Text style={[styles.kicker, { color: palette.secondary, fontFamily }]}>Итог за период</Text>
        <Text style={[styles.stat, { color: palette.accent, fontFamily }]}>{money(demo.income - demo.spend)}</Text>
        <Text style={[styles.caption, { color: palette.secondary, fontFamily }]}>
          Расход {money(-demo.spend)} · доход {money(demo.income)}
        </Text>
      </View>
      <View style={[styles.card, { backgroundColor: palette.card, borderColor: palette.line }]}>
        {demo.rows.map(([name, kind, sum], index) => (
          <View
            key={name}
            style={[styles.row, index < demo.rows.length - 1 ? { borderBottomColor: palette.line, borderBottomWidth: 1 } : null]}
          >
            <View style={styles.grow}>
              <Text style={[styles.rowTitle, { color: palette.text, fontFamily }]}>{name}</Text>
              <Text style={[styles.caption, { color: palette.secondary, fontFamily }]}>{kind}</Text>
            </View>
            <Text style={[styles.sum, { color: sum > 0 ? palette.success : palette.text, fontFamily }]}>{money(sum)}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

function HabitsScreen({
  palette,
  period,
  checks,
  habitDone,
  onPeriod,
  onToggle,
}: {
  palette: Palette;
  period: Period;
  checks: Record<string, boolean>;
  habitDone: number;
  onPeriod: (period: Period) => void;
  onToggle: (id: string) => void;
}) {
  const percent = period === "День" ? `${Math.round((habitDone / demoHabits.length) * 100)}%` : demoHabitStats[period];
  return (
    <View style={styles.screen}>
      <Text style={[styles.display, styles.sectionTitle, { color: palette.text, fontFamily }]}>Привычки</Text>
      <HabitGroup palette={palette} title="Хочу" group="want" checks={checks} onToggle={onToggle} />
      <HabitGroup palette={palette} title="Не хочу" group="avoid" checks={checks} onToggle={onToggle} />
      <PeriodBar palette={palette} period={period} onPeriod={onPeriod} />
      <View style={[styles.card, { backgroundColor: palette.card, borderColor: palette.line }]}>
        <Text style={[styles.kicker, { color: palette.secondary, fontFamily }]}>Выполнение за период</Text>
        <Text style={[styles.stat, { color: palette.accent, fontFamily }]}>{percent}</Text>
      </View>
    </View>
  );
}

function HabitGroup({
  palette,
  title,
  group,
  checks,
  onToggle,
}: {
  palette: Palette;
  title: string;
  group: "want" | "avoid";
  checks: Record<string, boolean>;
  onToggle: (id: string) => void;
}) {
  const items = demoHabits.filter(([, kind]) => kind === group);
  return (
    <View style={[styles.card, { backgroundColor: palette.card, borderColor: palette.line }]}>
      <Text style={[styles.kicker, { color: palette.secondary, fontFamily }]}>{title}</Text>
      {items.map(([id, , label], index) => {
        const on = Boolean(checks[id]);
        return (
          <Pressable
            key={id}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: on }}
            onPress={() => onToggle(id)}
            style={({ pressed }) => [
              styles.row,
              index < items.length - 1 ? { borderBottomColor: palette.line, borderBottomWidth: 1 } : null,
              pressed ? styles.pressed : null,
            ]}
          >
            <View style={[styles.box, { borderColor: on ? palette.accent : palette.line, backgroundColor: on ? palette.accent : "transparent" }]} />
            <Text style={[styles.rowTitle, { color: palette.text, fontFamily }]}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function SportScreen({
  palette,
  period,
  onPeriod,
}: {
  palette: Palette;
  period: Period;
  onPeriod: (period: Period) => void;
}) {
  return (
    <View style={styles.screen}>
      <Text style={[styles.display, styles.sectionTitle, { color: palette.text, fontFamily }]}>Спорт</Text>
      <View style={[styles.card, { backgroundColor: palette.card, borderColor: palette.line }]}>
        <Text style={[styles.kicker, { color: palette.secondary, fontFamily }]}>Уровень</Text>
        <Text style={[styles.stat, { color: palette.accent, fontFamily }]}>{demoProfile.level}</Text>
        <Text style={[styles.caption, { color: palette.secondary, fontFamily }]}>{demoProfile.exp} exp</Text>
        <View style={[styles.levelTrack, { backgroundColor: palette.raised }]}>
          <View style={[styles.levelFill, { backgroundColor: palette.accent }]} />
        </View>
      </View>
      <View style={[styles.card, { backgroundColor: palette.card, borderColor: palette.line }]}>
        <Text style={[styles.kicker, { color: palette.secondary, fontFamily }]}>Сегодня</Text>
        <InfoRow palette={palette} title="Приседания" meta="3 подхода · 12 повторений" divided />
        <InfoRow palette={palette} title="Отжимания" meta="3 подхода · 10 повторений" />
      </View>
      <View style={[styles.card, { backgroundColor: palette.card, borderColor: palette.line }]}>
        <Text style={[styles.kicker, { color: palette.secondary, fontFamily }]}>Вне приложения</Text>
        <Text style={[styles.rowTitle, { color: palette.text, fontFamily }]}>Подтягивания</Text>
        <Text style={[styles.caption, { color: palette.secondary, fontFamily }]}>3 подхода · 8 повторений</Text>
      </View>
      <PeriodBar palette={palette} period={period} onPeriod={onPeriod} />
      <View style={[styles.card, { backgroundColor: palette.card, borderColor: palette.line }]}>
        <Text style={[styles.kicker, { color: palette.secondary, fontFamily }]}>Тренировки за период</Text>
        <Text style={[styles.stat, { color: palette.accent, fontFamily }]}>{demoSportStats[period]}</Text>
      </View>
      <View style={[styles.card, { backgroundColor: palette.card, borderColor: palette.line }]}>
        <Text style={[styles.kicker, { color: palette.secondary, fontFamily }]}>Сообщество Утро</Text>
        <InfoRow palette={palette} title="Алексей" meta="Открытое сообщество" value="1" divided />
        <InfoRow palette={palette} title="Марина" meta="Рейтинг сообщества" value="2" divided />
        <InfoRow palette={palette} title="Общий рейтинг" meta="Все пользователи" value="4" />
      </View>
    </View>
  );
}

function SettingsScreen({
  palette,
  theme,
  onTheme,
  onLogout,
}: {
  palette: Palette;
  theme: ThemeName;
  onTheme: (theme: ThemeName) => void;
  onLogout: () => void;
}) {
  return (
    <View style={styles.screen}>
      <Text style={[styles.display, styles.sectionTitle, { color: palette.text, fontFamily }]}>Настройки</Text>
      <View style={[styles.card, styles.profileCard, { backgroundColor: palette.card, borderColor: palette.line }]}>
        <View style={[styles.avatar, { backgroundColor: palette.accent }]}>
          <Text style={[styles.avatarLetter, { color: palette.accentText, fontFamily }]}>{demoProfile.letter}</Text>
        </View>
        <View style={styles.grow}>
          <Text style={[styles.blockTitle, { color: palette.text, fontFamily }]}>{demoProfile.name}</Text>
          <Text style={[styles.caption, { color: palette.secondary, fontFamily }]}>
            Уровень {demoProfile.level} · {demoProfile.exp} exp
          </Text>
        </View>
      </View>
      <View style={styles.themeList}>
        {themes.map((item) => {
          const active = item === theme;
          return (
            <Pressable
              key={item}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              onPress={() => onTheme(item)}
              style={({ pressed }) => [
                styles.theme,
                {
                  backgroundColor: active ? palette.tile : palette.card,
                  borderColor: active ? palette.accent : palette.line,
                },
                pressed ? styles.pressed : null,
              ]}
            >
              <Text style={[styles.buttonLabel, { color: palette.text, fontFamily }]}>{item}</Text>
              <Text style={[styles.caption, { color: palette.secondary, fontFamily }]}>{active ? "Выбрана" : ""}</Text>
            </Pressable>
          );
        })}
      </View>
      <Pressable
        accessibilityRole="button"
        onPress={onLogout}
        style={({ pressed }) => [
          styles.button,
          styles.ghost,
          { backgroundColor: palette.card, borderColor: palette.line },
          pressed ? styles.pressed : null,
        ]}
      >
        <Text style={[styles.buttonLabel, { color: palette.secondary, fontFamily }]}>Выйти</Text>
      </Pressable>
    </View>
  );
}

function PeriodBar({
  palette,
  period,
  onPeriod,
}: {
  palette: Palette;
  period: Period;
  onPeriod: (period: Period) => void;
}) {
  return (
    <View style={[styles.period, { backgroundColor: palette.card, borderColor: palette.line }]}>
      {periods.map((item) => {
        const active = item === period;
        return (
          <Pressable
            key={item}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            onPress={() => onPeriod(item)}
            style={({ pressed }) => [
              styles.periodButton,
              active ? { backgroundColor: palette.tile } : null,
              pressed ? styles.pressed : null,
            ]}
          >
            <Text style={[styles.periodLabel, { color: active ? palette.accent : palette.secondary, fontFamily }]}>{item}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function StatTile({ palette, icon, value, label }: { palette: Palette; icon: IconName; value: string; label: string }) {
  return (
    <View style={[styles.statTile, { backgroundColor: palette.card, borderColor: palette.line }]}>
      <IconTile name={icon} palette={palette} />
      <Text style={[styles.stat, { color: palette.text, fontFamily }]}>{value}</Text>
      <Text style={[styles.caption, { color: palette.secondary, fontFamily }]}>{label}</Text>
    </View>
  );
}

function RowCard({
  palette,
  icon,
  title,
  subtitle,
  onPress,
}: {
  palette: Palette;
  icon: IconName;
  title: string;
  subtitle: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.rowCard,
        { backgroundColor: palette.card, borderColor: palette.line },
        pressed ? styles.pressed : null,
      ]}
    >
      <IconTile name={icon} palette={palette} />
      <View style={styles.grow}>
        <Text style={[styles.blockTitle, { color: palette.text, fontFamily }]}>{title}</Text>
        <Text style={[styles.caption, styles.rowSubtitle, { color: palette.secondary, fontFamily }]}>{subtitle}</Text>
      </View>
      <View style={[styles.chevron, { borderColor: palette.accent }]} />
    </Pressable>
  );
}

function InfoRow({
  palette,
  title,
  meta,
  value,
  divided,
}: {
  palette: Palette;
  title: string;
  meta: string;
  value?: string;
  divided?: boolean;
}) {
  return (
    <View style={[styles.row, divided ? { borderBottomColor: palette.line, borderBottomWidth: 1 } : null]}>
      <View style={styles.grow}>
        <Text style={[styles.rowTitle, { color: palette.text, fontFamily }]}>{title}</Text>
        <Text style={[styles.caption, { color: palette.secondary, fontFamily }]}>{meta}</Text>
      </View>
      {value ? <Text style={[styles.sum, { color: palette.text, fontFamily }]}>{value}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 16, flexGrow: 1 },
  column: { width: "100%", maxWidth: 400, alignSelf: "center", flexGrow: 1 },
  screen: { gap: 12 },
  auth: { flexGrow: 1, minHeight: 640 },
  brand: { gap: 8, paddingTop: 8 },
  authActions: { flexGrow: 1, justifyContent: "center", gap: 12, paddingVertical: 32 },
  reserve: { marginTop: 4 },
  display: { fontSize: 32, fontWeight: "700", lineHeight: 34 } satisfies TextStyle,
  sectionTitle: { paddingTop: 4 },
  caption: { fontSize: 13, lineHeight: 18 },
  blockTitle: { fontSize: 20, fontWeight: "700", lineHeight: 24 },
  button: {
    minHeight: 52,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
  } satisfies ViewStyle,
  ghost: { borderWidth: 1 },
  buttonLabel: { fontSize: 16, fontWeight: "600", textAlign: "center" },
  pressed: { transform: [{ scale: 0.97 }] },
  profile: { flexDirection: "row", alignItems: "center", gap: 16, paddingTop: 8, paddingBottom: 4 },
  profileCard: { flexDirection: "row", alignItems: "center", gap: 16 },
  grow: { flex: 1 },
  avatar: { width: 64, height: 64, borderRadius: 32, alignItems: "center", justifyContent: "center" },
  avatarLetter: { fontSize: 24, fontWeight: "700" },
  statGrid: { flexDirection: "row", gap: 12 },
  statTile: { flex: 1, minHeight: 132, borderWidth: 1, borderRadius: 20, padding: 16, gap: 8 },
  stat: { fontSize: 32, fontWeight: "700", lineHeight: 34 },
  rowCard: {
    minHeight: 88,
    borderWidth: 1,
    borderRadius: 20,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  rowSubtitle: { marginTop: 4 },
  chevron: {
    width: 8,
    height: 8,
    borderRightWidth: 1.7,
    borderTopWidth: 1.7,
    transform: [{ rotate: "45deg" }],
    marginRight: 4,
  },
  card: { borderWidth: 1, borderRadius: 20, padding: 16 },
  kicker: { fontSize: 13, fontWeight: "600", marginBottom: 8 },
  row: { minHeight: 52, flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 4 },
  rowTitle: { fontSize: 16, fontWeight: "600" },
  sum: { fontSize: 16, fontWeight: "600", fontVariant: ["tabular-nums"] },
  box: { width: 22, height: 22, borderRadius: 6, borderWidth: 1 },
  period: { flexDirection: "row", gap: 4, padding: 4, borderWidth: 1, borderRadius: 20 },
  periodButton: { flex: 1, minHeight: 44, borderRadius: 12, alignItems: "center", justifyContent: "center", paddingHorizontal: 2 },
  periodLabel: { fontSize: 11, fontWeight: "600", textAlign: "center" },
  levelTrack: { marginTop: 12, height: 8, borderRadius: 4, overflow: "hidden" },
  levelFill: { width: "40%", height: 8, borderRadius: 4 },
  themeList: { gap: 8 },
  theme: {
    minHeight: 52,
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  tabbar: { paddingHorizontal: 16, paddingTop: 8 },
  nav: { flexDirection: "row", gap: 4, padding: 4, borderWidth: 1, borderRadius: 20 },
  navItem: { flex: 1, minHeight: 48, borderRadius: 12, alignItems: "center", justifyContent: "center", paddingHorizontal: 2 },
  navLabel: { fontSize: 11, lineHeight: 13, textAlign: "center" },
  logoutLayer: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(0, 0, 0, 0.28)",
    justifyContent: "flex-end",
    padding: 12,
  },
  sheet: { borderWidth: 1, borderRadius: 20, padding: 16 },
  sheetTitle: { fontSize: 16, fontWeight: "600" },
  sheetActions: { marginTop: 12, gap: 12 },
});

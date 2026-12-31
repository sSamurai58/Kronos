import { View } from "react-native";
import Svg, { Path, Rect } from "react-native-svg";
import type { Palette } from "./theme";

export type IconName = "wallet" | "sport" | "habits" | "level" | "exp";

export function IconTile({ name, palette }: { name: IconName; palette: Palette }) {
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={{
        width: 48,
        height: 48,
        borderRadius: 14,
        backgroundColor: palette.tile,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
        {name === "wallet" ? (
          <>
            <Rect x="3.5" y="7" width="17" height="12" rx="2" stroke={palette.accent} strokeWidth={1.7} />
            <Path d="M3.5 10h17" stroke={palette.accent} strokeWidth={1.7} strokeLinecap="round" />
            <Path d="M16 14.5h2.5" stroke={palette.accent} strokeWidth={1.7} strokeLinecap="round" />
          </>
        ) : null}
        {name === "sport" ? (
          <Path d="M7 9v6M17 9v6M4.5 10.5v3M19.5 10.5v3M7 12h10" stroke={palette.accent} strokeWidth={1.7} strokeLinecap="round" />
        ) : null}
        {name === "habits" ? (
          <>
            <Path d="M8 7h11M8 12h11M8 17h11" stroke={palette.accent} strokeWidth={1.7} strokeLinecap="round" />
            <Path d="M4.5 7.2l1 1 2-2M4.5 12.2l1 1 2-2M4.5 17.2l1 1 2-2" stroke={palette.accent} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" />
          </>
        ) : null}
        {name === "level" ? (
          <Path d="M12 4.5l2.1 4.3 4.7.7-3.4 3.3.8 4.7L12 15.8 7.8 17.5l.8-4.7L5.2 9.5l4.7-.7z" stroke={palette.accent} strokeWidth={1.7} strokeLinejoin="round" />
        ) : null}
        {name === "exp" ? (
          <>
            <Path d="M12 20V9" stroke={palette.accent} strokeWidth={1.7} strokeLinecap="round" />
            <Path d="M7.5 13.5L12 9l4.5 4.5" stroke={palette.accent} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" />
          </>
        ) : null}
      </Svg>
    </View>
  );
}

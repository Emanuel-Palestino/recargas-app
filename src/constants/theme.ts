import { Platform } from "react-native";

export const Colors = {
    light: {
        base100: "#F8FAF6",
        base200: "#EEF2ED",
        border100: "#D8E0D6",
        border200: "#7A8D82",

        primary: "#2E6F4B",
        secondary: "#DCEBDF",

        primaryText: "#2B3A31",
        secondaryText: "#51625A",
        onSurfaceText: "#F6FAF6",

        successSurface: "#DCEBDF",
        successText: "#2E6F4B",
        dangerSurface: "#A9453A",
        neutralSurface: "#E0E6DE",
        neutralText: "#44544B",
    },
    dark: {
        base100: "#000000",
        base200: "#1B221E",
        border100: "#36423B",
        border200: "#71857A",

        primary: "#82C9A0",
        secondary: "#2D4638",

        primaryText: "#D2DDD5",
        secondaryText: "#A5B5AA",
        onSurfaceText: "#14281D",

        successSurface: "#27392F",
        successText: "#8CD0A6",
        dangerSurface: "#EDA39B",
        neutralSurface: "#36423B",
        neutralText: "#D0DBD3",
    },
} as const;

export const Spacing = {
    half: 2,
    one: 4,
    two: 8,
    three: 16,
    four: 24,
    five: 32,
    six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;

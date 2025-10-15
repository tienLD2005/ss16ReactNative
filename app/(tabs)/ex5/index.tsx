import LanguageToggle from "@/components/LanguageToggle";
import { useAppSelector } from "@/hooks/useRedux";
import { Stack } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

const TEXTS: Record<string, { title: string; body: string; footer: string }> = {
    vi: {
        title: "Tiếng Việt",
        body: "Đây là một ví dụ đơn giản về việc quản lý ngôn ngữ trong React Native, sử dụng useState để chuyển đổi văn bản.",
        footer: "Học viện Rikkei",
    },
    en: {
        title: "English",
        body: "This is a simple demonstration of managing languages in React Native using useState to switch the displayed text content.",
        footer: "Rikkei Academy",
    },
};

export default function Bai5Screen() {
    const lang = useAppSelector((s: any) => s.language.lang);
    const t = lang === "vi" ? TEXTS.vi : TEXTS.en;

    return (
        <View style={styles.screen}>
            <Stack.Screen options={{ title: "Bài 5 - Language" }} />
            <LanguageToggle />
            <View style={styles.block}>
                <Text style={styles.title}>{t.title}</Text>
                <Text style={styles.body}>{t.body}</Text>
                <Text style={styles.footer}>{t.footer}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: "#fff" },
    block: { padding: 16 },
    title: { fontSize: 16, fontWeight: "700", marginBottom: 12 },
    body: { color: "#333", marginBottom: 18 },
    footer: { fontWeight: "700" },
});
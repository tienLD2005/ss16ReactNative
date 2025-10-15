import ViewToggle from "@/components/ViewToggle";
import { useAppSelector } from "@/hooks/useRedux";
import { Stack } from "expo-router";
import React from "react";
import { Dimensions, FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const { width } = Dimensions.get("window");

const ITEMS = [1, 2, 3, 4, 5, 6];

export default function Bai3Screen() {
    const viewMode = useAppSelector((s: any) => s.viewMode.mode);

    const renderItem = ({ item }: { item: number }) => {
        const containerStyle = [
            styles.card,
            viewMode === "grid" ? styles.cardGrid : styles.cardList,
        ];

        return (
            <TouchableOpacity style={containerStyle} activeOpacity={0.8}>
                <Text style={styles.cardText}>{item}</Text>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.screen}>
            <Stack.Screen options={{ title: "Bài 3" }} />
            <ViewToggle />
            <FlatList
                data={ITEMS}
                keyExtractor={(i) => i.toString()}
                renderItem={renderItem}
                numColumns={viewMode === "grid" ? 2 : 1}
                key={viewMode}
                columnWrapperStyle={viewMode === "grid" ? { justifyContent: "space-between", paddingHorizontal: 12 } : undefined}
                contentContainerStyle={{ paddingVertical: 12 }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: "#fff" },
    card: {
        backgroundColor: "#E53E3E",
        borderRadius: 10,
        marginVertical: 8,
        alignItems: "center",
        justifyContent: "center",
        elevation: 2,
    },
    cardList: {
        marginHorizontal: 16,
        height: 100,
    },
    cardGrid: {
        width: (width - 48) / 2,
        height: (width - 48) / 2,
    },
    cardText: { color: "white", fontSize: 22, fontWeight: "700" },
});
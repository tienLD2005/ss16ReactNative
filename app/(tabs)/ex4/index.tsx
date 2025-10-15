import { useAppDispatch, useAppSelector } from "@/hooks/useRedux";
import { toggleFavorite } from "@/redux/slices/favorites.slice";
import { Ionicons } from "@expo/vector-icons";
import { Stack } from "expo-router";
import React from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Bai4Screen() {
    const accounts = useAppSelector((s: any) => s.favorites.accounts);
    const dispatch = useAppDispatch();

    const renderItem = ({ item }: any) => {
        return (
            <View style={styles.row}>
                <View style={styles.info}>
                    <Text style={styles.label}>
                        UserName: <Text style={styles.bold}>{item.userName}</Text>
                    </Text>
                    <Text style={styles.label}>Favorites: </Text>
                </View>
                <TouchableOpacity onPress={() => dispatch(toggleFavorite(item.id))} style={styles.iconWrap}>
                    <Ionicons name={item.favorite ? "heart" : "heart-outline"} size={22} color={item.favorite ? "#F63E7B" : "#8a8a8a"} />
                </TouchableOpacity>
            </View>
        );
    };

    return (
        <View style={styles.screen}>
            <Stack.Screen options={{ title: "Bài 4 - Favorites" }} />
            <FlatList data={accounts} renderItem={renderItem} keyExtractor={(i) => i.id.toString()} ItemSeparatorComponent={() => <View style={styles.sep} />} />
        </View>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: "#fff" },
    row: { flexDirection: "row", padding: 12, alignItems: "center", justifyContent: "space-between" },
    info: { flex: 1 },
    label: { color: "#333", marginBottom: 6 },
    bold: { fontWeight: "700" },
    iconWrap: { paddingHorizontal: 8 },
    sep: { height: 1, backgroundColor: "#eee", marginLeft: 12 },
});
import { useAppDispatch, useAppSelector } from "@/hooks/useRedux";
import { setViewMode } from "@/redux/slices/viewMode.slice";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ViewToggle() {
    const dispatch = useAppDispatch();
    const mode = useAppSelector((s: any) => s.viewMode.mode);

    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={[styles.button, mode === "list" ? styles.active : undefined]}
                onPress={() => dispatch(setViewMode("list"))}
            >
                <Text style={[styles.text, mode === "list" ? styles.activeText : undefined]}>List mode</Text>
            </TouchableOpacity>
            <TouchableOpacity
                style={[styles.button, mode === "grid" ? styles.active : undefined]}
                onPress={() => dispatch(setViewMode("grid"))}
            >
                <Text style={[styles.text, mode === "grid" ? styles.activeText : undefined]}>Grid mode</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flexDirection: "row", padding: 10, justifyContent: "center" },
    button: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        backgroundColor: "#e6e6e6",
        borderRadius: 20,
        marginHorizontal: 6,
    },
    active: { backgroundColor: "#3182CE" },
    text: { color: "#333", fontWeight: "600" },
    activeText: { color: "white" },
});
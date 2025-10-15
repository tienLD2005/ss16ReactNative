import { useAppDispatch, useAppSelector } from "@/hooks/useRedux";
import { setLanguage } from "@/redux/slices/language.slice";
import { Picker } from "@react-native-picker/picker";
import React from "react";
import { Platform, StyleSheet, View } from "react-native";

export default function LanguageToggle() {
    const dispatch = useAppDispatch();
    const lang = useAppSelector((s: any) => s.language.lang);

    return (
        <View style={styles.container}>
            <Picker
                selectedValue={lang}
                onValueChange={(value) => dispatch(setLanguage(value as any))}
                style={styles.picker}
                dropdownIconColor={Platform.OS === "android" ? undefined : "#000"}
            >
                <Picker.Item label="Tiếng Việt" value="vi" color="grey" />
                <Picker.Item label="English" value="en" color="grey" />
            </Picker>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { padding: 12, alignItems: "center" },
    picker: { width: 220, height: 44, backgroundColor: "#fff" },
});
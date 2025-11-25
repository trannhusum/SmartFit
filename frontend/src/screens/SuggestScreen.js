// src/screens/SuggestScreen.js
import React, { useState, useContext } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ActivityIndicator,
    ScrollView,
    StyleSheet,
} from "react-native";
import styles, { COLORS } from "../styles/styles";
import useOutfitSuggest from "../hooks/useOutfitSuggest";
import { OutfitContext } from "../contexts/OutfitContext";

export default function SuggestScreen({ navigation }) {
    const [query, setQuery] = useState("");
    const [gender, setGender] = useState("Nữ");
    const [age, setAge] = useState("");
    const [height, setHeight] = useState("");
    const [weight, setWeight] = useState("");

    const { suggest } = useOutfitSuggest();
    const { loading } = useContext(OutfitContext);

    const onSubmit = async () => {
        if (query.trim().length < 5) {
            alert("Vui lòng mô tả chi tiết hơn về dịp bạn muốn mặc!");
            return;
        }
        try {
            const res = await suggest(query, { gender, age, height, weight });
            navigation.navigate("Result", { outfitData: res, queryText: query });
        } catch (e) {
            alert("Lỗi Gợi ý: " + e.message);
        }
    };

    const GenderOption = ({ label, value }) => (
        <TouchableOpacity
            style={[
                localStyles.genderBtn,
                gender === value && localStyles.genderBtnSelected,
            ]}
            onPress={() => setGender(value)}
        >
            <Text
                style={[
                    localStyles.genderText,
                    gender === value && localStyles.genderTextSelected,
                ]}
            >
                {label}
            </Text>
        </TouchableOpacity>
    );

    return (
        <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 30 }}>
            <Text style={styles.header}>Hãy cho tôi biết về bạn</Text>

            <Text style={styles.subtitle}>Giới tính của bạn</Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap", marginBottom: 15 }}>
                <GenderOption label="Nam" value="Nam" />
                <GenderOption label="Nữ" value="Nữ" />
                <GenderOption label="Gay" value="Đồng tính nam" />
                <GenderOption label="Lesbian" value="Đồng tính nữ" />
            </View>
            <View style={{ height: 1, backgroundColor: "#eee", marginVertical: 15 }} />

            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                <View style={{ flex: 1, marginRight: 10 }}>
                    <Text style={styles.subtitle}>Tuổi</Text>
                    <TextInput
                        style={styles.input}
                        keyboardType="numeric"
                        placeholder="VD: 25"
                        value={age}
                        onChangeText={setAge}
                    />
                </View>
                <View style={{ flex: 1, marginRight: 10 }}>
                    <Text style={styles.subtitle}>Cao (cm)</Text>
                    <TextInput
                        style={styles.input}
                        keyboardType="numeric"
                        placeholder="VD: 165"
                        value={height}
                        onChangeText={setHeight}
                    />
                </View>
                <View style={{ flex: 1 }}>
                    <Text style={styles.subtitle}>Nặng (kg)</Text>
                    <TextInput
                        style={styles.input}
                        keyboardType="numeric"
                        placeholder="VD: 55"
                        value={weight}
                        onChangeText={setWeight}
                    />
                </View>
            </View>

            <Text style={styles.subtitle}>Bạn muốn mặc đi đâu?</Text>
            <TextInput
                value={query}
                onChangeText={setQuery}
                style={[styles.input, { height: 80, textAlignVertical: "top" }]}
                placeholder="Ví dụ: Đi đám cưới bạn thân, thích phong cách sang trọng..."
                multiline
            />

            <TouchableOpacity
                style={styles.btn}
                onPress={onSubmit}
                disabled={loading || query.trim().length < 5}
            >
                {loading ? (
                    <ActivityIndicator color="#fff" />
                ) : (
                    <Text style={styles.btnText}>Gợi ý Outfit</Text>
                )}
            </TouchableOpacity>
        </ScrollView>
    );
}

const localStyles = StyleSheet.create({
    genderBtn: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: "#ddd",
        marginRight: 10,
        marginBottom: 10,
        backgroundColor: "#fff",
    },
    genderBtnSelected: {
        backgroundColor: COLORS.PRIMARY,
        borderColor: COLORS.PRIMARY,
    },
    genderText: {
        color: "#333",
    },
    genderTextSelected: {
        color: "#fff",
        fontWeight: "bold",
    },
});
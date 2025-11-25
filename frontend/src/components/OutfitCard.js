import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import styles from "../styles/styles";
import ProductItem from "./ProductItem";

export default function OutfitCard({ outfit, onSave }) {
    if (!outfit) return null;
    const products = outfit.products || [];

    return (
        <View style={styles.card}>
            <Text style={styles.title}>{outfit.description}</Text>
            <Text style={styles.subtitle}>Sản phẩm gợi ý ({products.length}):</Text>
            {products.map((p, index) => (
                <ProductItem key={p.id || index} product={p} />
            ))}
            <TouchableOpacity style={styles.saveBtn} onPress={onSave}>
                <Text style={{ color: "white", fontWeight: "600" }}>❤️ Lưu Outfit</Text>
            </TouchableOpacity>
        </View>
    );
}

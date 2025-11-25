import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import styles from "../styles/styles";

export default function HomeScreen({ navigation }) {
  return (
    <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
      <Text style={[styles.header, { marginBottom: 30, textAlign: 'center' }]}>
        SmartFit — Trợ lý thời trang
      </Text>
      <Text style={{ textAlign: 'center', marginBottom: 50, fontSize: 16, color: styles.subtitle.color }}>
        Nhận gợi ý trang phục cá nhân hóa dựa trên
        phong cách và số đo cơ thể của bạn.
      </Text>
      <TouchableOpacity
        style={[styles.btn, { width: 250, marginBottom: 15 }]}
        onPress={() => navigation.navigate("Suggest")}
      >
        <Text style={styles.btnText}>Bắt Đầu Gợi Ý Outfit</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.btn, { width: 250, backgroundColor: '#4CAF50' }]}
        onPress={() => navigation.navigate("Review")}
      >
        <Text style={styles.btnText}>Nhận Xét Outfit</Text>
      </TouchableOpacity>
    </View>
  );
}

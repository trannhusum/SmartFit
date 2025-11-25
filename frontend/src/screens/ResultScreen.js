import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, ActivityIndicator } from "react-native";
import styles from "../styles/styles";
import * as api from "../api/client";
import OutfitCard from "../components/OutfitCard";

export default function ResultScreen({ route }) {
  const { outfitId, outfitData, queryText } = route.params || {};
  const [outfit, setOutfit] = useState(outfitData || null);
  const [loading, setLoading] = useState(!outfitData);
  const [currentId, setCurrentId] = useState(outfitId || null);

  useEffect(() => {
    if (currentId && !outfit) {
      (async () => {
        setLoading(true);
        try {
          const res = await api.getOutfit(currentId);
          setOutfit(res.suggested);
        } catch (e) {
          alert("Lỗi: Không tìm thấy outfit.");
        } finally {
          setLoading(false);
        }
      })();
    } else {
      setLoading(false);
    }
  }, [currentId]);

  const onSave = async () => {
    try {
      if (currentId) {
        await api.saveFavorite(currentId, "Yêu thích");
        alert("Đã cập nhật danh sách yêu thích!");
      } else {
        const savedRes = await api.saveGeneratedOutfit(queryText, outfit);
        setCurrentId(savedRes.outfit_id);
        alert("Đã lưu Outfit thành công!");
      }
    } catch (e) {
      console.error(e);
      alert("Lỗi khi lưu: " + e.message);
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.loadingContainer]}>
        <ActivityIndicator size="large" color="#3578e5" />
        <Text style={{ marginTop: 10 }}>Đang tải kết quả...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {outfit ? (
        <OutfitCard outfit={outfit} onSave={onSave} />
      ) : (
        <Text style={{ textAlign: "center", marginTop: 20 }}>
          Không có dữ liệu hiển thị
        </Text>
      )}
      <Text style={styles.note}>
        Mẹo: Các sản phẩm được tìm kiếm trên sàn **Lazada**.
        Nhấn **'Mua'** để mở liên kết sản phẩm.
      </Text>
    </ScrollView>
  );
}

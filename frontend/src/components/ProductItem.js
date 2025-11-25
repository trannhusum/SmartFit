// components/ProductItem.js

import React from "react";
import { View, Text, TouchableOpacity, Linking, Image } from "react-native"; // 👈 Thêm Image
import styles from "../styles/styles";
import { formatCurrencyVND } from "../utils/format"; // Import hàm định dạng

export default function ProductItem({ product }) {
    const formattedPrice = formatCurrencyVND(product.price);
    const formattedCommission = formatCurrencyVND(product.commission_est);
    const handleOpenLink = () => {
        if (product.url) {
            Linking.openURL(product.url).catch(err => console.error("Không thể mở URL", err));
        } else {
            alert("Sản phẩm này không có liên kết mua hàng.");
        }
    };

    return (
        <View style={styles.productRow}>
            {product.image && (
                <Image 
                    source={{ uri: product.image }} 
                    style={styles.productThumbnail}
                    resizeMode="contain" 
                />
            )}
            
            <View style={{ flex: 1, marginLeft: 10 }}>
                <Text style={styles.productTitle}>{product.title}</Text>
                <Text style={styles.productPrice}>{product.platform ? `${product.platform} • ${formattedPrice}` : formattedPrice}</Text>            
                {product.commission_est > 0 && (
                    <Text style={styles.productCommission}>Hoa hồng: {formattedCommission}</Text>
                )}
            </View>
            <TouchableOpacity onPress={handleOpenLink} style={styles.buyButton}> 
                <Text style={styles.link}>Mua</Text>
            </TouchableOpacity>
        </View>
    );
}
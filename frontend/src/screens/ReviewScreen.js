import { useState } from 'react';
import { 
    View, 
    Text, 
    TouchableOpacity, 
    Image, 
    ActivityIndicator, 
    ScrollView,
    Alert,
    TextInput 
} from 'react-native';
import * as ImagePicker from 'expo-image-picker'; 
import * as FileSystem from 'expo-file-system/legacy';
import styles from "../styles/styles";
import * as api from "../api/client";
import OutfitCard from '../components/OutfitCard';

export default function ReviewScreen() {
    const [pickedImage, setPickedImage] = useState(null);
    const [reviewResult, setReviewResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [contextQuery, setContextQuery] = useState("");
    const [base64Image, setBase64Image] = useState(null);

    const pickImage = async () => {
        const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (permissionResult.granted === false) {
            Alert.alert("Lỗi", "Cần quyền truy cập thư viện ảnh để chọn ảnh.");
            return;
        }

        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [4, 5],
            quality: 0.5,
        });

        if (!result.canceled && result.assets && result.assets.length > 0) {
            const uri = result.assets[0].uri;
            setPickedImage(uri);
            setReviewResult(null);

            try {
                let encodingType = 'base64';
                if (FileSystem.EncodingTypes && FileSystem.EncodingTypes.Base64) {
                    encodingType = FileSystem.EncodingTypes.Base64;
                } else if (FileSystem.Base64) {
                    encodingType = FileSystem.Base64;
                }

                const base64 = await FileSystem.readAsStringAsync(uri, {
                    encoding: encodingType,
                });
                setBase64Image(base64);
            } catch (e) {
                Alert.alert("Lỗi", "Không thể chuyển đổi ảnh sang định dạng Base64.");
                console.error(e);
            }
        }
    };

    const submitReview = async () => {
        if (!base64Image) {
            Alert.alert("Lỗi", "Vui lòng chọn một bức ảnh trang phục.");
            return;
        }
        setLoading(true);
        try {
            const result = await api.reviewOutfit(base64Image, { style_context: contextQuery });
            setReviewResult(result);
        } catch (e) {
            Alert.alert("Lỗi API", e.message || "Không thể nhận xét trang phục.");
            setReviewResult(null);
        } finally {
            setLoading(false);
        }
    };

    const onSave = async () => {
        try {
            if (reviewResult) {
                const dataToSave = { ...reviewResult };
                delete dataToSave.reviewed_image_base64;
                const queryText = contextQuery || "Nhận xét Outfit Cá Nhân";
                const savedRes = await api.saveGeneratedOutfit(queryText, dataToSave);
                Alert.alert("Thành công", `Đã lưu nhận xét và gợi ý (ID: ${savedRes.outfit_id})!`);
            }
        } catch (e) {
            console.error(e);
            Alert.alert("Lỗi", "Lỗi khi lưu: " + e.message);
        }
    };

    const displayBase64Image = reviewResult?.reviewed_image_base64;

    return (
        <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 30 }}>
            <Text style={styles.header}>Nhận Xét Trang Phục Cá Nhân</Text>

            <TouchableOpacity style={styles.btnOutline} onPress={pickImage} disabled={loading}>
                <Text style={styles.btnOutlineText}>
                    {pickedImage ? "✅ Thay đổi Ảnh" : "📸 Chọn Ảnh Outfit"}
                </Text>
            </TouchableOpacity>

            <View style={{ alignItems: 'center', marginVertical: 15 }}>
                {(pickedImage && !displayBase64Image) && (
                    <Image 
                        source={{ uri: pickedImage }} 
                        style={{ width: 150, height: 200, borderRadius: 10, borderWidth: 1, borderColor: '#ccc' }} 
                        resizeMode="cover"
                    />
                )}

                {(displayBase64Image && pickedImage) && (
                    <>
                        <Text style={styles.subtitle}>Ảnh đã gửi:</Text>
                        <Image 
                            source={{ uri: `data:image/jpeg;base64,${displayBase64Image}` }} 
                            style={{ width: 150, height: 200, borderRadius: 10, borderWidth: 1, borderColor: '#ccc' }} 
                            resizeMode="cover"
                        />
                    </>
                )}
            </View>

            <Text style={styles.subtitle}>Ngữ cảnh (Không bắt buộc)</Text>
            <TextInput
                value={contextQuery}
                onChangeText={setContextQuery}
                style={[styles.input, { height: 50, textAlignVertical: "center" }]}
                placeholder="VD: Mặc đi chơi, tôi muốn lịch sự"
            />

            <TouchableOpacity
                style={styles.btn}
                onPress={submitReview}
                disabled={loading || !base64Image}
            >
                {loading ? (
                    <ActivityIndicator color="#fff" />
                ) : (
                    <Text style={styles.btnText}>Phân Tích & Nhận Xét</Text>
                )}
            </TouchableOpacity>

            {reviewResult && (
                <View style={{ marginTop: 25 }}>
                    <Text style={styles.header}>✨ Đánh Giá Của Stylist AI ✨</Text>
                    <OutfitCard outfit={reviewResult} onSave={onSave} />
                </View>
            )}
        </ScrollView>
    );
}

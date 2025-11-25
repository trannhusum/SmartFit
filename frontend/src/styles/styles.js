import { StyleSheet } from "react-native";


const COLORS = {
    PRIMARY: "#007AFF",       
    SECONDARY: "#1C1C1E",     
    TEXT_LIGHT: "#6C757D",    
    BACKGROUND: "#F7F7F7",    
    WHITE: "#FFFFFF",
    SUCCESS: "#00A86B",       
    WARNING: "#FF3B30",       
};
export { COLORS };
export default StyleSheet.create({
    container: { 
        flex: 1, 
        backgroundColor: COLORS.WHITE, 
        paddingHorizontal: 18, 
        paddingTop: 18
    },
    loadingContainer: { 
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center', 
        backgroundColor: COLORS.WHITE
    },
    
    header: { 
        fontSize: 24, 
        fontWeight: "700", 
        marginBottom: 16, 
        color: COLORS.SECONDARY 
    },
    title: { 
        fontSize: 18, 
        fontWeight: "700", 
        marginBottom: 12, 
        color: COLORS.SECONDARY 
    },
    subtitle: { 
        fontSize: 15, 
        fontWeight: "700", 
        marginTop: 15, 
        marginBottom: 8, 
        color: COLORS.SECONDARY 
    },
    note: { 
        marginTop: 20, 
        color: COLORS.TEXT_LIGHT, 
        fontSize: 12, 
        textAlign: 'center',
        paddingBottom: 20
    },

    input: { 
        borderWidth: 1, 
        borderColor: "#E0E0E0",
        padding: 12, 
        borderRadius: 10, 
        marginBottom: 16,
        backgroundColor: COLORS.WHITE
    },
    
    btn: { 
        backgroundColor: COLORS.PRIMARY, 
        padding: 14, 
        borderRadius: 10, 
        alignItems: "center",
        shadowColor: COLORS.PRIMARY,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 5,
    },
    btnText: { 
        color: COLORS.WHITE, 
        fontWeight: "700",
        fontSize: 16
    },
    saveBtn: { 
        marginTop: 20, 
        backgroundColor: COLORS.WARNING,
        padding: 14, 
        borderRadius: 10, 
        alignItems: "center",
        shadowColor: COLORS.WARNING,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 5,
    },
    btnOutline: { 
        padding: 12, 
        borderRadius: 10, 
        alignItems: "center",
        borderWidth: 1,
        borderColor: COLORS.PRIMARY,
        backgroundColor: COLORS.WHITE,
    },
    btnOutlineText: {
        color: COLORS.PRIMARY, 
        fontWeight: "600" 
    },

    card: { 
        backgroundColor: COLORS.WHITE, 
        padding: 15, 
        borderRadius: 12, 
        marginBottom: 20,
        // Dùng shadow thay vì border thô
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 3.84,
        elevation: 2,
    },
    image: { 
        width: 150, // Kích thước lớn hơn một chút
        height: 220, 
        marginRight: 10, 
        borderRadius: 8,
        backgroundColor: COLORS.BACKGROUND
    },

    // --- PRODUCT ITEM STYLES ---
    productRow: { 
        flexDirection: "row", 
        alignItems: "center", 
        paddingVertical: 15, // Tăng padding
        borderBottomWidth: 1, 
        borderBottomColor: "#F0F0F0", // Border rất nhẹ
        justifyContent: "space-between" 
    },
    productThumbnail: {
        width: 60, // Kích thước ảnh thu nhỏ
        height: 60,
        borderRadius: 8,
        marginRight: 15,
        backgroundColor: COLORS.BACKGROUND,
    },
    productTitle: { 
        fontSize: 14, 
        color: COLORS.SECONDARY,
        fontWeight: "500" // Giảm độ đậm
    },
    productPrice: { 
        fontSize: 15, 
        fontWeight: "700", 
        color: COLORS.WARNING, // Coral Red cho giá
        marginTop: 2
    },
    productCommission: { 
        fontSize: 11, 
        color: COLORS.SUCCESS, // Xanh lá cây cho hoa hồng
        marginTop: 2
    },
    link: { 
        color: COLORS.PRIMARY, 
        fontWeight: "600",
        fontSize: 14
    },
    buyButton: {
        // Style cho nút 'Mua' (được bọc trong TouchableOpacity)
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 6,
        backgroundColor: COLORS.PRIMARY + '15', // Màu nền primary nhẹ
        marginLeft: 10,
    },

    modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)', // Nền đen mờ
    justifyContent: 'center',
    alignItems: 'center',
    },
    fullScreenImage: {
        width: '90%', // Chiếm 90% chiều rộng màn hình
        height: '70%', // Chiếm 70% chiều cao màn hình
    },
    closeButton: {
        position: 'absolute',
        top: 50,
        right: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        borderRadius: 20,
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10,
    },
    closeButtonText: {
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold',
    },
    // XÓA STYLE CŨ (analyzeImagePreview)
    // analyzeImagePreview: { ... } 
});
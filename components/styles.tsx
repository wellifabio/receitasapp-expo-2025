import { Tabs } from "expo-router";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    imagem: {
        width: "80%",
        height: 400,
        borderRadius: 8,
        marginBottom: 12,
    },
    lista: {
        width: "100%",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 16,
    },
    receitaItem: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#fff",
    },
    thumbnail: {
        width: 100,
        height: 100,
        borderRadius: 8,
        marginRight: 12,
    },
    form:{
        width: "100%",
        padding: 16,
        backgroundColor: "#fff",
        borderRadius: 8,
        elevation: 2,
    },
    input:{
        width: "100%",
        padding: 12,
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 8,
        marginBottom: 12,
    },
    radioOption: {
        flexDirection: "row",
        alignItems: "center",
        padding: 12,
    },
    radioCircle: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: "#ddd",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 12,
    },
    selectedRadioInner: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: "#007bff",
    },
    radioLabel: {
        fontSize: 16,
    },
    text:{
        fontSize: 16,
        color: "#333",
    }
});

export default styles;
import { Text, View, Image } from "react-native";
import styles from "@/components/styles";

export default function Index() {
  return (
    <View
      style={styles.container}
    >
      <Text style={styles.title}>Livro de receitas</Text>
      <Image source={require("../assets/images/partial-react-logo.png")} style={styles.imagem} />
    </View>
  );
}

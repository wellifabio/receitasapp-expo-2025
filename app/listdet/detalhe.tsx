import { Text, View, Image } from "react-native";
import styles from "@/components/styles";
import { useLocalSearchParams } from "expo-router";
import { buscarReceita } from "@/components/api";
import { useEffect, useState } from "react";

export default function Index() {
  // Obter o id da receita
  const { id } = useLocalSearchParams();
  const [receita, setReceita] = useState<any>(null);
  useEffect(() => {
    buscarReceita(id).then((data) => {
      setReceita(data);
    });
  }, [id]);
  return (
    <View
      style={styles.container}
    >
      <Text style={styles.title}>{receita?.nome}</Text>
      <Image source={{ uri: receita?.img }} style={styles.imagem} />
      <Text style={styles.text}>Ingredientes:{receita?.ingredientes}</Text>
      <Text style={styles.text}>Modo de Preparo:{receita?.modoFazer}</Text>
      <Text style={styles.text}>Custo Aproximado: R$ {receita?.custoAproximado.toFixed(2).toString().replace(".", ",")}</Text>
    </View>
  );
}

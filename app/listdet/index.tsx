import { Text, View, TouchableOpacity, Image, FlatList } from "react-native";
import React, { useEffect, useState } from "react";
import styles from "../../components/styles";
import { listarReceitas } from "@/components/api";
import { router } from "expo-router";

export default function Index() {
  const [receitas, setReceitas] = useState<any[]>([]);

  useEffect(() => {
    listarReceitas().then((data) => setReceitas(data));
  }, []);

  const handlePress = (id: string) => {
    router.push(`/listdet/detalhe?id=${id}`);
  };

  return (
    <View style={styles.container}>
      <FlatList
        style={styles.lista}
        data={receitas}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.receitaItem} onPress={() => handlePress(item.id)}>
            <Text style={styles.title}>{item.nome}</Text>
            <Image source={{ uri: item.img }} style={styles.thumbnail} />
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

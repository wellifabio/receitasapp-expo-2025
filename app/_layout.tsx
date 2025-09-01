import { Tabs } from "expo-router";
import { FontAwesome } from "@expo/vector-icons";

export default function RootLayout() {
  return <Tabs>
    <Tabs.Screen name="index" options={{ title: "Receitas", tabBarIcon: () => <FontAwesome name="home" size={24} color="black" /> }} />
    <Tabs.Screen name="cadastro" options={{ title: "Cadastro", tabBarIcon: () => <FontAwesome name="plus" size={24} color="black" /> }} />
    <Tabs.Screen name="listdet" options={{ headerShown: false, tabBarIcon: () => <FontAwesome name="list" size={24} color="black" /> }} />
  </Tabs>;
}

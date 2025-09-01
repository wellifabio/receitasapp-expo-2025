import { Stack } from "expo-router";

export default function RootLayout() {
    return <Stack>
        <Stack.Screen name="index" options={{ title: "Lista de receitas" }} />
        <Stack.Screen name="detalhe" options={{ title: "Detalhe" }} />
    </Stack>;
}

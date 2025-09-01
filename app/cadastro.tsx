import { useState } from "react";
import { Text, View, TextInput, Button } from "react-native";
import styles from "../components/styles";
import { RadioButton } from "@/components/radio";
import { criarReceita } from "@/components/api";
import { router } from "expo-router";

export default function Index() {

  const [tipo, setTipo] = useState<string | number>("");
  const [nome, setNome] = useState<string>("");
  const [ingredientes, setIngredientes] = useState<string>("");
  const [modoFazer, setModoFazer] = useState<string>("");
  const [img, setImg] = useState<string>("");
  const [custoAproximado, setCustoAproximado] = useState<number>(0);

  const handleSubmit = () => {
    const receita = {
      tipo,
      nome,
      ingredientes,
      modoFazer,
      img,
      custoAproximado
    };
    criarReceita(receita);
    router.replace("/listdet/index");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadastro de receitas</Text>
      <View style={styles.form}>
        <TextInput style={styles.input} placeholder="Nome da receita" value={nome} onChangeText={setNome} />
        <RadioButton
          label="Doce"
          value="DOCE"
          selectedValue={tipo}
          onSelect={setTipo}
        />
        <RadioButton
          label="Salgada"
          value="SALGADA"
          selectedValue={tipo}
          onSelect={setTipo}
        />
        <RadioButton
          label="Bebida"
          value="BEBIDA"
          selectedValue={tipo}
          onSelect={setTipo}
        />
        <TextInput style={styles.input} placeholder="Ingredientes" multiline value={ingredientes} onChangeText={setIngredientes} />
        <TextInput style={styles.input} placeholder="Modo de Fazer" multiline value={modoFazer} onChangeText={setModoFazer} />
        <TextInput style={styles.input} placeholder="Link da Imagem" value={img} onChangeText={setImg} />
        <TextInput style={styles.input} placeholder="Custo Aproximado" keyboardType="numeric" value={custoAproximado.toString()} onChangeText={(text) => setCustoAproximado(Number(text))} />
        <Button title="Salvar" onPress={handleSubmit} />
      </View>
    </View>
  );
}

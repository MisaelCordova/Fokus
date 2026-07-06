import { Image, StyleSheet, Text, View } from "react-native";
import { Button } from "./components/button";
import { Footer } from "./components/footer";
import { router } from "expo-router";

export default function Index() {


  return (
    <View style={styles.container}>
      <Image source={require("../assets/images/Fokus_logo.png")} />
      <Text style={styles.text1}>Otimize sua {'\n'} produtividade,{'\n'}
        <Text style={styles.text2}>mergulhe no que {'\n'} importa</Text>
      </Text>
      
      <Image source={require("../assets/images/Imagem tela inicial.png")} />

      <Button onPress={() => router.navigate('/Pomodoro')} texto="Quero Iniciar!"></Button>
      <Footer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#001938",
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 40,
  },

  text1: {
    color: "#fff",
    fontSize: 26,
    fontFamily: 'Unbounded',
    textAlign: 'center',
    fontWeight: '300'
  },
  text2: {
    color: "#fff",
    fontSize: 26,
    fontFamily: 'Unbounded',
    textAlign: 'center',
    fontWeight: "bold"
  },
});

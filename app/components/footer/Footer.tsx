import { StyleSheet, Text, View } from "react-native";

export const Footer = () => {
  return (
    <View style={styles.footer}>
      <Text style={styles.text}>Projeto fictício e sem fins comerciais.</Text>
      <Text style={styles.text}>
        Desenvolvido por Misael e Desing por alura.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  text: {
    color: "#fff",
  },
  footer: {
    alignItems: "center",
  },
});

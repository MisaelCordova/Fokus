import { StyleSheet, Text } from "react-native";

export const Timer = ({ tempoRestante }: { tempoRestante: number }) => {
  const date = new Date(tempoRestante),
    options: Intl.DateTimeFormatOptions = {
      minute: "numeric",
      second: "numeric",
    };

  return (
    <Text style={styles.textTimer}>
      {date.toLocaleTimeString("pt-BR", options)}
    </Text>
  );
};

const styles = StyleSheet.create({
  textTimer: {
    fontSize: 53,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
  },
});

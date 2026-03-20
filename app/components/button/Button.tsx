import { Pressable, StyleSheet, Text } from "react-native";


export const Button = (props:{texto: string, onPress:any, icone: any}) => {
  return (
    <Pressable  onPress={props.onPress} style={styles.btnComecar}>
      {props.icone}
      <Text style={styles.textBtnComecar}>{props.texto}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
    btnComecar:{
    backgroundColor:'#B872FF',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap:12,
    borderRadius: 24,
    paddingHorizontal: 44,
    paddingVertical: 8,
  },
    textBtnComecar:{
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold'
  },
})

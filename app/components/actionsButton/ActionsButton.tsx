import { Text } from "@react-navigation/elements"
import { GestureResponderEvent, Pressable, StyleSheet } from "react-native"

export const ActionButton = (props:{texto: string, selecao:boolean, onPress: (event: GestureResponderEvent) => void}) => {
    return (
        <Pressable 
            style={props.selecao ? styles.contextButtonActive : null}
            onPress={props.onPress}
            >
            <Text style={styles.contextButtonText}>{props.texto}</Text>
        </Pressable>
    )
}

const styles = StyleSheet.create({
  contextButtonActive: {
    backgroundColor: '#144480',
    borderRadius: 8
  },
  contextButtonText: {
    fontSize: 12.5,
    color: '#FFF',
    padding: 8
  }

})
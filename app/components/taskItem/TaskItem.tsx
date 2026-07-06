import { Pressable, StyleSheet, Text, View } from "react-native";
import { IconCheck, IconPencil, IconTrash } from "../icons";

type Tprops = {
  completed?: boolean;
  text: string;
  onToogleComplete?: any;
  onpressDelete?: any;
  onPressEdit?: any;
};

export const TasksItem = (props: Tprops) => {

  return (
    <View style={[styles.card, props.completed && styles.cardCompleted
    ]}>
      <Pressable onPress={props.onToogleComplete}>
        <IconCheck checked={props.completed} />
      </Pressable>
      <Text style={styles.text}>{props.text}</Text>
      <Pressable onPress={props.onPressEdit}>
        <IconPencil />
      </Pressable>
      <Pressable onPress={props.onpressDelete}>
         <IconTrash />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#98A0A8",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 8,
    paddingVertical: 18,
    borderRadius: 8,
    gap: 8,
  },
  cardCompleted: {
    backgroundColor: "#0F725C",
  },
  text: {
    flex: 1,
    fontSize: 18,
    fontWeight: "bold",
    color: "#021123",
  },
});

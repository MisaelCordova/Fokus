import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { Footer } from "../components/footer";
import { IconSave } from "../components/icons";
import UseTaskContent from "../context/UseTaskContext";
import { useEffect, useState } from "react";
import { router, useLocalSearchParams } from "expo-router";

export default function EditTask() {
  const [description, setDescription] = useState<string>();

  const {id} = useLocalSearchParams();

  const { addTask, editTask } = UseTaskContent();

  useEffect(()=>{
      if(id){
       const teste = editTask(id);
       console.log(teste)
      }
  },[])

  const submitTask = () => {
    if (!description) {
      return;
    }

    addTask(description);
    setDescription("");
    router.navigate("/tasks");
  };

  return (
    <KeyboardAvoidingView
      style={style.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={style.inner}>
          <Text> { `Precisamos editar uma tarefa ${id}`}</Text>
          <Text style={style.text}>Adicionar uma tarefa</Text>
          <Text style={style.label}>Em que você esta trabalhando?</Text>
          <TextInput
            style={style.input}
            numberOfLines={10}
            multiline={true}
            value={description}
            onChangeText={setDescription}
          />
          <View style={style.actions}>
            <Pressable style={style.button} onPress={submitTask}>
              <IconSave />
              <Text> Salvar</Text>
            </Pressable>
          </View>
        </View>
      </TouchableWithoutFeedback>
      <Footer />
    </KeyboardAvoidingView>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#001938",
    gap: 16,
    alignItems: "center",
  },
  text: {
    color: "#fff",
    fontSize: 26,
    textAlign: "center",
  },
  inner: {
    backgroundColor: "#98A0A8",
    borderRadius: 8,
    width: "90%",
    padding: 16,
    gap: 32,
  },
  label: {
    fontWeight: 600,
    fontSize: 18,
  },
  input: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 8,
    height: 100,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },
});

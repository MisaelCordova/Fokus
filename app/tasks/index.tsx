import { StyleSheet, Text, View } from "react-native";
import { TasksItem } from "../components/taskItem";
import { Button } from "../components/button";
import { IconPlus } from "../components/icons";
import { router } from "expo-router";
import UseTaskContent from "../context/UseTaskContext";
import { FlatList } from "react-native-gesture-handler";

export default function Tasks() {
  const { tasks, removeTask, toogleTaskCompleted } = UseTaskContent();

  return (
    <View style={style.container}>
      <View style={style.wrapper}>
        <View style={style.inner}>
          <FlatList
            data={tasks}
            renderItem={({ item }) => (
              <TasksItem
                completed={item.completed}
                text={item.description}
                key={item.id}
                onpressDelete={()=> removeTask(item.id)}
                onToogleComplete={()=> toogleTaskCompleted(item.id)}
                onPressEdit={() =>router.navigate(`/edit-task/${item.id}`)}
                
              />
            )}
            keyExtractor={(TasksItem) => TasksItem.id}
            ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
            ListHeaderComponent={
              <Text style={style.text}>Lista de tarefas:</Text>
            }
            ListFooterComponent={
              <View style={{marginTop:16}}>
              <Button
                texto="Adicionar nova tarefa"
                icone={<IconPlus />}
                onPress={() => router.navigate("/add-task")}
                outLine
              />
              </View>
            }
          />
          {/* {tasks.map((t) => {
            return (
              <TasksItem
                key={t.id}
                text={t.description}
                completed={t.completed}
              />
            );
          })} */}
        </View>
      </View>
    </View>
  );
}

const style = StyleSheet.create({
  wrapper: {
    gap: 40,
    width: "90%",
  },

  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#021123",
    gap: 40,
  },
  text: {
    color: "#fff",
    textAlign: "center",
    fontSize: 26,
  },

  inner: {
    gap: 8,
  },
});

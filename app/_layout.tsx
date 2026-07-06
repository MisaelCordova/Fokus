import { Drawer } from "expo-router/drawer";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { TaskProvider } from "./context/TaskProvider";

export default function Layout() {
  return (
    <TaskProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <Drawer
          screenOptions={{
            headerStyle: {
              backgroundColor: "#021123",
            },
            headerTintColor: "#fff",
            drawerStyle: {
              backgroundColor: "#021123",
            },
            drawerLabelStyle: {
              color: "#FFF",
            },
          }}
        >
          <Drawer.Screen
            name="index"
            options={{
              headerShown: false,
              drawerItemStyle: {
                display: "none",
              },
            }}
          />
          <Drawer.Screen
            name="Pomodoro"
            options={{
              title: "",
              drawerLabel: "Timer",
            }}
          />
          <Drawer.Screen name="tasks/index" />
          <Drawer.Screen
            name="add-task/index"
            options={{
              drawerLabel: "Lista de Tarefas",
              // drawerItemStyle:{ display:'none'},
              title: "",
              headerLeft: () => {
                return (
                  <Ionicons
                    name="arrow-back"
                    size={24}
                    color="#fff"
                    style={{ marginLeft: 16 }}
                    onPress={() => router.navigate("/tasks")}
                  />
                );
              },
            }}
          />
        </Drawer>
      </GestureHandlerRootView>
    </TaskProvider>
  );
}

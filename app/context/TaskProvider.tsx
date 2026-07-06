import { createContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
export type TTask = {
  description: string;
  id: number;
  completed?: boolean;
};

type TaskContextData = {
  tasks: TTask[];
  addTask: (description: string) => void;
  toogleTaskCompleted: (id: number) => void;
  removeTask: (id: number) => void;
  editTask:(id:number) => void
};

export const TaskContext = createContext<TaskContextData | null>(null);

export function TaskProvider({ children }: any) {
  const [tasks, setTasks] = useState<TTask[]>([]);
  const [isLoaded, setIsLoaded] = useState<boolean>();
  const TASKS_STORAGE_KEY = "fokusTasks";
  useEffect(() => {
    const getData = async () => {
      try {
        const jsonValue = await AsyncStorage.getItem(TASKS_STORAGE_KEY);
        const loadedData = jsonValue != null ? JSON.parse(jsonValue) : [];
        setTasks(loadedData);
        setIsLoaded(true);
      } catch (e) {
        // error reading value
      }
    };

    getData();
  }, []);

  useEffect(() => {
    const storeData = async (value) => {
      try {
        const jsonValue = JSON.stringify(value);
        await AsyncStorage.setItem(TASKS_STORAGE_KEY, jsonValue);
      } catch (e) {
        // saving error
      }
    };
    if (isLoaded) {
      storeData(tasks);
    }
  }, [tasks]);

  const addTask = (description: string) => {
    setTasks((oldState) => {
      return [
        ...oldState,
        {
          description: description,
          id: oldState.length + 1,
        },
      ];
    });
  };

  const toogleTaskCompleted = (id: number) => {
    setTasks((oldState) => {
      return oldState.map((t) => {
        if (t.id === id) {
          t.completed = !t.completed;
        }
        return t;
      });
    });
  };

  const editTask = (id: number) => {
    setTasks((oldState) => {
      return oldState.filter((t) => t.id === id);
    });
  };

  const removeTask = (id: number) => {
    setTasks((oldState) => {
      return oldState.filter((t) => t.id != id);
    });
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        toogleTaskCompleted,
        removeTask,
        editTask
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

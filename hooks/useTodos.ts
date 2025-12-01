import { useEffect, useReducer } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

type Action =
  | { type: "LOAD"; payload: Todo[] } // Load todos from AsyncStorage
  | { type: "ADD"; payload: string } // Add a new todo
  | { type: "TOGGLE"; payload: string } // Toggle the completion status of a todo


const STORAGE_KEY = "todos"; // Key for AsyncStorage

function todosReducer(state: Todo[], action: Action): Todo[] {
  switch (action.type) {
    case "LOAD":
      return action.payload; // Return the loaded todos
    case "ADD":
        return [
            ...state,
            {
              id: Date.now().toString(),
              text: action.payload,
              completed: false,
            },
          ]; // Add a new todo
    case "TOGGLE":
        return state.map((todo) =>
            todo.id === action.payload
              ? { ...todo, completed: !todo.completed }
              : todo
          ); // Toggle the completion status of a todo

    default:
      return state; // Return the current state if the action is not recognized
  }
}



export function useTodos() {
    const [todos, dispatch] = useReducer(todosReducer, [] as Todo[]); // Initialize the todos state and dispatch function (tyyppi on Todo[])
  
  
    // LATAA tehtävät AsyncStoragesta kun hook otetaan käyttöön
    useEffect(() => {
      const loadTodos = async () => {
        try {
          const raw = await AsyncStorage.getItem(STORAGE_KEY);
          const parsed: Todo[] = raw ? JSON.parse(raw) : [];
          dispatch({ type: "LOAD", payload: parsed });
        } catch (e) {
          console.error("Error loading todos:", e);
        }
      };
  
      loadTodos();
    }, []);
  
    // TALLENTAA tehtävät AsyncStorageen aina kun lista muuttuu
    useEffect(() => {
      const saveTodos = async () => {
        try {
          await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
        } catch (e) {
          console.error("Error saving todos:", e);
        }
      };
  
      saveTodos();
    }, [todos]);
  
    // Funktiot komponentteja varten
    // Lisää tehtävän
    const addTodo = (text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      dispatch({ type: "ADD", payload: trimmed });
    };
    // Vaihda tehtävän tilaa (valmis/ei valmis)
    const toggleTodo = (id: string) => {
      dispatch({ type: "TOGGLE", payload: id });
    };
  
 
  
    return {
      todos,
      addTodo,
      toggleTodo,
    };
  }
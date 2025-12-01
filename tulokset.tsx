// Tulokset.tsx
import { Text, View, FlatList, Pressable } from "react-native";
import { styles } from "./styles";
import type { Todo } from "./hooks/useTodos"; // polku riippuu projektistasi

interface TuloksetProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  // halutessa myös onRemove: (id: string) => void;
}

export default function Tulokset({ todos, onToggle }: TuloksetProps) {
  return (
    <View style={styles.resultContainer}>
      <Text style={styles.resultHeader}>Results: </Text>

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.todoItem}>
            <Pressable
              onPress={() => onToggle(item.id)}
              style={{ padding: 10, minHeight: 44 }}
            >
              <Text
                style={
                  item.completed
                    ? { textDecorationLine: "line-through" }
                    : {}
                }
              >
                {item.text}
              </Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

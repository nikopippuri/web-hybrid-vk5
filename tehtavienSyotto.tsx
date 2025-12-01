import { Button, TextInput, View } from "react-native";
import { styles } from "./styles";
import { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface TehtavienSyottoProps {
    onSave: (text: string) => void;
  }


  export default function TehtavienSyotto({ onSave }: TehtavienSyottoProps) {
    const [task, setTask] = useState<string>("");
  
    const handleSave = () => {
      if (task.trim() === "") return;
      onSave(task);      // tämä menee hookille -> useReducer -> AsyncStorage
      setTask("");
    };

    return (
            <View style={styles.inputContainer}>
            <TextInput 
                placeholder="Syötä tehtävä" 
                style={styles.input}
                value={task}
                onChangeText={setTask}
            />
            <Button title="SAVE" onPress={handleSave} />
</View>
          
    )
}
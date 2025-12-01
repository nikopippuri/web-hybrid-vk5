import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { styles } from './styles';
import Otsikko from './otsikko';
import Tulokset from './tulokset';
import TehtavienSyotto from './tehtavienSyotto';
import { useTodos } from './hooks/useTodos';


export default function App() {
  const { addTodo, toggleTodo, todos  } = useTodos();   // Tämä tulee hookilta -> useTodos -> todosReducer -> AsyncStorage


  return (
    <View style={styles.container}>
      <Otsikko /> 
      <TehtavienSyotto onSave={addTodo} />
      <Tulokset todos={todos} onToggle={toggleTodo} /> 
      <StatusBar style="auto" />
    </View>
  );
}



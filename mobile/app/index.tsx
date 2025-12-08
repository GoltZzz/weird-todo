import { useState } from "react";
import { FlatList, Text, View, StyleSheet } from "react-native";
import { Button, useTheme } from "react-native-paper";
const initialTodos = [
  { id: "1", title: "Eat breakfast", completed: false, madness: "🌈" },
  { id: "2", title: "Build a weird todo app", completed: true, madness: "🤡" },
  { id: "3", title: "Dance with madness", completed: false, madness: "🐙" },
];

export default function TodoList() {
  const { colors } = useTheme();
  const [todos, setTodos] = useState(initialTodos);
  // Example "weirdness": Change background color on press
  function makeItWeird() {
    setTodos(
      todos.map((todo) => ({
        ...todo,
        madness: ["🐙", "🦄", "🤠", "👾", "🥸"][Math.floor(Math.random() * 5)],
      })),
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={styles.header}>My Weird Todo List📝</Text>
      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={[
              styles.todo,
              { backgroundColor: item.completed ? "#eee" : "#ffe" },
            ]}
          >
            <Text
              style={{
                fontSize: 22,
                color: item.completed ? "#999" : "#222",
                fontFamily: "Mogra",
              }}
            >
              {item.title} {item.madness}
            </Text>
          </View>
        )}
      />
      <Button mode="contained" onPress={makeItWeird}>
        Make it Weird
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 50,
    alignItems: "center",
    backgroundColor: "#fafafa",
  },
  header: {
    fontSize: 50,
    padding: 20,
    marginBottom: 20,
    fontFamily: "Mogra",
  },
  todo: {
    padding: 18,
    margin: 8,
    borderRadius: 10,
    width: "100%",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 2, height: 2 },
  },
});

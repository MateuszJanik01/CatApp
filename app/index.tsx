import React, { useState } from "react";
import {
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
} from "react-native";
import CatComponent from "./components/CatComponent";

export default function App() {
  const [text, setText] = useState("");

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 20 }}>
      <TextInput
        style={styles.input}
        placeholder="Wpisz tekst"
        value={text}
        onChangeText={setText}
      />
      <Text style={styles.dynamicText}>{text}</Text>

      <CatComponent name="Mruczek" age={2} greeting="Cześć! Jestem Mruczek." />
      <CatComponent name="Puszek" age={3} greeting="Hej! Jestem Puszek." />
      <CatComponent name="Łatek" age={1} greeting="Witaj! Jestem Łatek." />
      <CatComponent name="Miałek" age={1.5} greeting="Witaj! Jestem Miałek." />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  input: {
    height: 40,
    borderColor: "gray",
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 8,
  },
  dynamicText: {
    fontSize: 18,
    marginBottom: 20,
  },
});

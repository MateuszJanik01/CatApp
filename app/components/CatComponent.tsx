import React, { useState } from "react";
import { View, Text, Button, Image, StyleSheet } from "react-native";

interface CatComponentProps {
  name: string;
  age: number;
  greeting: string;
}

const CatComponent: React.FC<CatComponentProps> = ({ name, age, greeting }) => {
  const [isFed, setIsFed] = useState(false);
  const [petCount, setPetCount] = useState(0);

  return (
    <View style={styles.catContainer}>
      <Text style={styles.catName}>Imię: {name}</Text>
      <Text>Wiek: {age}</Text>
      <Text>{greeting}</Text>
      <Image
        source={{
          uri: isFed
            ? "https://reactnative.dev/docs/assets/p_cat1.png"
            : "https://reactnative.dev/docs/assets/p_cat2.png",
        }}
        style={styles.catImage}
      />
      <View style={styles.buttonContainer}>
        <Button title="Głaskaj" onPress={() => setPetCount(petCount + 1)} />
        <Button
          title={isFed ? "Najedzony" : "Nakarm Mnie"}
          onPress={() => setIsFed(true)}
          disabled={isFed}
        />
      </View>
      <Text>Liczba głaskań: {petCount}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  catContainer: {
    marginBottom: 30,
    padding: 10,
    borderWidth: 1,
    borderColor: "gray",
    borderRadius: 5,
  },
  catName: {
    fontSize: 20,
    fontWeight: "bold",
  },
  catImage: {
    width: 100,
    height: 100,
    alignSelf: "center",
    marginVertical: 10,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
});

export default CatComponent;
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

function MealItem({ title, imageURL, duration, complexity, affordability }) {
  return (
    <View>
      <Pressable>
        <View>
          <Image source={{ uri: imageURL }} />
          <Text style={Styles.title}> {title} </Text>
        </View>
        <View>
          <Text>{duration}m</Text>
          <Text>{complexity.toUpperCase()}</Text>
          <Text>{affordability.toUpperCase()}</Text>
        </View>
      </Pressable>
    </View>
  );
}

export default MealItem;

const Styles = StyleSheet.create({
  Image: {
    window: "100%",
    height: 200,
  },
  title: {
    fontWeight: "bold",
    textAlign: "centre",
    fontSize: 18,
  },
});

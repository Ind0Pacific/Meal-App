import { Image, Pressable, StyleSheet, Text, View } from "react-native";

function MealItem({ title, imageURL, duration, complexity, affordability }) {
  return (
    <View style={Styles.MealItem}>
      <Pressable>
        <View>
          <Image source={{ uri: imageURL }} />
          <Text style={Styles.title}> {title} </Text>
        </View>
        <View style={Styles.details}>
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
  mealItem: {
    margin: 16,
    borderRadius: 8,
    overflow: "hidden",
    backgroudColor: "white",
  },

  Image: {
    window: "100%",
    height: 200,
  },
  title: {
    fontWeight: "bold",
    textAlign: "centre",
    fontSize: 18,
    margin: 8,
  },
  details: {
    flexDirection: "row",
    alignItems: "center",
    paddind: 8,
  },
});

import {
    Image,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";

function MealItem({ title, imageURL, duration, complexity, affordability }) {
  return (
    <View style={Styles.MealItem}>
      <Pressable
        android_ripple={{ color: "#ccc" }}
        style={(pressed) => (pressed ? Styles.buttonPressed : null)}
        onPress={onPress}
      >
        <View style={Styles.innerContainer}>
          <View>
            <Image source={{ uri: imageURL }} />
            <Text style={Styles.title}> {title} </Text>
          </View>
          <View style={Styles.details}>
            <Text style={Styles.detailItem}>{duration}m</Text>
            <Text style={Styles.detailItem}>{complexity.toUpperCase()}</Text>
            <Text style={Styles.detailItem}>{affordability.toUpperCase()}</Text>
          </View>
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
    backgroudColor: "white",
    shadowColor: "black",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    backgroundColor: "white",
    overflow: Platform.OS === "android" ? "hidden" : "visible",
  },
  buttonPressed: {
    opacity: 0.5,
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
    justifyContent: "centre",
    paddind: 8,
  },
  detailItem: {
    marginHorizontal: 4,
    fontSize,
  },
  innerContainer: {
    borderRadius: 8,
    overflow: "hidden",
  },
});

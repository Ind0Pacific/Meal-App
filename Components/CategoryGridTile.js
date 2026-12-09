import { Platform, Pressable, StyleSheet, Text, View } from "react-native";

function CatergoryGridTile(title, color, onPress) {
  return (
    <View style={Styles.gridItem}>
      <Pressable
        android_ripple={{ color: "#ccc" }}
        style={(pressed) => [
          Styles.button,
          pressed ? Styles.buttonPressed : null,
        ]}
        onPress={onPress}
      >
        <View style={[Styles.innerContainer, { backgroundColor: color }]}>
          <Text style={Styles.title}>{title}</Text>
        </View>
      </Pressable>
    </View>
  );
}

export default CatergoryGridTile;

const Styles = StyleSheet.create({
  gridItem: {
    flex: 1,
    margin: 16,
    height: 150,
    borderRadius: 8,
    elevation: 4,
    shadowColor: "black",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    backgroundColor: "white",
    overflow: Platform.OS === "android" ? "hidden" : "visible",
  },
  innerContainer: {
    flex: 1,
    padding: 16,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
  },
  button: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
  buttonPressed: {
    opacity: 0.5,
  },
});

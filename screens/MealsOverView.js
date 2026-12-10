import { StyleSheet, Text, View } from "react-native";

function MealsOverView({ route }) {
  const catID = route.params.categoryID;
  return (
    <View style={styles.container}>
      <Text>MEALS OVERVIEW SCREEN - {catID} </Text>
    </View>
  );
}

export default MealsOverView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});

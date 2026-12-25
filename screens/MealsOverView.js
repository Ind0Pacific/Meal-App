import { FlatList, StyleSheet, View } from "react-native";
import MealItem from "../Components/MealItem";
import { CATEGORIES, MEALS } from "../data/dummydata";

function MealsOverView({ route, navigation }) {
  const catID = route.params.categoryID;
  const displayedMeals = MEALS.filter((mealItem) => {
    return mealItem.categoryID.indexof(catID) >= 0;
  });

  const categoryTitle = CATEGORIES.find(
    (category) => category.id === catID,
  ).title;
  navigation.setOptions({});

  function renderMealItem(item) {
    const item = itemData.item;

    const MealItemProp = {
      title: item.title,
      imageURL: item.imageURL,
      affordability: item.affordability,
      duration: item.duration,
    };
    return <MealItem {...MealItemProp} />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={displayedMeals}
        keyExtractor={(item) => item.id}
        renderItem={renderMealItem}
      />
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

import { FlatList } from "react-native";
import CatergoryGridTile from "../Components/CategoryGridTile";
import { CATEGORIES } from "../data/dummydata";

function CatergoriesScreen({ navigation }) {
  function renderCategoryItem(itemData) {
    function pressHandler() {
      navigation.navigate("MealsOverView", {
        categoryID: itemData.item.id,
      });
    }
    return (
      <CatergoryGridTile
        title={itemData.item.title}
        color={itemData.item.color}
        onPress={pressHandler}
      />
    );
  }
  return (
    <FlatList
      data={CATEGORIES}
      keyExtractor={(item) => item.id}
      renderItem={renderCategoryItem}
      numColumns={2}
    />
  );
}

export default CatergoriesScreen;

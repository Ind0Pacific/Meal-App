import { FlatList } from "react-native";
import CatergoryGridTile from "../Components/CategoryGridTile";
import { CATEGORIES } from "../data/dummydata";

function renderCategoryItem(itemData) {
  return (
    <CatergoryGridTile
      title={itemData.item.title}
      color={itemData.item.color}
    />
  );
}
function CatergoriesScreen() {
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

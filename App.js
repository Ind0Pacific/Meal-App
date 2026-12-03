import { StatusBar, StyleSheet } from "react-native";

export default function App() {
  return (
    <>
      <StatusBar styles="light" />
      <CategoriesScreen />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});

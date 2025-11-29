import { View, StyleSheet } from "react-native";
import React from "react";
import { MenuItemList } from "../components/home";
import { MenuSearchBar, MenuSort } from "../components/menu";
import { COLORS, SIZES } from "../common";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <SafeAreaView>
      <View style={styles.searchContainer}>
        <MenuSearchBar />
        <MenuSort/>
      </View>
      <MenuItemList />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingLeft: SIZES.small / 2,
    backgroundColor: COLORS.white,
  },
  searchContainer: {
    margin: SIZES.xSmall,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
});

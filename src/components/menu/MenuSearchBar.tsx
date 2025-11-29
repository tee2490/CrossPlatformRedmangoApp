import { View, StyleSheet, TextInput } from "react-native";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import { debounce } from "lodash";
import { useCallback, useEffect, useState } from "react";
import { COLORS } from "../../common";
import { useDispatch } from "react-redux";
import { setSearchItem } from "../../redux/menuItemSlice";

export default function MenuSearchBar() {
  const [debouncedValue, setDebouncedValue] = useState<string>("");
  const dispatch = useDispatch();

  // Create a debounced function
  const debouncedSearch = useCallback(
    debounce((text: string) => {
      setDebouncedValue(text);
    }, 1000), // 1000 ms debounce time
    []
  );

  // Handle input change
  const handleChange = (text: string) => {
    debouncedSearch(text);
  };

  useEffect(() => {
    dispatch(setSearchItem(debouncedValue));
  }, [debouncedValue]);

  return (
    <View style={styles.container}>
      <EvilIcons name="search" size={24} color={COLORS.primary2} />
      <TextInput
        placeholder="Search here..."
        style={styles.textInput}
        onChangeText={handleChange}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    borderWidth: 1,
    borderRadius: 5,
    borderColor: COLORS.primary2,
    padding: 10,
    alignItems: "center",
  },
  textInput: {
    paddingLeft: 10,
    flex: 1,
    color: COLORS.primary2,
    fontSize: 18,
  },
});

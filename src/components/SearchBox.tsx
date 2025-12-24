import React, { FC, useCallback } from "react";
import { TextInput, StyleSheet } from "react-native";

interface Props {
  value: string;
  onChange: (text: string) => void;
  placeholder?: string;
}

const SearchBox: FC<Props> = ({
  value,
  onChange,
  placeholder = "Search...",
}) => {
  const handleChange = useCallback(
    (text: string) => {
      onChange(text);
    },
    [onChange]
  );

  return (
    <TextInput
      value={value}
      onChangeText={handleChange}
      placeholder={placeholder}
      placeholderTextColor="#000"
      style={styles.input}
      autoCorrect={false}
      autoCapitalize="none"
      clearButtonMode="while-editing"
      returnKeyType="search"
      accessibilityRole="search"
      accessibilityLabel="Search input"
    />
  );
};

export default SearchBox;

const styles = StyleSheet.create({
  input: {
    margin: 17,
    padding: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
    fontSize: 16,
    elevation: 2,
  },
});
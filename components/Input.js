import { StyleSheet, TextInput } from "react-native";
export default function Input(props) {
  const { placeholder, value, onChangeText, hiddingText } = props;
  return (
    <TextInput
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeText}
      style={styles.textInput}
      secureTextEntry={hiddingText}
    />
  );
}

const styles = StyleSheet.create({
  textInput: {
    borderBottomWidth: 2,
    borderBottomColor: "gray",
    width: "80%",
    lineHeight: 30,
    textAlignVertical: "bottom",
  },
});

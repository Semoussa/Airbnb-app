import { Pressable, StyleSheet, Text } from "react-native";
import { Colors } from "../constants/colors";
export default function AuthButton(props) {
  const { text, handleSubmit } = props;
  return (
    <Pressable onPress={handleSubmit} style={styles.btn}>
      <Text style={styles.btnText}>{text}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btnText: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.textSecondary,
    textAlign: "center",
  },
  btn: {
    borderWidth: 3,
    borderColor: Colors.primary,
    borderStyle: "solid",
    borderRadius: 50,
    paddingVertical: 10,
    paddingHorizontal: 40,
    marginTop: 10,
    marginBottom: 15,
  },
});

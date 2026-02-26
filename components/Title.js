import { StyleSheet, Text } from "react-native";
import { Colors } from "../constants/colors";
export default function Title(props) {
  const { title } = props;
  return <Text style={styles.title}>{title}</Text>;
}

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.text,
    justifyContent: "center",
    alignContent: "center",
  },
});

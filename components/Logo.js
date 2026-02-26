import { Image, StyleSheet, Text, View } from "react-native";
import logo from "../assets/logo.png";
export default function Logo() {
  return <Image source={logo} resizeMode="cover" style={styles.image} />;
}

const styles = StyleSheet.create({
  image: {
    width: 100,
    height: 100,
  },
});

import { View, Text, StyleSheet, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { Colors } from "../../constants/colors";
import Logo from "../../components/Logo";
export default function HomePage() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Logo />
      <Text style={styles.title}>Bienvenue sur AirBnB !</Text>
      <Pressable
        onPress={() => {
          router.push("/signup");
        }}
      >
        <Text style={styles.btnText}>Inscrivez-vous !</Text>
      </Pressable>
      <Pressable
        onPress={() => {
          router.push("/login");
        }}
      >
        <Text style={styles.btnText}>Se connecter ?</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  btnText: {
    fontSize: 24,
    color: Colors.primary,
    fontWeight: "700",
    textDecorationLine: "underline",
  },
});

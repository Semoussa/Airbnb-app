import { View, Text, StyleSheet } from "react-native";
import AuthButton from "../../components/AuthButton";
import { Link } from "expo-router";
import { Colors } from "../../constants/colors";
import Logo from "../../components/Logo";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import Title from "../../components/Title";
import Constants from "expo-constants";
import Input from "../../components/Input";
import { useContext, useState } from "react";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const { login } = useContext(AuthContext);
  console.log("LOGIN >", login);

  const handleSubmit = async () => {
    try {
      if (!email || !password) {
        setErrorMessage("Tous les champs doivent être remplis");
      }
      const { data } = await axios.post(
        "https://lereacteur-bootcamp-api.herokuapp.com/api/airbnb/user/log_in",
        { email, password },
      );
      // console.log(data);
      if (data.id && data.token) {
        login(data.token, data.id);
      }
    } catch (error) {
      const apiError = error?.response?.data?.message;
      console.log(apiError);

      if (apiError || apiError === undefined) {
        setErrorMessage("Une erreur est survenue. Réessayez !");
      }
    }
  };

  return (
    <KeyboardAwareScrollView
      style={styles.scrollview}
      contentContainerStyle={styles.container}
    >
      <View style={styles.box}>
        <Logo />
        <Title title="Se connecter" />
      </View>
      <View style={styles.form}>
        <Input
          placeholder="xyz@example.com"
          value={email}
          onChangeText={setEmail}
        />
        <Input
          placeholder="Mot de passe"
          value={password}
          onChangeText={setPassword}
          hiddingText={true}
        />
      </View>
      {errorMessage ? (
        <Text style={styles.errorMessage}>{errorMessage}</Text>
      ) : null}
      <AuthButton handleSubmit={handleSubmit} text="Se connecter" />
      <Link href={"/signup"} style={styles.linkText}>
        Vous n'avez pas de compte ? Inscrivez-vous !
      </Link>
    </KeyboardAwareScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "space-evenly",
    // flex: 1,
    alignItems: "center",
    // backgroundColor: "#feef",
    paddingTop: Constants.statusBarHeight,
    // borderWidth: 2,
    gap: 10,
  },
  linkText: {
    fontSize: 16,
    color: Colors.textSecondary,
    textDecorationLine: "none",
  },

  form: {
    // borderWidth: 2,
    paddingVertical: 20,
    gap: 20,
    alignItems: "center",
    width: "100%",
  },
  box: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
    width: "100%",
    gap: 15,
  },
  scrollview: {
    width: "100%",
    // flex: 1,
  },

  userDesc: {
    borderWidth: 2,
    borderColor: "gray",
    width: "80%",
    lineHeight: 30,
    textAlignVertical: "top",
    height: 100,
  },
  errorMessage: {
    color: "red",
    fontSize: 14,
    textAlign: "center",
    marginVertical: 8,
  },
});

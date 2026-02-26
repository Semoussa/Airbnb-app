import { View, Text, StyleSheet, TextInput } from "react-native";
import AuthButton from "../../components/AuthButton";
import { Link } from "expo-router";
import { Colors } from "../../constants/colors";
import Logo from "../../components/Logo";
import { useState } from "react";
import Input from "../../components/Input";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import Constants from "expo-constants";
import axios from "axios";
import Title from "../../components/Title";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [description, setDescription] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const handleSubmit = async () => {
    try {
      if (confirmPassword !== password) {
        setErrorMessage("Les 2 mots de passe ne sont pas identiques");
        console.log(errorMessage);

        return;
      }
      if (
        !email ||
        !password ||
        !confirmPassword ||
        !description ||
        !userName
      ) {
        setErrorMessage("Tous les champs doivent être renseignés");
        console.log(errorMessage);

        return;
      }

      const { data } = await axios.post(
        "https://lereacteur-bootcamp-api.herokuapp.com/api/airbnb/user/sign_up",
        {
          email,
          username: userName,
          description,
          password,
        },
      );

      if (data.id && data.token) {
        alert("votre compte a été crée avec succés");
      }

      console.log("DONNEES>>>", data);
    } catch (error) {
      const apiError = error.response?.data?.message || error.message;
      if (apiError) {
        setErrorMessage("Ce compte existe déjà. Connectez-vous !");
      }

      console.log(error.response?.data);
    }
  };
  return (
    <KeyboardAwareScrollView
      enableOnAndroid
      keyboardShouldPersistTaps="always"
      extraScrollHeight={40}
      style={styles.scrollview}
      contentContainerStyle={styles.container}
    >
      <View style={styles.box}>
        <Logo />
        <Title title="S'inscrire" />
      </View>
      <View style={styles.form}>
        <Input
          placeholder="xyz@example.com"
          value={email}
          onChangeText={setEmail}
        />
        <Input
          placeholder="Nom d'utilisateur"
          value={userName}
          onChangeText={setUserName}
        />
        <TextInput
          editable
          multiline
          numberOfLines={5}
          maxLength={100}
          placeholder="Décrivez-vous en quelques mots..."
          value={description}
          onChangeText={setDescription}
          style={[styles.userDesc]}
        />
        <Input
          placeholder="Mot de passe"
          value={password}
          onChangeText={setPassword}
          hiddingText={true}
        />
        <Input
          placeholder="Confirmez le mot de passe"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          hiddingText={true}
        />
      </View>
      <View style={styles.box}>
        {errorMessage ? (
          <Text style={styles.errorMessage}>{errorMessage}</Text>
        ) : null}
        <AuthButton handleSubmit={handleSubmit} text="S'inscrire !" />
        <Link href={"/login"} style={styles.linkText}>
          Vous avez déjà un compte ? Connectez-vous !
        </Link>
      </View>
    </KeyboardAwareScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    // justifyContent: "space-evenly",
    flexGrow: 1,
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

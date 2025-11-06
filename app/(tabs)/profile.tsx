import { Card } from "@rneui/base";
import { signOut, updateProfile } from "firebase/auth";
import React, { use, useEffect, useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import { auth } from "../../firebase/config";
import {router} from "expo-router";

const Profile = () => {
  const user = auth.currentUser;
  const [displayName, setDisplayName] = useState(user?.displayName || "");


  const handlerLogout = () => {
    signOut(auth)
      .then(() => {
        // Sign-out successful.
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handlerEditProfile = () => {
    if (auth.currentUser) {
      updateProfile(auth.currentUser, {
        displayName: "Anibal Paini",
      })
        .then(() => {
          // Profile updated!
          // ...
        })
        .catch((error) => {
          // An error occurred
          // ...
        });
    }else{
        router.replace("/login"); 
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Profile</Text>
      <Card containerStyle={styles.card}>
        <Card.Title>Usuario</Card.Title>
        <Card.Divider />
        <Text>Nombre: {user?.displayName || "No disponible"}</Text>
        <Text>Email: {user?.email || "No disponible"}</Text>
        {/* <View style={styles.button}>
          <Button title="Editar" onPress={handlerEditProfile} />
        </View> */}

        <View style={styles.button}>
          <Button title="Cerrar sesión" onPress={handlerLogout} />
        </View>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    backgroundColor: "#fff",
    flex: 1,
    padding: 5,
  },
  titulo: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 40,
    marginBottom: 20,
  },
  button: {
    marginTop: 20,
  },
  card: {
    width: "100%",
    maxWidth: 300,
  },
});

export default Profile;

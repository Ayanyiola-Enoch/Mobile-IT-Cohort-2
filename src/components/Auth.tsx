import { Button, Input } from "@rneui/themed";
import React, { useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import Toast from "react-native-toast-message";
import { supabase } from "../lib/supabase";

export default function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function signInWithEmail() {
    setLoading(true);
    console.log({ email, password });
    const { error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });

    if (error) {
      Toast.show({
        type: "error",
        text1: "Sign in failed",
        text2: error.message,
      });
    }
    setLoading(false);
  }

  async function signUpWithEmail() {
    setLoading(true);
    console.log({ email, password });

    const { error } = await supabase.auth.signUp({
      email: email,
      password: password,
    });

    if (error) {
      Toast.show({
        type: "error",
        text1: "Sign up failed",
        text2: error.message,
      });
    } else {
      Toast.show({
        type: "success",
        text1: "Account created",
        text2: "Check your email for confirmation.",
      });
    }
    setLoading(false);
  }

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <View style={[styles.verticallySpaced, styles.mt20]}>
        <View style={{ marginVertical: 20 }}>
          <Text style={{ fontSize: 25, textAlign: "center" }}>Welcome</Text>
        </View>
        <Input
          label="Email"
          leftIcon={{ type: "font-awesome", name: "envelope" } as any}
          onChangeText={(text) => setEmail(text)}
          value={email}
          placeholder="email@address.com"
          autoCapitalize={"none"}
        />
      </View>
      <View style={styles.verticallySpaced}>
        <Input
          label="Password"
          leftIcon={{ type: "font-awesome", name: "lock" } as any}
          onChangeText={(text) => setPassword(text)}
          value={password}
          secureTextEntry={true}
          placeholder="Password"
          autoCapitalize={"none"}
        />
      </View>
      <View style={[styles.verticallySpaced, styles.mt20]}>
        <Button
          title="Sign in"
          onPress={() => signInWithEmail()}
          disabled={loading}
        />
        {loading ? <ActivityIndicator /> : null}
      </View>
      <View style={styles.verticallySpaced}>
        <Button
          title="Sign up"
          disabled={loading}
          onPress={() => signUpWithEmail()}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 40,
    padding: 12,
  },
  verticallySpaced: {
    paddingTop: 4,
    paddingBottom: 4,
    alignSelf: "stretch",
  },
  mt20: {
    marginTop: 20,
  },
});

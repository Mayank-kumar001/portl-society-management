import { useAuthStore } from "@/store/auth-store";
import { Link } from "expo-router";
import React, { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

const signup = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { signUp } = useAuthStore();
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Create account</Text>
        <Text style={styles.subtitle}>Start your journey today</Text>

        <TextInput
          style={styles.input}
          placeholder="Name"
          placeholderTextColor="#8b8b97"
          onChangeText={setName}
        />

        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#8b8b97"
          autoCapitalize="none"
          keyboardType="email-address"
          onChangeText={setEmail}
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#8b8b97"
          onChangeText={setPassword}
          secureTextEntry
        />

        <Pressable style={styles.button} onPress={async() => {
            console.log("signing up...")
            const err = await signUp( name, email, password);
            if (err) {
                console.error("Sign up failed:", err);
            }
        }}>
          <Text style={styles.buttonText}>Sign Up</Text>
        </Pressable>

        <Link href="/(auth)/signIn" asChild>
          <Pressable>
            <Text style={styles.linkText}>Already have an account?</Text>
          </Pressable>
        </Link>
      </View>
    </View>
  );
};

export default signup;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#0a0a0c",
  },
  card: {
    backgroundColor: "#16161d",
    borderRadius: 16,
    padding: 24,
  },
  title: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 8,
  },
  subtitle: {
    color: "#9ca3af",
    fontSize: 14,
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#2f2f3a",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: "#ffffff",
    marginBottom: 12,
  },
  button: {
    backgroundColor: "#bdf06e",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
  },
  buttonText: {
    color: "#0a0a0c",
    fontWeight: "700",
  },
  linkText: {
    color: "#bdf06e",
    textAlign: "center",
    marginTop: 16,
  },
});
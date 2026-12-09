import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Link,router} from "expo-router";

const broken: number = 'text';
export default function HomeScreen() {
  const [likes, setLikes] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello, World!</Text>
      <Text style={styles.name}>Tomiris Makisheva</Text>
      <Text style={styles.likes}>Likes: {likes}</Text>
      <Pressable onPress={() => setLikes(likes + 1)} style={styles.button}>
        <Text style={styles.buttonText}>Like</Text>
      </Pressable>
      <Link href="/events" asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText }>Events</Text>
        </Pressable>
      </Link>
      <Pressable onPress={() => router.push("/account")} style={styles.button}>
        <Text style={styles.buttonText}>Account</Text>
      </Pressable>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 32,
  },
  name: {
    fontSize: 20,
  },
  likes: {
    fontSize: 18,
    marginTop: 16,
  },
  button: {
    minHeight: 44,
    paddingHorizontal: 24,
    marginTop: 12,
    backgroundColor: "#1d4ed8",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
  },
});
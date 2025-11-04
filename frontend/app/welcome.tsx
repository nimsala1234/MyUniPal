import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';

export default function Welcome() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>MyUniPal</Text>
      </View>

      <Text style={styles.welcome}>Welcome to MyUniPal!</Text>

      <Image
        source={{ uri: 'https://cdn-icons-png.flaticon.com/512/2922/2922552.png' }}
        style={styles.image}
      />

      <Text style={styles.subtitle}>Simplifying student life and admin decisions.</Text>

      <Link href="/login" asChild>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Signup</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', backgroundColor: '#EAF3FF' },
  header: {
    backgroundColor: '#001F3F',
    width: '100%',
    alignItems: 'center',
    paddingVertical: 25,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  title: { color: 'white', fontSize: 28, fontWeight: 'bold' },
  welcome: { marginTop: 40, fontSize: 18, color: '#001F3F' },
  image: { width: 120, height: 120, marginTop: 40 },
  subtitle: { textAlign: 'center', color: '#555', marginVertical: 20, width: '70%' },
  button: { backgroundColor: '#001F3F', paddingHorizontal: 40, paddingVertical: 12, borderRadius: 10 },
  buttonText: { color: 'white', fontSize: 16 },
});

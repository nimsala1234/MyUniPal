import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Link } from 'expo-router';

export default function Login() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>MyUniPal</Text>
      </View>

      <TouchableOpacity style={styles.googleBtn}>
        <Image
          source={{ uri: 'https://cdn-icons-png.flaticon.com/512/2991/2991148.png' }}
          style={styles.icon}
        />
        <Text style={styles.btnText}>Continue with Google</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.emailBtn}>
        <Image
          source={{ uri: 'https://cdn-icons-png.flaticon.com/512/732/732200.png' }}
          style={styles.icon}
        />
        <Text style={styles.btnText}>Continue with Email</Text>
      </TouchableOpacity>

      <Text style={styles.signupText}>
        New to MyUniPal?{' '}
        <Link href="/welcome" style={styles.signupLink}>
          SignUp
        </Link>
      </Text>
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
  googleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    marginTop: 100,
    width: '80%',
    justifyContent: 'center',
  },
  emailBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    marginTop: 20,
    width: '80%',
    justifyContent: 'center',
  },
  icon: { width: 24, height: 24, marginRight: 10 },
  btnText: { fontSize: 16 },
  signupText: { marginTop: 30, color: '#555' },
  signupLink: { fontWeight: 'bold', color: '#001F3F' },
});

import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <View style={styles.logo}>
        <Text style={styles.logoIcon}>✂</Text>
      </View>

      <Text style={styles.title}>Barbearia Alpha</Text>
      <Text style={styles.subtitle}>Painel Administrativo</Text>

      <View style={styles.card}>
        <Text style={styles.label}>E-MAIL</Text>
        <TextInput style={styles.input} placeholder="joao@barbearia.com" />

        <Text style={styles.label}>SENHA</Text>
        <TextInput
          style={styles.input}
          placeholder="********"
          secureTextEntry
        />

        <Text style={styles.forgot}>Esqueci minha senha</Text>
      </View>

      <Pressable style={styles.button}>
        <Text style={styles.buttonText}>Entrar</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F8F8",
    justifyContent: "center",
    padding: 25,
  },

  logo: {
    width: 80,
    height: 80,
    borderRadius: 18,
    backgroundColor: "#111",
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 18,
  },

  logoIcon: {
    color: "#FFF",
    fontSize: 34,
  },

  title: {
    textAlign: "center",
    fontSize: 28,
    fontWeight: "bold",
  },

  subtitle: {
    textAlign: "center",
    color: "gray",
    marginBottom: 35,
  },

  card: {
    backgroundColor: "#FFF",
    borderRadius: 18,
    padding: 20,
    elevation: 3,
  },

  label: {
    fontWeight: "bold",
    color: "#888",
    marginBottom: 8,
    marginTop: 10,
  },

  input: {
    backgroundColor: "#F3F3F3",
    borderRadius: 10,
    padding: 15,
    marginBottom: 12,
  },

  forgot: {
    textAlign: "right",
    color: "#666",
    marginTop: 5,
  },

  button: {
    backgroundColor: "#111",
    marginTop: 25,
    padding: 18,
    borderRadius: 15,
  },

  buttonText: {
    color: "#FFF",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
  },
});

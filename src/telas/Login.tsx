import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Keyboard,
  TouchableWithoutFeedback,
  Image,
  ImageBackground,
} from "react-native";
import { useTema } from "../componentes/Tema";

export default function Login({ navigation }: any) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const tema = useTema();

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={[styles.fundoBase, { backgroundColor: tema.cores.fundo }]}>
        <ImageBackground
          source={tema.fundoImagem}
          resizeMode="repeat"
          style={styles.pattern}
          imageStyle={styles.patternImage}
        >
          <View style={styles.container}>
            <View style={[styles.card, { backgroundColor: tema.cores.card }]}>
              <View style={styles.header}>
                <Image
                  source={require("../imagens/logo.png")}
                  style={styles.logo}
                />

                <Text style={[styles.titulo, { color: tema.cores.texto }]}>
                  SAÚDE <Text style={styles.mais}>+</Text>
                </Text>
              </View>

              <TextInput
                style={[
                  styles.input,
                  {
                    backgroundColor: tema.cores.input,
                    color: tema.cores.textoInput,
                  },
                ]}
                placeholder="Email"
                placeholderTextColor={tema.cores.placeholder}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />

              <TextInput
                style={[
                  styles.input,
                  {
                    backgroundColor: tema.cores.input,
                    color: tema.cores.textoInput,
                  },
                ]}
                placeholder="Senha"
                placeholderTextColor={tema.cores.placeholder}
                value={senha}
                onChangeText={setSenha}
                secureTextEntry
              />

              <TouchableOpacity
                style={[styles.botao, { backgroundColor: tema.cores.botao }]}
              >
                <Text
                  style={[
                    styles.textoBotao,
                    { color: tema.cores.textoBotao },
                  ]}
                >
                  Entrar
                </Text>
              </TouchableOpacity>

              <View style={styles.links}>
                <TouchableOpacity onPress={() => navigation.navigate("Registro")}>
                  <Text style={[styles.link, { color: tema.cores.link }]}>
                    Primeiro acesso
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity>
                  <Text style={[styles.link, { color: tema.cores.link }]}>
                    Esqueci a senha
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ImageBackground>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  fundoBase: {
    flex: 1,
  },

  pattern: {
    flex: 1,
  },

  patternImage: {
    transform: [{ scale: 2 }],
  },

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  card: {
    width: "100%",
    maxWidth: 380,
    borderRadius: 26,
    padding: 24,
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 10,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 25,
  },

  logo: {
    width: 70,
    height: 70,
    marginRight: 10,
  },

  titulo: {
    fontSize: 30,
    fontWeight: "300",
  },

  mais: {
    color: "#59E4A8",
    fontWeight: "600",
  },

  input: {
    width: "100%",
    height: 46,
    borderRadius: 5,
    paddingHorizontal: 12,
    marginBottom: 15,
  },

  botao: {
    height: 48,
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 5,
  },

  textoBotao: {
    fontWeight: "600",
    fontSize: 16,
  },

  links: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
  },

  link: {
    fontSize: 14,
  },
});
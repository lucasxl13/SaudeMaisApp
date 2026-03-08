import { useRef, useState } from "react";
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

export default function Registro({ navigation }: any) {
  const tema = useTema();

  const [etapa, setEtapa] = useState(1);

  const [usuario, setUsuario] = useState("");
  const [email, setEmail] = useState("");
  const [confirmarEmail, setConfirmarEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");

  const confirmarEmailRef = useRef<TextInput>(null);
  const confirmarSenhaRef = useRef<TextInput>(null);

  const estiloInput = [
    styles.input,
    { backgroundColor: tema.cores.input, color: tema.cores.textoInput },
  ];

  const avancar = () =>
    etapa < 3 ? setEtapa(etapa + 1) : navigation.navigate("Login");

  const voltar = () =>
    etapa > 1 ? setEtapa(etapa - 1) : navigation.goBack();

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
              <View>
                <View style={styles.header}>
                  <Image
                    source={require("../imagens/logo.png")}
                    style={styles.logo}
                  />
                <Text style={[styles.titulo, { color: tema.cores.texto }]}>
                  SAÚDE <Text style={styles.mais}>+</Text>
                </Text>
                </View>

                <View style={styles.progressoContainer}>
                  {[1, 2, 3].map((i) => (
                    <View
                      key={i}
                      style={[
                        styles.progressoItem,
                        {
                          backgroundColor:
                            i <= etapa ? tema.cores.botao : tema.cores.input,
                        },
                      ]}
                    />
                  ))}
                </View>

                <Text
                  style={[styles.passoTexto, { color: tema.cores.placeholder }]}
                >
                  Etapa {etapa} de 3
                </Text>

                <View style={styles.formArea}>
                  {etapa === 1 && (
                    <>
                      <Text style={[styles.etapaTitulo, { color: tema.cores.texto }]}>
                        Crie seu usuário
                      </Text>

                      <TextInput
                        style={estiloInput}
                        placeholder="Nome de usuário"
                        placeholderTextColor={tema.cores.placeholder}
                        value={usuario}
                        onChangeText={setUsuario}
                        returnKeyType="next"
                        onSubmitEditing={avancar}
                      />
                    </>
                  )}

                  {etapa === 2 && (
                    <>
                      <Text style={[styles.etapaTitulo, { color: tema.cores.texto }]}>
                        Seu email
                      </Text>

                      <TextInput
                        style={estiloInput}
                        placeholder="Email"
                        placeholderTextColor={tema.cores.placeholder}
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="email-address"
                        returnKeyType="next"
                        onSubmitEditing={() => confirmarEmailRef.current?.focus()}
                      />

                      <TextInput
                        ref={confirmarEmailRef}
                        style={estiloInput}
                        placeholder="Confirmar email"
                        placeholderTextColor={tema.cores.placeholder}
                        value={confirmarEmail}
                        onChangeText={setConfirmarEmail}
                        keyboardType="email-address"
                        returnKeyType="done"
                        onSubmitEditing={avancar}
                      />
                    </>
                  )}

                  {etapa === 3 && (
                    <>
                      <Text style={[styles.etapaTitulo, { color: tema.cores.texto }]}>
                        Crie sua senha
                      </Text>

                      <TextInput
                        style={estiloInput}
                        placeholder="Senha"
                        placeholderTextColor={tema.cores.placeholder}
                        value={senha}
                        onChangeText={setSenha}
                        secureTextEntry
                        returnKeyType="next"
                        onSubmitEditing={() => confirmarSenhaRef.current?.focus()}
                      />

                      <TextInput
                        ref={confirmarSenhaRef}
                        style={estiloInput}
                        placeholder="Confirmar senha"
                        placeholderTextColor={tema.cores.placeholder}
                        value={confirmarSenha}
                        onChangeText={setConfirmarSenha}
                        secureTextEntry
                        returnKeyType="done"
                        onSubmitEditing={avancar}
                      />
                    </>
                  )}
                </View>
              </View>

              <View style={styles.botoesLinha}>
                <TouchableOpacity
                  style={[
                    styles.botaoSecundario,
                    { borderColor: tema.cores.botao },
                  ]}
                  onPress={voltar}
                >
                  <Text
                    style={[
                      styles.textoBotaoSecundario,
                      { color: tema.cores.botao },
                    ]}
                  >
                    {etapa === 1 ? "Voltar" : "Anterior"}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.botaoPrincipal,
                    { backgroundColor: tema.cores.botao },
                  ]}
                  onPress={avancar}
                >
                  <Text
                    style={[
                      styles.textoBotao,
                      { color: tema.cores.textoBotao },
                    ]}
                  >
                    {etapa === 3 ? "Finalizar" : "Continuar"}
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
  fundoBase: { flex: 1 },
  pattern: { flex: 1 },
  patternImage: { transform: [{ scale: 2 }] },

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  card: {
    width: "100%",
    maxWidth: 390,
    minHeight: 460,
    borderRadius: 28,
    padding: 24,
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 10,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },

  logo: { width: 70, height: 70, marginRight: 10 },

  titulo: { fontSize: 30, fontWeight: "300" },

  mais: { color: "#59E4A8", fontWeight: "600" },

  progressoContainer: { flexDirection: "row", gap: 8, marginBottom: 10 },

  progressoItem: { flex: 1, height: 6, borderRadius: 999 },

  passoTexto: { fontSize: 13, marginBottom: 18 },

  formArea: { minHeight: 180, justifyContent: "center" },

  etapaTitulo: { fontSize: 24, fontWeight: "700", marginBottom: 15 },

  input: {
    width: "100%",
    height: 50,
    borderRadius: 10,
    paddingHorizontal: 14,
    marginBottom: 14,
    fontSize: 15,
  },

  botoesLinha: { flexDirection: "row", gap: 12, marginTop: 8 },

  botaoPrincipal: {
    flex: 1,
    height: 50,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },

  botaoSecundario: {
    flex: 1,
    height: 50,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1.5,
  },

  textoBotao: { fontWeight: "700", fontSize: 16 },

  textoBotaoSecundario: { fontWeight: "700", fontSize: 16 },
});
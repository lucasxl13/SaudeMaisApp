import { useState, useCallback, useRef } from "react";
import {
  View,
  StyleSheet,
  Image,
  ImageBackground,
  TouchableOpacity,
  Text,
  TextInput,
  Keyboard,
  TouchableWithoutFeedback,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { useTema } from "../componentes/Tema";

export default function Registro({ navigation }: any) {
  const tema = useTema();

  const [usuario, setUsuario] = useState("");
  const [email, setEmail] = useState("");
  const [confirmarEmail, setConfirmarEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");

  const usuarioRef = useRef<TextInput>(null);
  const emailRef = useRef<TextInput>(null);
  const confirmarEmailRef = useRef<TextInput>(null);
  const senhaRef = useRef<TextInput>(null);
  const confirmarSenhaRef = useRef<TextInput>(null);
  const scrollRef = useRef<any>(null);

  useFocusEffect(
    useCallback(() => {
      return () => {
        setUsuario("");
        setEmail("");
        setConfirmarEmail("");
        setSenha("");
        setConfirmarSenha("");
      };
    }, [])
  );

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

<KeyboardAwareScrollView
  style={styles.formArea}
  contentContainerStyle={styles.formContent}
  showsVerticalScrollIndicator={false}
  keyboardShouldPersistTaps="handled"
  enableOnAndroid={true}
  extraScrollHeight={10}
  extraHeight={80}
  enableAutomaticScroll={true}
  resetScrollToCoords={{ x: 0, y: 0 }}
  keyboardOpeningTime={0}
>
                <TextInput
                  ref={usuarioRef}
                  style={[
                    styles.input,
                    {
                      backgroundColor: tema.cores.input,
                      color: tema.cores.textoInput,
                    },
                  ]}
                  placeholder="Usuário"
                  placeholderTextColor={tema.cores.placeholder}
                  value={usuario}
                  onChangeText={setUsuario}
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="off"
                  textContentType="oneTimeCode"
                  importantForAutofill="no"
                  returnKeyType="next"
                  blurOnSubmit={false}
                  onSubmitEditing={() => emailRef.current?.focus()}
                />

                <TextInput
                  ref={emailRef}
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
                  autoCorrect={false}
                  autoComplete="off"
                  textContentType="oneTimeCode"
                  importantForAutofill="no"
                  returnKeyType="next"
                  blurOnSubmit={false}
                  onSubmitEditing={() => confirmarEmailRef.current?.focus()}
                />

                <TextInput
                  ref={confirmarEmailRef}
                  style={[
                    styles.input,
                    {
                      backgroundColor: tema.cores.input,
                      color: tema.cores.textoInput,
                    },
                  ]}
                  placeholder="Confirmar email"
                  placeholderTextColor={tema.cores.placeholder}
                  value={confirmarEmail}
                  onChangeText={setConfirmarEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="off"
                  textContentType="oneTimeCode"
                  importantForAutofill="no"
                  returnKeyType="next"
                  blurOnSubmit={false}
                  onSubmitEditing={() => senhaRef.current?.focus()}
                />

                <TextInput
                  ref={senhaRef}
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
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="off"
                  textContentType="oneTimeCode"
                  importantForAutofill="no"
                  returnKeyType="next"
                  blurOnSubmit={false}
                  onSubmitEditing={() => confirmarSenhaRef.current?.focus()}
                />

                <TextInput
                  ref={confirmarSenhaRef}
                  style={[
                    styles.input,
                    {
                      backgroundColor: tema.cores.input,
                      color: tema.cores.textoInput,
                    },
                  ]}
                  placeholder="Confirmar senha"
                  placeholderTextColor={tema.cores.placeholder}
                  value={confirmarSenha}
                  onChangeText={setConfirmarSenha}
                  secureTextEntry
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="off"
                  textContentType="oneTimeCode"
                  importantForAutofill="no"
                  returnKeyType="done"
                  onSubmitEditing={Keyboard.dismiss}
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
                    Cadastrar
                  </Text>
                </TouchableOpacity>

                <View style={styles.links}>
                  <TouchableOpacity
                    onPress={() => {
                      Keyboard.dismiss();
                      navigation.goBack();
                    }}
                  >
                    <Text style={[styles.link, { color: tema.cores.link }]}>
                      Voltar para login
                    </Text>
                  </TouchableOpacity>
                </View>
              </KeyboardAwareScrollView>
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
    height: "80%",
    borderRadius: 26,
    paddingTop: 24,
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 10,
    overflow: "hidden",
  },

  header: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    marginBottom: 20,
  },

  logo: {
    width: 70,
    height: 70,
    marginBottom: 8,
  },

  titulo: {
    fontSize: 30,
    fontWeight: "300",
  },

  mais: {
    color: "#59E4A8",
    fontWeight: "600",
  },

  formArea: {
    flex: 1,
  },

  formContent: {
    paddingHorizontal: 24,
    paddingBottom: 60,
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
    justifyContent: "center",
    marginTop: 15,
  },

  link: {
    fontSize: 14,
  },
});
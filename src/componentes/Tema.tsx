import { useColorScheme } from "react-native";

export function useTema() {
  const scheme = useColorScheme();
  const dark = scheme === "dark";

  return {
    dark,

    cores: {
      fundo: dark ? "#1c1c1c" : "#f2f4f7",
      card: dark ? "#3a3a3a" : "#ffffff",
      texto: dark ? "#ffffff" : "#1c1c1c",
      input: dark ? "#2a2a2a" : "#e9eef7",
      textoInput: dark ? "#ffffff" : "#1c1c1c",
      botao: "#59E4A8",
      textoBotao: "#000000",
      link: dark ? "#ffffff" : "#1c1c1c",
      placeholder: dark ? "#aaaaaa" : "#777777",
    },

    fundoImagem: dark
      ? require("../imagens/fundoEscuro.png")
      : require("../imagens/fundoClaro.png"),
  };
}
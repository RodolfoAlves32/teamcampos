import { WHATSAPP_NUMBER, type Equipamento } from "../data/content";

/** Link wa.me com mensagem pré-preenchida. */
export function waLink(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const WA = {
  geral: () => waLink("Olá! Vim pelo site da Team Campos Muay Thai e gostaria de mais informações."),
  experimental: () =>
    waLink("Olá! Vim pelo site da Team Campos e quero agendar minha primeira aula experimental gratuita de Muay Thai."),
  personal: () => waLink("Olá! Vim pelo site da Team Campos e gostaria de agendar um Personal Fight."),
  aula: (dia: string, hora: string, atividade: string) =>
    waLink(`Olá! Vim pelo site da Team Campos e gostaria de fazer uma aula experimental de ${atividade} na ${dia} às ${hora}.`),
  equipamento: (e: Equipamento) => {
    const tamanhos = e.variantes.length > 1 ? `\n${e.varianteLabel}: ${e.variantes.join(", ")}` : "";
    return waLink(
      `Olá! Vim pelo site da Team Campos e gostaria de consultar disponibilidade e valor do equipamento:\n\n*${e.nome}*${tamanhos}`,
    );
  },
  equipamentos: () =>
    waLink("Olá! Vim pelo site da Team Campos e gostaria de saber quais equipamentos vocês têm disponíveis e os valores."),
  treinador: (nome: string, assunto: string, mensagem: string) =>
    waLink(`Olá Guilherme! Meu nome é ${nome}. Quero tirar uma dúvida sobre "${assunto}".\n\nMensagem: ${mensagem}`),
};

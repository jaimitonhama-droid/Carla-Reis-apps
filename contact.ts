export const WHATSAPP_NUMBER = "258835496505";

export const WHATSAPP_DEFAULT_MESSAGE =
  "Olá Carla, vi o seu portfólio e fiquei interessado(a) nos seus serviços. Gostaria de conversar sobre um projeto.";

export function whatsappUrl(message: string = WHATSAPP_DEFAULT_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

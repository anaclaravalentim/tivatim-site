export const WHATSAPP_NUMBER = "5547992734571";
export const CONTACT_EMAIL = "tivatim@outlook.com";

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_DEFAULT_MESSAGE =
  "Olá! Gostaria de falar com um especialista da Tivatim.";

export const WHATSAPP_CNPJ_MESSAGE =
  "Olá! Sou lojista/empresa e gostaria de solicitar uma cotação para CNPJ na Tivatim.";

export const INSTAGRAM_HANDLE = "tivatim_ti";
export const INSTAGRAM_URL = `https://instagram.com/${INSTAGRAM_HANDLE}`;
export const CITY = "Joinville - SC";
export const CNPJ = "68.352.621/0001-78";

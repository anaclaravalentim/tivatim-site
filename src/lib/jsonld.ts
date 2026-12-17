/** Serializa JSON-LD de forma segura para ir dentro de <script> (escapa "<"). */
export const jsonLdString = (data: unknown) =>
  JSON.stringify(data).replace(/</g, "\\u003c");

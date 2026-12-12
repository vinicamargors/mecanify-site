/**
 * Dados editáveis da landing. Um valor `TODO_PREENCHER` bloqueia o build de produção (ver README).
 * IDs de rastreio NÃO ficam aqui: use as variáveis PUBLIC_* (ver .env.example).
 */
export type SiteConfig = {
  contato: {
    /** Só dígitos, com DDI. Ex.: 5511999999999 */
    whatsapp: string;
    mensagemWhatsApp: string;
    email: string;
    assuntoEmail: string;
  };
  urls: { app: string; cadastro: string; site: string };
};

export const PLACEHOLDER = 'TODO_PREENCHER';

export const site: SiteConfig = {
  contato: {
    whatsapp: '5511976608449',
    mensagemWhatsApp: 'Olá! Quero conhecer o Mecanify.',
    email: 'contato@mecanify.com.br',
    assuntoEmail: 'Quero conhecer o Mecanify',
  },
  urls: {
    app: 'https://app.mecanify.com.br/',
    cadastro: 'https://app.mecanify.com.br/?modo=cadastro',
    site: 'https://mecanify.com.br',
  },
};

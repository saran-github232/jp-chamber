/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_URL?: string;
  readonly VITE_CHAMBER_PHONE?: string;
  readonly VITE_CHAMBER_PHONE_E164?: string;
  readonly VITE_CHAMBER_WHATSAPP_NUMBER?: string;
  readonly VITE_CHAMBER_INSTAGRAM_HANDLE?: string;
  readonly VITE_CHAMBER_INSTAGRAM_URL?: string;
  readonly VITE_CHAMBER_EMAIL?: string;
  readonly VITE_BASE_PATH?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

import type { CapacitorConfig } from '@capacitor/cli';
const config: CapacitorConfig = {
  appId: 'fr.chantierpro.app',
  appName: 'CHANTIER PRO',
  webDir: 'www',
  bundledWebRuntime: false,
  android: { allowMixedContent: false }
};
export default config;

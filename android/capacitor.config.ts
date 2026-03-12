import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.akillidolap.app',
  appName: 'Akilli Dolap',
  webDir: 'dist', // Eğer build aldığında 'build' klasörü oluşuyorsa burayı 'build' yap
  bundledWebRuntime: false
};

export default config;
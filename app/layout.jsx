import '@fontsource-variable/inter';
import './globals.css';
import { OfflineRegistration } from './offline-registration';

export const metadata = {
  title: 'UKUCHA | Tecnología para proteger',
  description: 'Conoce UKUCHA, un prototipo compacto de inspección remota para rescate y seguridad minera.',
  icons: { icon: '/media/ukucha-logo.svg' },
};

export default function RootLayout({ children }) {
  return <html lang="es"><body>{children}<OfflineRegistration /></body></html>;
}

import './globals.css';

export const metadata = {
  title: 'Unified Document Viewer',
  description: 'Keyloop technical assessment scenario D'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

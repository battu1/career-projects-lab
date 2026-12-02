import './styles.css';

export const metadata = {
  title: 'Learning Store',
  description: 'A portfolio storefront backed by PostgreSQL',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

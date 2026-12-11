import './globals.css';

export const metadata = {
  title: 'Prof. Abhijit Dnyaneshwar Wanare',
  description: 'Academic educator, researcher and software professional.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

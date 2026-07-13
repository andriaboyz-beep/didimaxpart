import './globals.css';

export const metadata = {
  title: 'DIDIMAX — Platform Trading Forex Terpercaya',
  description: 'DIDIMAX adalah platform trading forex terpercaya di Indonesia. Spread kompetitif, withdraw cepat, support 24/5.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" data-theme="light" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#1a6ff4" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <script dangerouslySetInnerHTML={{
          __html: `
            (function(){
              try {
                var t = localStorage.getItem('didimax-theme') || 
                  (window.matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light');
                document.documentElement.setAttribute('data-theme', t);
              } catch(e){}
            })();
          `
        }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

import type { AppProps } from 'next/app';
import { Familjen_Grotesk } from 'next/font/google';
import Head from 'next/head';
import '../styles/globals.css';

const familjen = Familjen_Grotesk({ subsets: ['latin'], display: 'swap' });

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      </Head>
      <div className={familjen.className}>
        <Component {...pageProps} />
      </div>
    </>
  );
}

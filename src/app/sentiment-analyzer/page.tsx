import Head from "next/head";
import SentimentAnalyzer from "./_components/SentimentAnalyzer";

export default function SentimentAnalyzerPage() {
  return (
    <>
      <Head>
        <title>Sentiment Analysis Demo</title>
      </Head>
      <main className="flex flex-col justify-between min-h-screen bg-gray-100">
        <div className="pt-8 bg-gray-100">
          <h1 className="text-3xl font-bold m-0 text-center text-black">
            IA no Frontend - Análise de Sentimento
          </h1>
        </div>
        <SentimentAnalyzer />
         <div className="py-4 bg-gray-100">
          <div className="text-3xl font-bold m-0 flex flex-row justify-end px-8 gap-4">
            <a
          href="https://www.linkedin.com/in/paulo-victor-cosmo-batista-537047218/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:opacity-80 transition"
        >
             <svg
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="#0077B5"
          >
            <path d="M22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0zM7.12 20.45H3.56V9h3.56v11.45zM5.34 7.59c-1.14 0-2.06-.93-2.06-2.07a2.06 2.06 0 1 1 4.12 0c0 1.14-.92 2.07-2.06 2.07zM20.45 20.45h-3.56v-5.54c0-1.32-.03-3.01-1.83-3.01-1.83 0-2.11 1.43-2.11 2.91v5.64h-3.56V9h3.42v1.56h.05c.48-.9 1.66-1.83 3.42-1.83 3.65 0 4.32 2.4 4.32 5.52v6.21z"/>
          </svg>
        </a>
        <a
          href="https://github.com/pvictorcosmo"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:opacity-80 transition"
        >
          {/* GitHub SVG */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="#181717"
          >
            <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.613-4.042-1.613-.546-1.387-1.333-1.757-1.333-1.757-1.089-.744.083-.729.083-.729 1.205.085 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.775.418-1.305.762-1.605-2.665-.304-5.467-1.332-5.467-5.931 0-1.31.465-2.381 1.235-3.221-.123-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.3 1.23a11.49 11.49 0 0 1 3-.404 11.52 11.52 0 0 1 3 .404c2.29-1.552 3.296-1.23 3.296-1.23.654 1.653.242 2.873.12 3.176.77.84 1.232 1.911 1.232 3.221 0 4.61-2.807 5.625-5.48 5.921.43.372.823 1.102.823 2.222 0 1.606-.014 2.898-.014 3.293 0 .319.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
          </svg>
          </a>
          </div>
        </div>
        
      </main>
    </>
  );
}

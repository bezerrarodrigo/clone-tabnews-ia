import { Suspense } from 'react';
import { Confetti } from './components/Confetti';

export const dynamic = 'force-dynamic';

async function getTotalConteudos() {
  try {
    const res = await fetch(
      'https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1',
      { cache: 'no-store', signal: AbortSignal.timeout(10000) },
    );
    if (!res.ok) {
      throw new Error(`TabNews respondeu com status ${res.status}`);
    }
    const totalHeader = res.headers.get('x-pagination-total-rows');
    const total = totalHeader?.trim() ? Number(totalHeader) : NaN;
    if (!Number.isSafeInteger(total) || total < 0) {
      throw new Error('TabNews retornou um total de conteúdos inválido');
    }
    return total;
  } catch (error) {
    console.error(
      'Não foi possível consultar o total de conteúdos do TabNews:',
      error,
    );
    return null;
  }
}

async function TotalConteudos() {
  const total = await getTotalConteudos();

  return total === null
    ? 'Total de conteúdos indisponível no momento.'
    : `${total.toLocaleString('pt-BR')} conteúdos publicados no TabNews`;
}

export default function Home() {
  return (
    <main className="stage">
      <Confetti />
      <section className="construction">
        <h1>Home quebrada intencionalmente</h1>
        <p>
          Estamos neste exato momento reconstruindo o TabNews, um lugar na
          internet para quem trabalha com tecnologia e precisa consumir
          conteúdos de com valor concreto.
        </p>
        <p className="total">
          <Suspense fallback="Carregando total de conteúdos…">
            <TotalConteudos />
          </Suspense>
        </p>
        <a
          href="https://www.tabnews.com.br"
          target="_blank"
          rel="noopener noreferrer"
        >
          Visitar o site oficial do TabNews
        </a>
      </section>
    </main>
  );
}

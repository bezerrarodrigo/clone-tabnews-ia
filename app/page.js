const nomes = ["Rodrigo", "Thatiana", "Matteo"];

export default function Home() {
  return (
    <main className="stage">
      <h1 className="visually-hidden">Nomes</h1>
      <ul className="names">
        {nomes.map((nome, i) => (
          <li key={nome} style={{ "--i": i }}>
            <span className="name">{nome}</span>
            <span className="signal" aria-hidden="true" />
          </li>
        ))}
      </ul>
    </main>
  );
}

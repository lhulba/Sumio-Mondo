import "./App.css";

function App() {

  const name = "Sumio Mondo"
  const hobby = "Resolver coisas"
  const serie = "Twin Peaks"
  const curso = "Policia"
  const cor = "Verde"

  return (
    <div className="app">

      <div className="card">

        <img
          src="https://preview.redd.it/yasushi-kamijo-looks-a-lot-like-sumio-mondo-was-this-v0-2cgq5bpxegb91.png?width=192&format=png&auto=webp&s=bd21fa32523ed88b6f8f760a01dc952043458383"
          alt="perfil"
        />

        <h1>{name}</h1>

        <p>Hobby: {hobby}</p>

        <p>Serie favorita: {serie}</p>

        <p>Curso: {curso}</p>

        <p>Cor favorita: {cor}</p>

        <button>
          Seguir
        </button>

      </div>
    </div>
  );
}

export default App;
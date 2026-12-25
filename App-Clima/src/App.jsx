import { useEffect, useState } from 'react';
import { resumirDias } from './previsao';
import './App.css';

const API = 'https://api.openweathermap.org/data/2.5';
const API_KEY = import.meta.env.VITE_OPENWEATHER_KEY;

const icone = (codigo, tamanho = '') => `https://openweathermap.org/img/wn/${codigo}${tamanho}.png`;

async function buscar(caminho, cidade, signal) {
  const parametros = new URLSearchParams({ q: cidade, units: 'metric', lang: 'pt_br', appid: API_KEY });
  const resposta = await fetch(`${API}/${caminho}?${parametros}`, { signal });
  if (resposta.status === 404) throw new Error('Cidade não encontrada');
  if (!resposta.ok) throw new Error('O serviço de clima não respondeu. Tente de novo.');
  return resposta.json();
}

function Relogio() {
  const [agora, setAgora] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setAgora(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <p className="data-topo">
      {agora.toLocaleString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}
    </p>
  );
}

function App() {
  const [clima, setClima] = useState(null);
  const [cidadeBusca, setCidadeBusca] = useState('');
  const [cidadeAtual, setCidadeAtual] = useState('São Paulo');
  const [erro, setErro] = useState(API_KEY ? null : 'Falta a chave do OpenWeather no arquivo .env.local');

  useEffect(() => {
    if (!API_KEY) return;
    const pedido = new AbortController();

    Promise.all([buscar('weather', cidadeAtual, pedido.signal), buscar('forecast', cidadeAtual, pedido.signal)])
      .then(([atual, previsao]) => {
        setClima({ atual, dias: resumirDias(previsao.list, previsao.city.timezone) });
        setErro(null);
      })
      .catch((falha) => {
        if (falha.name === 'AbortError') return;
        setErro(falha instanceof TypeError ? 'Sem conexão com a internet' : falha.message);
      });

    return () => pedido.abort();
  }, [cidadeAtual]);

  const pesquisar = (evento) => {
    evento.preventDefault();
    if (cidadeBusca.trim()) setCidadeAtual(cidadeBusca.trim());
  };

  if (!clima && !erro) return <p className="loading">Carregando...</p>;

  return (
    <main className="app-container">
      <Relogio />

      <form onSubmit={pesquisar} className="busca-container" role="search">
        <input
          type="search"
          aria-label="Cidade"
          placeholder="Pesquisar cidade..."
          value={cidadeBusca}
          onChange={(evento) => setCidadeBusca(evento.target.value)}
        />
        <button type="submit">Buscar</button>
      </form>

      {erro && <p className="erro-msg" role="alert">{erro}</p>}

      {clima && (
        <>
          <section className="bloco-atual">
            <h1>{clima.atual.name}</h1>
            <div className="temp-info">
              <p className="temperatura">{Math.round(clima.atual.main.temp)}°C</p>
              <img src={icone(clima.atual.weather[0].icon, '@4x')} alt="" />
            </div>
            <p className="desc">{clima.atual.weather[0].description}</p>
          </section>

          <section className="grid-previsao" aria-label="Próximos dias">
            {clima.dias.map((dia) => (
              <div key={dia.data} className="card-dia">
                <h2>{dia.nome}</h2>
                <img src={icone(dia.icone)} alt={dia.descricao} />
                <p className="temps-container">
                  <span className="max" title="Máxima">{dia.max}°</span>
                  <span className="min" title="Mínima">{dia.min}°</span>
                </p>
              </div>
            ))}
          </section>
        </>
      )}
    </main>
  );
}

export default App;

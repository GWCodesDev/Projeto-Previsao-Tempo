// A API devolve a previsão de 3 em 3 horas. Aqui ela vira um resumo por dia,
// no fuso da cidade, com a mínima e a máxima de verdade.
export function resumirDias(lista, fusoEmSegundos, agora = Date.now()) {
  const dataLocal = (ms) => new Date(ms + fusoEmSegundos * 1000);
  const hoje = dataLocal(agora).toISOString().slice(0, 10);
  const dias = new Map();

  for (const item of lista) {
    const local = dataLocal(item.dt * 1000);
    const data = local.toISOString().slice(0, 10);
    if (data === hoje) continue;
    if (!dias.has(data)) dias.set(data, []);
    dias.get(data).push({ ...item, hora: local.getUTCHours() });
  }

  return [...dias].slice(0, 5).map(([data, itens]) => {
    const meioDia = itens.reduce((a, b) => (Math.abs(b.hora - 12) < Math.abs(a.hora - 12) ? b : a));
    return {
      data,
      nome: new Date(data).toLocaleDateString('pt-BR', { weekday: 'short', timeZone: 'UTC' }).replace('.', ''),
      min: Math.round(Math.min(...itens.map((item) => item.main.temp_min))),
      max: Math.round(Math.max(...itens.map((item) => item.main.temp_max))),
      icone: meioDia.weather[0].icon,
      descricao: meioDia.weather[0].description,
    };
  });
}

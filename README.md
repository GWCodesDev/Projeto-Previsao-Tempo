# Previsão do tempo

Digite uma cidade e veja a temperatura de agora e a previsão dos próximos dias.

![Tela da previsão do tempo de São Paulo](./AppClima.png)

## O que faz

- Mostra a temperatura e a condição do tempo no momento da busca.
- Mostra a mínima e a máxima dos próximos dias. A API responde de 3 em 3 horas, e o app junta tudo por dia, no fuso da cidade.
- Avisa quando a cidade não existe ou quando falta internet.
- Funciona no computador e no celular.

Feito com React, Vite, CSS e a API do [OpenWeather](https://openweathermap.org/api).

## Como rodar

Você precisa do Node.js 20 ou mais novo e de uma chave gratuita do OpenWeather.

```bash
git clone https://github.com/GWCodesDev/Projeto-Previsao-Tempo.git
cd Projeto-Previsao-Tempo/App-Clima
npm install
cp .env.example .env.local   # coloque a sua chave neste arquivo
npm run dev
```

Testes: `npm test`

A chave vai para o navegador de quem abre o app. Para publicar, use uma chave só deste projeto ou passe as consultas por um servidor.

## Autor

Gabriel William · [Portfólio](https://gwcodes.com.br) · [LinkedIn](https://www.linkedin.com/in/gabriel-william7/)

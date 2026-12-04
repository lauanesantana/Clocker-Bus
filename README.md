# 🚌 Clocker Bus — rastreamento de ônibus universitário em tempo real

Aplicação web para estudantes acompanharem rotas, horários e a **localização do ônibus em tempo real**, com perfis diferentes para **passageiro** e **motorista**. O mapa é centralizado em Araraquara/SP.

> 📂 A versão mais recente está na pasta [`ClockerBusFinal21`](./ClockerBusFinal21).

---

## ✨ Funcionalidades

- **Rastreamento em tempo real:** o motorista inicia a viagem e o navegador transmite o GPS dele (Geolocation API) via **WebSocket**; os passageiros veem o ônibus se mover no mapa.
- **Mapa interativo** com **Leaflet + OpenStreetMap**.
- **Rotas e itinerários** com horários de saída e chegada, paradas e margem de atraso, além de filtro por faculdade.
- **Gerenciamento de rotas (motorista):** editar rota e alterar status (*Ativa*, *Em operação*, *Pausada*); pausar a viagem interrompe a transmissão do GPS.
- **Cadastro e login** com validação de formulários e controle de acesso às páginas por perfil.
- **Histórico** das rotas consultadas.
- **Acessibilidade:** modo claro/escuro e ajuste do tamanho da fonte.
- **Feedback ao usuário** por modais.

## 🛠️ Tecnologias

| Camada | Tecnologias |
|---|---|
| Front-end | HTML5, CSS3, JavaScript (ES Modules) |
| Mapa | Leaflet, OpenStreetMap |
| Tempo real | Node.js, Express, Socket.IO (servidor publicado no Render) |
| Persistência local | `localStorage`, isolado em um módulo `storageService` |
| Testes | Jest + jsdom (testes unitários de caixa branca) |

## 🏗️ Arquitetura do tempo real

```
Motorista (navegador)                Servidor (Node + Socket.IO)            Passageiro (navegador)
watchPosition() ── emit('enviar_gps') ──▶  broadcast('receber_gps') ──▶  atualiza marcador no mapa
```

## 🧪 Testes

```bash
cd ClockerBusFinal21
npm install
npm test
```

São 56 testes unitários, em 7 suítes, cobrindo cadastro, conta, histórico, itinerários e principais rotas.

## ▶️ Como executar

1. Abra `ClockerBusFinal21/index.html` no navegador (de preferência com a extensão Live Server).
2. Para rodar o servidor de GPS localmente:
   ```bash
   cd ClockerBusFinal21/js/servidor
   npm install
   node server.js   # porta 3000
   ```

## 📚 Contexto

Projeto acadêmico do curso de **Análise e Desenvolvimento de Sistemas, no IFSP Campus Araraquara**.

## 👥 Equipe

- **Lauane Alves Santana** · [GitHub](https://github.com/lauanesantana)
- **Maria Luiza Martins Nunes**
- **Murilio Otávio Marquesini**
- **Sarah Marques Pendenza**

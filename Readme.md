# Sorteador de Números ⚽

Aplicação web para sortear números sem repetição, usada para formar os times do futebol semanal dos homens da **Igreja Batista Alfa e Ômega**. Já em produção como MVP, instalável direto no celular.

## Sobre o projeto

Toda sexta-feira acontece o futebol dos homens da igreja, e os times são definidos por sorteio de números:

- **1 a 8** → Time A
- **9 a 16** → Time B
- **Acima de 16** → Reserva

Este projeto substitui o sorteio manual por uma ferramenta digital: basta informar quantas pessoas compareceram e cada uma sorteia seu número na hora, sem risco de repetição.

## Funcionalidades

- Definição da quantidade de participantes do dia
- Sorteio individual de números, um por vez, sem repetição
- Exibição do número sorteado em destaque, com animação a cada sorteio
- Histórico dos números já sorteados na tela
- Aviso automático quando todos os números já saíram
- Botão de reset para iniciar um novo sorteio
- **PWA**: pode ser instalado na tela inicial do celular como um app
- Interface mobile-first, pensada para uso direto no celular durante o jogo
- Identidade visual baseada no brasão da igreja (preto, dourado e vermelho)

## Tecnologias utilizadas

- HTML5
- CSS3 (Flexbox, mobile-first, animações com `@keyframes`)
- JavaScript (Vanilla JS)
- PWA (Web App Manifest + Service Worker)
- Deploy: Vercel

## Como usar

### Online

Acesse o link publicado na Vercel e, no navegador do celular, use a opção "Adicionar à tela inicial" para instalar como app.

### Localmente

1. Clone ou baixe este repositório
2. Abra o arquivo `index.html` no navegador (ou use uma extensão como Live Server)

> Observação: os recursos de PWA (instalação e service worker) só funcionam em conexão HTTPS, ou seja, apenas na versão publicada (Vercel), não ao abrir o arquivo localmente.

### Como sortear

1. Informe a quantidade de pessoas presentes e clique em **Confirmar**
2. Cada pessoa clica em **Sortear Número** na sua vez
3. Acompanhe o histórico de números já sorteados
4. Ao final, clique em **Resetar** para iniciar um novo sorteio

## Estrutura do projeto

```
├── index.html
├── styles.css
├── script.js
├── manifest.json
├── sw.js
├── favicon.svg
└── README.md
```

## Deploy

Publicado via Vercel CLI:

```
vercel --prod
```

## Autor

Desenvolvido por **Douglas Marques de Oliveira**.

---

_Mais que um lugar para frequentar, uma família para pertencer._

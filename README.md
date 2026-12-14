# Spatial Computing — Apple-Inspired Concept Landing Page

![React](https://img.shields.io/badge/React-18+-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5+-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger-88CE02?style=for-the-badge&logo=greensock&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-Pure_Architecture-1572B6?style=for-the-badge&logo=css3&logoColor=white)

Landing page conceitual de alta fidelidade inspirada na linguagem visual, tipografia e engenharia de interação da Apple para computação espacial.

---

## Sobre o Projeto e Propósito

Este projeto foi desenvolvido com foco total em **estudo prático e aquisição de conhecimento** em desenvolvimento front-end moderno. Embora minha especialidade principal seja **Java e Engenharia Backend**, construí esta aplicação do zero para dominar na prática:

- Arquitetura e componentização em **React (.jsx)**;
- Coreografia de animações avançadas atreladas ao scroll com **GSAP (`ScrollTrigger` e `useGSAP`)**;
- Estilização de alto nível com **CSS puro**, sem dependência de bibliotecas externas de UI;
- Atenção a micro-interações, responsividade fluida e hierarquia visual.

---

## O Projeto por Completo

A aplicação foi estruturada como uma experiência contínua de rolagem composta por **9 seções integradas**, alternando superfícies escuras (`#000000` / `#0A0A0C`), blocos editoriais claros (`#FFFFFF` / `#F5F5F7`) e gradientes espaciais em azul (`#0071E3`):

1. **Navegação Fixa (`NavBar`):** Barra superior translúcida com efeito *glassmorphism* (`backdrop-filter: blur`), navegação suave por âncoras entre todas as seções e botão de chamada para ação.
2. **Abertura de Impacto (`Hero`):** Apresentação inicial com tipografia de alto contraste, efeitos visuais e composição focada no produto.
3. **Engenharia em Camadas (`Display` — *Engineered, layer by layer*):** Seção interativa travada na tela durante a rolagem (`ScrollTrigger` com `pin` e `scrub`) que desmonta o dispositivo em 5 etapas técnicas: *Front Glass*, *Micro-OLED Display*, *Sensor Array*, *Dual-Chip Architecture* e *Light Seal & Knit Band*.
4. **EyeSight & Métricas Ópticas (`Gallery` — *Present in every moment*):** Bloco editorial claro apresentando o recurso *EyeSight*, seguido por um banner azul com contador numérico animado via GSAP até **23.000.000 de pixels**, além de indicadores de latência (`12 ms`), taxa de atualização (`100 Hz`) e gama de cores (`92% DCI-P3`).
5. **Ergonomia & Ângulos (`Sensors` — *Every angle, considered*):** Carrossel horizontal com *scroll-snap* magnético, botões de navegação customizados e indicadores dinâmicos destacando conforto, acústica e sensores.
6. **Design & Acústica (`Spaces` — *Built to understand you*):** Cards editoriais numerados (`01` a `04`) em layout dividido, detalhando câmeras, silício, áudio espacial e ajuste ergonômico com integração natural de imagens via `mix-blend-mode`.
7. **Ambiente Espacial Interativo (`Canvas` — *Your room is the canvas*):** Seletor interativo de modos (**Work**, **Watch**, **Create**, **Relax**) sincronizado ao carrossel horizontal, simulando janelas flutuantes translúcidas no estilo **visionOS** construídas integralmente em CSS puro.
8. **Especificações Técnicas (`Specs` — *Technical specifications*):** Tabela minimalista com animações escalonadas (`stagger`) detalhando display, arquitetura dual-chip, conjunto de sensores, áudio, bateria, peso e armazenamento.
9. **Chamada Final e Rodapé (`Footer` / `#cta`):** Seção de encerramento com iluminação radial sutil, opções de compra/demonstração e rodapé institucional.

---

## Tecnologias e Dependências

- **React** (`react`, `react-dom`) — Componentização e gerenciamento de estado da interface.
- **Vite** (`vite`, `@vitejs/plugin-react`) — Empacotamento e servidor de desenvolvimento rápido.
- **GSAP** (`gsap` e `@gsap/react`) — Animações de entrada, contadores dinâmicos e controle de scroll (`ScrollTrigger`).
- **CSS3 Puro** — Layouts com Grid e Flexbox, tipografia fluida com `clamp()`, *glassmorphism* e transições suaves.

---

## Como Instalar e Rodar Localmente

### 1. Pré-requisitos
Certifique-se de ter o **Node.js** (versão 18 ou superior) instalado em sua máquina.

### 2. Clonar o repositório
```bash
git clone [https://github.com/luiz23-lgtm/vision-conceito.git](https://github.com/luiz23-lgtm/vision-conceito.git)
cd vision-conceito
```

### 3. Instalar as dependências
```bash
npm install
```

*(Caso esteja configurando as bibliotecas de animação manualmente, instale:)*
```bash
npm install gsap @gsap/react
```

### 4. Iniciar o servidor de desenvolvimento
```bash
npm run dev
```
Abra **`http://localhost:5173`** no navegador para visualizar o projeto.

### 5. Gerar build de produção
```bash
npm run build
```

---

## Direitos, Uso e Alterações

Todos os direitos sobre o código-fonte e a arquitetura deste projeto são reservados a **Luiz Otávio Souza de Oliveira**.

O repositório é público para fins de estudo, portfólio e troca de conhecimento com a comunidade dev. **Fique à vontade para clonar, fazer fork, testar novas animações, modificar textos/imagens e adaptar o projeto** para seus próprios estudos — caso queira sugerir melhorias ou compartilhar sua versão, abra uma *Issue* ou envie um *Pull Request*!

---

## Autor

**Luiz Otávio Souza de Oliveira**  
Desenvolvedor de Software — Foco em Backend (**Java / Spring Boot**) e Interfaces Interativas (**React / CSS / GSAP**).  
GitHub: [@luiz23-lgtm](https://github.com/luiz23-lgtm)
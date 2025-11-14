# SENAI Design Web

Este projeto é um exemplo de **Landing Page dinâmica**, criado para fins educacionais no curso de Design Web do SENAI. Ele demonstra o uso de **HTML, CSS e JavaScript** com componentes reutilizáveis, como **cards, acordeão e carrossel**, carregados dinamicamente via JavaScript.

---

## Estrutura do Projeto

senaiDesignWeb/
│
├── index.html <-- Arquivo principal, carrega todos os componentes
├── style.css <-- Estilos globais da página
├── header/ <-- Componente Header
│ ├── header.html <-- Estrutura HTML do header
│ └── header.css <-- Estilo específico do header
├── footer/ <-- Componente Footer
│ ├── footer.html <-- Estrutura HTML do footer
│ └── footer.css <-- Estilo específico do footer
├── cards/ <-- Componente Cards
│ ├── cards.html <-- Estrutura HTML dos cards
│ ├── cards.css <-- Estilo dos cards
│ └── cards.js <-- JS dos cards (ex.: redirecionamento)
├── acordeao/ <-- Componente Acordeão
│ ├── acordeao.html <-- Estrutura HTML do acordeão
│ ├── acordeao.css <-- Estilo do acordeão
│ └── acordeao.js <-- JS do acordeão (abrir/fechar seções)
└── carrossel/ <-- Componente Carrossel
├── carrossel.html <-- Estrutura HTML do carrossel
├── carrossel.css <-- Estilo do carrossel
└── carrossel.js <-- JS do carrossel (navegação entre slides)

---

## Funcionalidades

- **Header** e **Footer** dinâmicos e reutilizáveis.
- **Cards** interativos com links externos ou internos.
- **Acordeão** para exibir informações detalhadas de forma compacta.
- **Carrossel** para navegar entre itens visualmente.
- Todos os componentes são carregados dinamicamente usando JavaScript (`fetch`).

---

## Como Usar

1. Clone este repositório:

```
git clone <https://github.com/AndersonDutra7/senaiDesignWeb.git>
```

Abra o arquivo index.html em qualquer navegador moderno.

Todos os componentes serão carregados automaticamente via JavaScript.

## Tecnologias Utilizadas

HTML5

CSS3 (com variáveis CSS para cores, sombras e bordas)

JavaScript (Vanilla JS)

Arquitetura modular para componentes

Observações
Os componentes podem ser facilmente reutilizados ou adicionados novos seguindo a mesma lógica.

Para que o carregamento via fetch funcione corretamente, recomenda-se abrir o projeto via servidor local (ex.: VSCode Live Server), pois fetch não funciona corretamente ao abrir arquivos diretamente no navegador (file://).

## Criado por [Anderson Dutra] - SENAI Design Web

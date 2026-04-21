# CLAUDE.md — Portal da Credencial Inclusiva

Este arquivo contém diretrizes para manutenção e evolução do projeto pelo assistente de IA.

## 🌐 Visão Geral do Projeto

**Portal da Credencial Inclusiva** é um projeto de extensão universitária do CST em Segurança no Trânsito da Universidade Cruzeiro do Sul. O objetivo é propor uma solução digital para credenciais de estacionamento inclusivas em Caxias do Sul — RS.

## 🔨 Comandos Comuns

| Comando | Descrição |
|---------|-----------|
| `python -m http.server 8080` | Servidor local para desenvolvimento |
| `npx serve .` | Alternativa moderna com live reload |
| Deploy automático via Netlify | Push na branch principal dispara deploy |

## 🎨 Design System — Mintlify

### Cores Principais

| Token | Valor | Uso |
|-------|-------|-----|
| `--text` | `#0d0d0d` | Títulos, texto principal (near-black) |
| `--text-muted` | `#333333` | Texto secundário |
| `--text-faint` | `#666666` | Texto terciário, placeholders |
| `--bg` | `#ffffff` | Fundo principal |
| `--surface` | `#fafafa` | Superfícies elevadas |
| `--brand` | `#18E299` | Verde — CTAs, hover, foco |
| `--brand-light` | `#d4fae8` | Backgrounds suaves, badges |
| `--brand-deep` | `#0fa76e` | Texto sobre brand-light |
| `--border` | `rgba(0,0,0,0.05)` | Bordas sutis (5% opacity) |
| `--border-medium` | `rgba(0,0,0,0.08)` | Bordas interativas |
| `--warn-amber` | `#c37d0d` | Alertas, divulgação |
| `--warn-bg` | `#fffbeb` | Fundo de avisos |

### Tipografia

| Papel | Fonte | Peso | Tracking |
|-------|-------|------|----------|
| Títulos (h1, h2) | Inter | 600 | -0.8px a -1.28px |
| Corpo | Inter | 400 | normal |
| UI/Navegação | Inter | 500 | normal |
| Labels técnicos | Geist Mono | 500-600 | +0.5px a +0.8px |
| Badges | Geist Mono | 600 | +0.6px |

### Bordas e Sombras

| Elemento | Especificação |
|----------|---------------|
| Cards | `border: 1px solid rgba(0,0,0,0.05)` |
| Botões | `border-radius: 9999px` (full pill) |
| Cards padrão | `border-radius: 16px` |
| Cards destaque | `border-radius: 24px` |
| Sombra | `rgba(0,0,0,0.03) 0px 2px 4px` |

### Gradientes

| Local | Gradiente |
|-------|-----------|
| Hero | `radial-gradient(circle at 50% -20%, #d4fae8 0%, #ffffff 60%)` |
| Pesquisa | `radial-gradient(circle at center, #113d2b 0%, #0d2b1e 100%)` |
| Stories/Carrossel | `radial-gradient(circle at 30% -10%, #d4fae8 0%, #ffffff 70%)` |

## 🧱 Padrões de Código

### HTML

- Uso estrito de tags semânticas (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- Atributos ARIA obrigatórios para elementos interativos
- Skip navigation link em todas as páginas
- Meta tags CSP e Open Graph configuradas

### CSS

- Tokens CSS no `:root` (sem pré-processadores)
- Classes no padrão BEM modificado: `bloco__elemento--modificador`
- Mobile-first com breakpoints em 640px e 768px
- `prefers-reduced-motion` respeitado em todas as animações

### JavaScript

- Vanilla JS, sem frameworks
- `IntersectionObserver` para animações fade-in
- Trap focus em modais para acessibilidade
- Event listeners com `{ passive: true }` quando aplicável

## 📁 Estrutura de Arquivos

📁 raiz-do-projeto/
│
├── 📄 index.html              # ✅ Com Data URIs (sem 404)
├── 📄 storie.html             # ✅ Stories Instagram (9:16)
├── 📄 carrossel.html          # ✅ Carrossel Instagram (8 cards)
├── 📄 DESIGN.md               # ✅ Documentação do design system
├── 📄 CLAUDE.md               # ✅ Orientações para IA
├── 📄 README.md               # ✅ Documentação do projeto
│
├── 📁 css/
│   └── 📄 style.css           # ✅ Mintlify Design System
│
├── 📁 js/
│   └── 📄 main.js             # ✅ Modal, scroll, fade-in
│
├── 📁 img/
│   ├── 🖼️ ods-3.png           # ✅ Ícone ODS 3
│   ├── 🖼️ ods-4.png           # ✅ Ícone ODS 4
│   ├── 🖼️ ods-13.png          # ✅ Ícone ODS 13
│   ├── 🖼️ bronze.png          # ✅ Selo FADERS Bronze
│   ├── 🖼️ prata.png           # ✅ Selo FADERS Prata
│   └── 🖼️ ouro.png            # ✅ Selo FADERS Ouro
│
├── 📄 favicon.svg             # ✅ Favicon vetorial
├── 📄 manifest.json           # ✅ PWA com Data URIs
├── 📄 robots.txt              # ✅ Indexação liberada
└── 📄 netlify.toml            # ✅ Deploy e redirects

## 🔗 Redirecionamentos (Netlify)

| Link Curto | Destino |
|------------|---------|
| `/pesquisa` | Formulário Google Forms |
| `/pl` | PDF do Projeto de Lei |
| `/exposicao` | PDF da Exposição de Motivos |
| `/embasamento` | PDF do Embasamento Legal |
| `/responsabilidades` | PDF do Mapa de Responsabilidades |
| `/indicacao` | PDF da Indicação Legislativa |
| `/storie` | `storie.html` |
| `/carrossel` | `carrossel.html` |

## ✅ Checklist de Produção

- [ ] `robots.txt` permite indexação (`Allow: /`)
- [ ] Imagens possuem `alt` descritivo ou fallback `onerror`
- [ ] Modal funciona em dispositivos touch
- [ ] Skip link funcional com navegação por teclado
- [ ] `prefers-reduced-motion` desativa animações
- [ ] CSP não bloqueia recursos essenciais
- [ ] Links do Google Forms atualizados
- [ ] `manifest.json` com `theme_color: #18E299`

## 🎓 Contexto Acadêmico

- **Acadêmico:** Iohan Gonçalves
- **Orientador:** Prof. Manuel Everaldo da Silva
- **Curso:** CST em Segurança no Trânsito
- **Instituição:** Universidade Cruzeiro do Sul
- **Âmbito:** Proposta legislativa para Caxias do Sul — RS
- **Status:** Projeto de extensão — sem vínculo oficial com Prefeitura ou Câmara

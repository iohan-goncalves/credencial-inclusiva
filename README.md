# Portal da Credencial Inclusiva — Caxias do Sul

![Portal da Credencial Inclusiva](img/og-image.png)

## 🎯 Sobre o Projeto

O **Portal da Credencial Inclusiva** é um projeto de extensão universitária do Curso Superior de Tecnologia em Segurança no Trânsito da **Universidade Cruzeiro do Sul** — Polo Caxias do Sul, RS.

A proposta visa transformar o processo de emissão de credenciais de estacionamento para Pessoas com Deficiência (PcD), pessoas com Transtorno do Espectro Autista (TEA), Síndrome de Down, idosos, gestantes e pessoas com obesidade, eliminando barreiras burocráticas através de uma solução **100% digital, gratuita e inclusiva**.

## 🌍 Conexão com a Agenda 2030

O projeto está alinhado a três Objetivos de Desenvolvimento Sustentável (ODS) da ONU:

| ODS | Tema | Como o projeto contribui |
|-----|------|--------------------------|
| **ODS 3** | Saúde e Bem-Estar | Redução do estresse sensorial e garantia de tempo para terapias |
| **ODS 4** | Educação de Qualidade | Acesso facilitado a escolas e centros de reabilitação |
| **ODS 13** | Ação Contra a Mudança do Clima | Digitalização reduz deslocamentos e pegada de carbono |

## 🚀 Funcionalidades Propostas

- ✅ Credencial **100% digital** com QR Code para fiscalização
- ✅ **Gratuidade total** (emissão, renovação e segunda via)
- ✅ **Isenção de 4 horas** na Zona Azul (atualmente 2h)
- ✅ Aceitação da **CIPTEA** e laudo de psicólogo como documentação
- ✅ **Portal online** para solicitação sem deslocamento físico
- ✅ Manutenção regulamentada das vagas preferenciais

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Uso |
|------------|-----|
| **HTML5** | Estrutura semântica e acessível |
| **CSS3** | Design responsivo com tokens CSS e metodologia BEM |
| **JavaScript (Vanilla)** | Interatividade, animações e acessibilidade |
| **Lucide Icons** | Ícones vetoriais leves e customizáveis |
| **Google Fonts** | Tipografia Inter e Geist Mono |
| **HTML2Canvas** | Exportação de imagens para divulgação |
| **Netlify** | Hospedagem estática com CI/CD |

## 🎨 Design System — Mintlify

O portal segue o design system inspirado no **Mintlify**, caracterizado por:

- Fundo branco com gradiente verde atmosférico
- Tipografia Inter para leitura e Geist Mono para elementos técnicos
- Botões full-pill (`border-radius: 9999px`)
- Bordas ultra-sutis (`rgba(0,0,0,0.05)`)
- Cor de destaque: `#18E299` (verde brand)

📖 Consulte [`DESIGN.md`](DESIGN.md) para a documentação completa do design system.

## 📁 Estrutura do Projeto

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

## 📱 Material de Divulgação

O projeto inclui geradores de imagem para redes sociais:

| Arquivo | Formato | Uso |
|---------|---------|-----|
| `storie.html` | 1080×1920px | Stories do Instagram |
| `carrossel.html` | 1080×1080px | Feed (8 cards para carrossel) |

Ambos utilizam HTML2Canvas para exportação em PNG de alta qualidade.

## 🔗 Links Importantes

| Link | Descrição |
|------|-----------|
| [Formulário de Pesquisa](https://docs.google.com/forms/d/e/1FAIpQLScZOnKgNUUkiphH1QvYf7l9EiFqVVxiXgaYr2sBeWFC4e7oCA/viewform) | Participação na coleta de dados |
| [Selo FADERS](https://faders.rs.gov.br/selo-de-acessibilidade-68dbe89fadfef) | Programa estadual de acessibilidade |

## ⚖️ Aviso Acadêmico

> **Importante:** Esta página apresenta uma **proposta de extensão universitária** desenvolvida como Projeto de Extensão da Universidade Cruzeiro do Sul. A proposta é apresentada à Câmara Municipal de Caxias do Sul como sugestão formal, porém **não garante protocolo, acolhimento ou aprovação**.
>
> Este projeto **não tem vínculo oficial** com a Prefeitura Municipal de Caxias do Sul ou com a Câmara Municipal.

## 👨‍🎓 Autoria e Orientação

| Papel | Nome |
|-------|------|
| **Acadêmico Responsável** | Iohan Gonçalves |
| **Orientador** | Prof. Manuel Everaldo da Silva |
| **Curso** | CST em Segurança no Trânsito |
| **Instituição** | Universidade Cruzeiro do Sul — Polo Caxias do Sul |

## 📧 Contato

- **E-mail acadêmico:** [iohan.dalbao@cs.cruzeirodosul.edu.br](mailto:iohan.dalbao@cs.cruzeirodosul.edu.br)
- **WhatsApp:** [(54) 9 9941-5971](https://wa.me/5554999415971)

## 📄 Licença

Este projeto é um trabalho acadêmico. Todos os direitos reservados aos autores no âmbito da extensão universitária.

---

**#RESPECTRO • #AbrilAzul2026 • Caxias do Sul — RS**

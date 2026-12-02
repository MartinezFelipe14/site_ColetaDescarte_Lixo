# ♻️ Coleta e Descarte de Lixo — Bragança Paulista

> **Proposta de site informativo sobre coleta, reciclagem e descarte adequado de resíduos sólidos para os moradores de Bragança Paulista – SP.**

Projeto desenvolvido na disciplina de **Extensão como Metodologia de Ensino 1**, do curso superior de **Tecnologia em Análise e Desenvolvimento de Sistemas (TADS)** do **Instituto Federal de Educação, Ciência e Tecnologia de São Paulo (IFSP) – Campus Bragança Paulista**.

---

## 📋 Sobre o Projeto

A falta de informação centralizada e acessível sobre dias de coleta, separação de materiais e pontos de descarte específicos (como pilhas, baterias, eletrônicos e entulho) dificulta a participação da população na gestão de resíduos sólidos.

Este projeto tem como objetivo reunir essas orientações em um painel digital simples, responsivo e de fácil consulta, apoiando a educação ambiental e contribuindo para uma cidade mais limpa.

### Objetivos de Desenvolvimento Sustentável (ODS)
* **ODS 11:** Cidades e Comunidades Sustentáveis 
* **ODS 12:** Consumo e Produção Responsáveis 

---

## 🛠️ Tecnologias Utilizadas

* **HTML5:** Estruturação semântica do conteúdo.
* **CSS3:** Estilização modularizada com CSS Grid, Flexbox, paleta temática sustentável e design responsivo.
* **JavaScript:** Interatividade do menu mobile, observador de seções e controle de rolagem.
* **Bibliotecas Externas (CDN):**
  * [Font Awesome 6.4.0](https://fontawesome.com/) (ícones)
  * [Google Fonts — Roboto](https://fonts.google.com/specimen/Roboto) (tipografia)

---

## 📁 Estrutura de Arquivos

```text
├── index.html               # Estrutura principal da página
├── pages/
|   └── consulta-bairro.html # Estrutura da página da consulta  
├── data/
|   └── dados-bairros.json   # Dados dos Bairros
├── css/
│   └── style.css            # Folha de estilos e regras de responsividade
|   └── consulta-bairro.css  # Estilização da página de consulta
├── js/
│   └── script.js            # Lógica de navegação, acessibilidade e rolagem
|   └── consulta-bairro.js   # Aplicação Interativa de consulta
├── images/
│   └── favicon.png          # Ícone da aba do navegador
└── README.md                # Documentação do projeto
```

---

## 🚀 Como Executar o Projeto

Por ser uma aplicação front-end estática, não há necessidade de instalação de dependências ou servidor backend:

1. Clone ou baixe este repositório:
   ```bash
   git clone <url-do-repositorio>
   ```
2. Acesse a pasta do projeto e abra o arquivo `index.html` ou utilize uma extensão como o **Live Server** no VS Code.

---

## 👥 Equipe e Orientação

**Orientadores:** 

Prof. Paulo Polastri - EXTENSÃO COMO METODOLOGIA DE ENSINO 1

Prof. Ana Paula Giancoli - INTRODUÇÃO AO DESENVOLVIMENTO WEB

| Integrantes | Prontuário |
| :--- | :--- |
| Felipe Ricci Martinez | BP3082504 |
| Antônio J. C. de Oliveira | BP3082661 |
| Caio da Silva Gomes | BP3082571 |
| Jacky Zhou Ye | BP3083161 |
| Miguel Munarão | BP3083012 |

---

## 📌 Nota sobre Atualização de Dados

Conforme apontado no escopo do projeto, horários, rotas de coleta e regras de recebimento dos Ecopontos estão sujeitos a alterações pela administração municipal. Recomenda-se sempre a confirmação nos canais oficiais da **Prefeitura de Bragança Paulista**.
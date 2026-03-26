# Lista de Contatos - React + Redux + Styled Components

Uma aplicação moderna e responsiva para gerenciar uma lista de contatos, construída com React, Redux e Styled Components.

## 🎯 Características

- ✅ **Adicionar contatos** - Adicione novos contatos com nome, e-mail e telefone
- ✅ **Editar contatos** - Modifique as informações de contatos existentes
- ✅ **Remover contatos** - Delete contatos que não são mais necessários
- ✅ **Estado global** - Gerenciamento centralizado com Redux
- ✅ **Estilização moderna** - Interface bonita com Styled Components
- ✅ **Responsivo** - Funciona perfeitamente em dispositivos móveis e desktop

## 🚀 Como Iniciar

### Pré-requisitos
- Node.js 16+ instalado
- npm ou yarn

### Instalação

1. Clone o repositório
```bash
git clone <seu-repositorio-url>
cd projeto5
```

2. Instale as dependências
```bash
npm install
```

3. Inicie o servidor de desenvolvimento
```bash
npm run dev
```

4. Abra seu navegador e acesse `http://localhost:5173`

## 📦 Tecnologias Utilizadas

- **React 18** - Biblioteca JavaScript para construção de interfaces
- **Redux Toolkit** - Gerenciamento de estado previsível
- **React-Redux** - Bindings React para Redux
- **Styled Components** - Estilização com CSS-in-JS
- **TypeScript** - Tipagem estática para JavaScript
- **Vite** - Build tool rápido e moderno

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── FormularioContato.tsx    # Formulário para adicionar/editar contatos
│   └── ListaContatos.tsx        # Exibição da lista de contatos
├── store/
│   ├── contatosSlice.ts         # Redux slice com lógica dos contatos
│   ├── store.ts                 # Configuração do Redux store
│   └── hooks.ts                 # Hooks customizados para Redux
├── App.tsx                      # Componente principal
├── main.tsx                     # Ponto de entrada da aplicação
└── index.css                    # Estilos globais
```

## 🔧 Build

Para criar uma versão otimizada para produção:

```bash
npm run build
```

Para visualizar o build:

```bash
npm run preview
```

## 📝 Funcionalidades

### Adicionar Contato
1. Preencha o formulário com nome completo, e-mail e telefone
2. Clique em "Adicionar Contato"
3. O contato aparecerá na lista

### Editar Contato
1. Clique no botão "Editar" de um contato
2. O formulário será preenchido com os dados do contato
3. Modifique as informações desejadas
4. Clique em "Atualizar Contato"

### Remover Contato
1. Clique no botão "Remover" de um contato
2. O contato será imediatamente removido da lista

## 📄 Licença

Este projeto está disponível sob a licença MIT.

## ✨ Autor

Desenvolvido por Leonardo Danrley

# 🌍 Portal de Viagens - Next.js

Um portal turístico desenvolvido com Next.js que permite visualizar e explorar destinos turísticos incríveis do Brasil.

## ✨ Funcionalidades

- **Página Inicial**: Apresentação do portal com call-to-action para explorar destinos
- **Listagem de Destinos**: Grade de cards com 6 destinos turísticos brasileiros
- **Páginas Dinâmicas**: Detalhes completos de cada destino com rota dinâmica
- **Navegação Integrada**: Menu de navegação com next/link em todas as páginas
- **Design Responsivo**: Layout adaptável para dispositivos móveis e desktop
- **CSS Modules**: Estilização modular e escalável

## 🏗️ Estrutura do Projeto

```
app/
├── components/          # Componentes reutilizáveis
│   ├── Layout.tsx      # Wrapper com Header e Footer
│   ├── Header.tsx      # Menu de navegação
│   ├── Footer.tsx      # Rodapé
│   └── CardDestino.tsx # Card para exibição de destinos
├── data/
│   └── destinos.ts     # Array com dados dos destinos
├── destinos/           # Páginas de destinos
│   ├── page.tsx        # Listagem de destinos
│   └── [id]/
│       └── page.tsx    # Página dinâmica com detalhes
├── styles/             # CSS Modules
│   ├── Layout.module.css
│   ├── Header.module.css
│   ├── Footer.module.css
│   ├── CardDestino.module.css
│   ├── Home.module.css
│   ├── Destinos.module.css
│   └── DetalheDestino.module.css
├── globals.css         # Estilos globais
├── layout.tsx          # Layout raiz da aplicação
└── page.tsx            # Página inicial
```

## 📋 Destinos Disponíveis

1. **Rio de Janeiro** - A Cidade Maravilhosa
2. **Salvador** - Capital cultural do Brasil
3. **Foz do Iguaçu** - Maravilha natural do mundo
4. **Manaus** - Porta da Floresta Amazônica
5. **Bonito** - Destino ecoturístico
6. **Lençóis Maranhenses** - Paisagem exótica

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+ instalado
- npm ou yarn

### Instalação

1. Clone ou navegue para o diretório do projeto:
```bash
cd "c:\Users\gabri\OneDrive\Área de Trabalho\next"
```

2. Instale as dependências:
```bash
npm install
```

3. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

4. Abra seu navegador e acesse:
```
http://localhost:3000
```

## 📦 Scripts Disponíveis

- `npm run dev` - Inicia servidor de desenvolvimento
- `npm run build` - Cria build otimizado
- `npm start` - Inicia servidor em produção
- `npm run lint` - Executa linter ESLint

## 🎨 Tecnologias Utilizadas

- **Next.js 16.1.6** - Framework React
- **React 19.2.3** - Biblioteca UI
- **TypeScript** - Tipagem estática
- **CSS Modules** - Estilização modular
- **Next/Link** - Navegação otimizada

## 🎯 Requisitos Implementados

✅ Estrutura de pastas clara e organizada  
✅ Página inicial com apresentação  
✅ Página de listagem de destinos  
✅ Componente CardDestino para exibição  
✅ Componente Layout reutilizável  
✅ CSS Modules para estilização  
✅ Menu de navegação com next/link  
✅ Rotas dinâmicas (/destinos/[id])  
✅ Array local com dados de destinos  
✅ Design responsivo e moderno  

## 📱 Responsividade

O projeto é totalmente responsivo e funciona perfeitamente em:
- Desktop (1200px+)
- Tablet (768px - 1024px)
- Mobile (< 768px)

## 🔗 Navegação

- **Início**: `/` - Página inicial com apresentação
- **Destinos**: `/destinos` - Listagem de todos os destinos
- **Detalhes**: `/destinos/[id]` - Página individual de cada destino

## 👨‍💻 Autor

Desenvolvido como projeto educacional para demonstrar conceitos de Next.js, rotas dinâmicas, CSS Modules e componentes reutilizáveis.

---

**Desenvolvido com ❤️ usando Next.js**

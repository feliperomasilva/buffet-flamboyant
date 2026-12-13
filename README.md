# Buffet Flamboyant - Site Oficial

Site profissional para a empresa Buffet Flamboyant (25 anos), especializada em eventos: formaturas, casamentos, festas de aniversário e locação de materiais.

## 🚀 Tecnologias

- **Next.js 15** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS v4**
- **GSAP** + **ScrollTrigger** (animações complexas)
- **Motion (Framer Motion)** (micro-interações)
- **Sonner** (toasts/notificações)
- **Phosphor Icons** (ícones)

## ✨ Funcionalidades

### Hero Section
- Logo da palmeira dourada com animação de desenho progressivo (SVG path animation)
- Texto "BUFFET" com animação de handwriting (escrita à mão)
- Raiz única animada passando abaixo do nome como sublinhado orgânico
- Efeito de glitter/partículas douradas flutuantes
- Tagline: "Buffet Flamboyant, 25 anos. Inovar é a nossa tradição!"
- Badge "25 ANOS" com animação de entrada

### Carrossel de Eventos
- 11 imagens dos eventos reais (formaturas, casamentos, aniversários)
- Scroll horizontal com GSAP ScrollTrigger
- Navegação por dots e setas (desktop)
- Swipe nativo no mobile
- Badges de categoria em cada imagem

### Três Pilares
- "Ambientes Elegantes"
- "Estrutura Completa"
- "Momentos Inesquecíveis"
- Animações de scroll reveal com stagger

### Formulário de Agendamento de Eventos
- Campos: Nome, Telefone, Email, Tipo de Evento, Data, Convidados, Observações
- Validação client-side completa
- Integração WhatsApp: gera link `wa.me` com mensagem formatada
- Preview da mensagem em tempo real

### Locação de Materiais
- Texto: "De pequeno ao grande evento, temos tudo para realizar o seu sonho!"
- 6 categorias com ícones SVG animados:
  1. Formaturas (chapéu de formatura)
  2. Casamentos (coração)
  3. Aniversários (bolo)
  4. Som/Telão (alto-falante)
  5. Iluminação (lâmpada)
  6. Barman (coqueteleira)
- Cada card com:
  - Ícone com animação draw-on (stroke-dashoffset)
  - Círculo dourado animado ao redor
  - Hover magnético
  - Pulso no círculo quando selecionado/hover
- Formulário similar ao de eventos

### Footer
- Logo da empresa
- Badge "25 ANOS" premium
- Informações de contato
- Links rápidos
- Redes sociais
- Tagline final: "CELEBRE COM ESTILO. CELEBRE COM FLAMBOYANT!" com gradiente animado

## 🎨 Design System

### Cores (Tema Dourado/Luxuoso)
```css
--gold-50: #fefce8  até  --gold-950: #422006
--dark-900: #0a0a0a  até  --dark-100: #7a7a7a
--cream-50: #fafafa  até  --cream-300: #d4d4d4
```

### Tipografia
- **Display**: Geist Display / Satoshi / Cabinet Grotesk
- **Body**: Geist / Outfit / Inter Tight
- **Mono**: Geist Mono / JetBrains Mono

### Dials (conforme design-taste-frontend)
- **DESIGN_VARIANCE: 8** (asymmetric, premium)
- **MOTION_INTENSITY: 7** (cinematic, physics-based)
- **VISUAL_DENSITY: 3** (airy, luxury spacing)

## ♿ Acessibilidade

- `prefers-reduced-motion` honored (todas as animações desabilitam/degradam graciosamente)
- `prefers-color-scheme` support (dark mode default)
- WCAG AA contrast ratios
- Semantic HTML, ARIA labels
- Focus visible states
- Keyboard navigation

## 📱 Responsividade (Mobile-First)

- Breakpoints: sm(640), md(768), lg(1024), xl(1280), 2xl(1536)
- Hero: Stack vertical no mobile, side-by-side no desktop
- Carousel: Touch swipe, dots navigation
- Forms: Full width inputs, stacked labels
- Rental categories: 2 cols tablet, 1 col mobile

## 🚀 Como Rodar

```bash
# 1. Entre no diretório
cd flamboyant

# 2. Instale as dependências
npm install

# 3. Rode em desenvolvimento
npm run dev

# 4. Abra no navegador
# http://localhost:3000
```

## 📦 Build para Produção

```bash
npm run build
npm start
```

## 📁 Estrutura do Projeto

```
flamboyant/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Layout raiz com fonts e metadata
│   │   ├── page.tsx            # Página principal
│   │   └── globals.css         # Estilos globais + design tokens
│   ├── components/
│   │   ├── Hero.tsx            # Seção hero com animações
│   │   ├── Carousel.tsx        # Carrossel de eventos
│   │   ├── ThreePillars.tsx    # Três diferenciais
│   │   ├── EventBookingForm.tsx # Formulário de eventos
│   │   ├── RentalCategories.tsx # Cards de locação animados
│   │   ├── RentalForm.tsx      # Formulário de locação
│   │   ├── Footer.tsx          # Rodapé
│   │   ├── PalmTreeLogo.tsx    # Logo palmeira animada
│   │   ├── HandwritingText.tsx # Texto "BUFFET" handwriting
│   │   ├── RootUnderline.tsx   # Raiz animada
│   │   ├── GlitterEffect.tsx   # Partículas douradas
│   │   └── ui/
│   │       ├── Button.tsx      # Botão base
│   │       ├── Input.tsx       # Input, Textarea, Select
│   │       └── Icons.tsx       # Phosphor Icons exports
│   ├── lib/
│   │   ├── utils.ts            # Utilitários gerais
│   │   └── whatsapp.ts         # Integração WhatsApp
│   └── hooks/
│       └── useReducedMotion.ts # Hook para prefers-reduced-motion
├── public/
│   ├── images/                 # Imagens otimizadas
│   └── *.jpg                   # Imagens dos eventos
├── package.json
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
└── README.md
```

## 🔧 Configurações Importantes

### WhatsApp
O número configurado é: **5514982019092** (formato: 55 + DDD + número)

Para alterar, edite `src/lib/whatsapp.ts`:
```typescript
const WHATSAPP_PHONE = 'SEU_NUMERO_AQUI';
```

### Imagens
As imagens dos eventos estão em `public/` e `public/images/`. O carrossel usa os arquivos `status_*.jpg`.

## 📄 Licença

Projeto privado - Buffet Flamboyant © 2025
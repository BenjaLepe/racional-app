# Racional App

Aplicación web para visualización de portafolios de inversión desarrollada con **React 19**, **Vite**, **Tailwind CSS**, **shadcn/ui** y **Firestore**.

## 📦 Prerrequisitos

- **Node.js 20.19+** (requerido)
- npm

Para verificar tu versión de Node:

```bash
node -v
# Debe mostrar v20.19.0 o superior
```

Si necesitas instalar o actualizar Node.js, puedes usar [nvm](https://github.com/nvm-sh/nvm):

```bash
nvm install 20.19
nvm use 20.19
```

---

## 🚀 Ejecutar la Aplicación

### Instalación

```bash
# Instalar dependencias
npm install
```

### Correr la aplicación en modo desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`.

---

## 🏗️ Estructura del Proyecto

```
racional-app/
├── src/
│   ├── components/          # Componentes React
│   │   ├── ui/              # Componentes UI reutilizables (shadcn/ui)
│   │   ├── EmptyInvestment.tsx
│   │   ├── InvestmentData.tsx
│   │   ├── InvestmentEvolutionChart.tsx
│   │   ├── ModeToggle.tsx   # Toggle dark/light mode
│   │   └── ThemeProvider.tsx
│   ├── hooks/               # Custom hooks
│   │   └── useInvestmentEvolutions.tsx
│   ├── lib/                 # Utilidades y helpers
│   ├── types/               # Tipos TypeScript
│   ├── App.tsx              # Componente principal
│   ├── main.tsx             # Entry point
│   ├── index.css            # Estilos globales
│   └── firebaseConfig.ts    # Configuración de Firebase
├── public/                  # Archivos estáticos
├── package.json
├── vite.config.ts
└── tsconfig.json
```

---

## 🤖 Uso de Inteligencia Artificial

Durante el desarrollo de esta aplicación, se utilizó **Cursor IDE** como asistente de programación y **ChatGPT** como ayuda extra para entender mejor el problema y las soluciones posibles.

### Áreas donde se utilizó IA

- **Selección de tecnologías**: ChatGPT ayudó a seleccionar cual era la mejor opción para mostrar el gráfico de evolución de los portafolios de inversión. Llegando a la conclusión de que Recharts era la mejor opción para este caso, dado que funcionaba bien con React y Tailwind CSS.
- **Gráfico de evolución**: La implementación del gráfico con Recharts fue asistida por IA para configurar correctamente los ejes, tooltips y el área del gráfico. En especial, cuando necesitaba cambiar algo de Recharts, **ChatGPT** fue de gran ayuda para encontrar rápidamente la solución.
- **Helpers y utilidades**: Funciones de formateo de números y fechas fueron generadas con ayuda de IA.
- **Resolución de problemas**: Cursor ayudó a resolver varios problemas de TypeScript y de configuración de Vite.
- **Documentación**: Este README fue generado con asistencia de Cursor.

# Visualizador del Algoritmo de Dijkstra

Una aplicación web interactiva construida con Next.js que permite visualizar el algoritmo de Dijkstra para encontrar el camino más corto en un grafo ponderado.

## 🚀 Características

- **Interfaz interactiva**: Crea nodos y aristas arrastrando y conectando elementos
- **Visualización en tiempo real**: Observa cómo el algoritmo de Dijkstra encuentra el camino más corto
- **Grafos ponderados**: Asigna pesos a las aristas para simular distancias reales
- **Controles intuitivos**: Panel de control fácil de usar para configurar el algoritmo
- **Diseño moderno**: Interfaz limpia y responsiva construida con Tailwind CSS

## 🛠️ Tecnologías Utilizadas

- **Next.js 13.5.1** - Framework de React
- **React 18.2.0** - Biblioteca de interfaz de usuario
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Framework de CSS
- **Radix UI** - Componentes de interfaz accesibles
- **Zustand** - Gestión de estado
- **Lucide React** - Iconos

## 📋 Prerrequisitos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** (versión 16.0 o superior)
- **npm** o **yarn** (gestor de paquetes)

## 🚀 Instalación y Configuración

### Instalar dependencias

Usando npm:
```bash
npm install
```

O usando yarn:
```bash
yarn install
```

### Ejecutar la aplicación

#### Modo de desarrollo
```bash
npm run dev
# o
yarn dev
```

La aplicación estará disponible en [http://localhost:3000](http://localhost:3000)

#### Modo de producción

Primero, construye la aplicación:
```bash
npm run build
# o
yarn build
```

Luego, inicia el servidor de producción:
```bash
npm start
# o
yarn start
```

## 🎮 Cómo usar la aplicación

### Crear un grafo

1. **Agregar nodos**: Haz clic en el canvas para crear nuevos nodos
2. **Conectar nodos**: Arrastra desde un nodo a otro para crear una arista
3. **Asignar pesos**: Haz clic en una arista para establecer su peso (distancia)

### Ejecutar el algoritmo

1. **Seleccionar nodo de inicio**: Haz clic en "Seleccionar Inicio" y luego en un nodo
2. **Seleccionar nodo final**: Haz clic en "Seleccionar Fin" y luego en el nodo destino
3. **Ejecutar**: Presiona "Ejecutar Dijkstra" para ver la animación del algoritmo

### Controles disponibles

- **Limpiar grafo**: Elimina todos los nodos y aristas
- **Limpiar colores**: Resetea los colores de visualización
- **Velocidad**: Ajusta la velocidad de la animación
- **Pausar/Reanudar**: Controla la ejecución del algoritmo

## 🎨 Leyenda de colores

- 🔵 **Azul**: Nodo normal
- 🟢 **Verde**: Nodo de inicio
- 🔴 **Rojo**: Nodo final
- 🟡 **Amarillo**: Nodo actual (siendo procesado)
- 🟠 **Naranja**: Nodo visitado
- 🟣 **Morado**: Nodo en el camino más corto

## 📁 Estructura del proyecto

```
project/
├── app/                    # Páginas de Next.js
│   ├── globals.css        # Estilos globales
│   ├── layout.tsx         # Layout principal
│   └── page.tsx           # Página principal
├── components/            # Componentes React
│   ├── controls-panel.tsx # Panel de control
│   ├── edge.tsx          # Componente de arista
│   ├── graph-canvas.tsx  # Canvas del grafo
│   ├── node.tsx          # Componente de nodo
│   └── ui/               # Componentes de UI (Radix)
├── hooks/                # Hooks personalizados
├── lib/                  # Utilidades y lógica
│   ├── dijkstra.ts      # Implementación del algoritmo
│   ├── store.ts         # Estado global (Zustand)
│   └── utils.ts         # Funciones auxiliares
└── package.json         # Dependencias y scripts
```

## 🔧 Scripts disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm start` - Inicia el servidor de producción
- `npm run lint` - Ejecuta el linter de ESLint


¡Disfruta visualizando el algoritmo de Dijkstra! 🎯

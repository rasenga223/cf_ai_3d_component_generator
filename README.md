# AI 3D Component Generator

An AI-powered application that generates Three.js 3D components using natural language descriptions, built on Cloudflare Workers AI with Llama 3.3 and React Three Fiber.

## Features

- Uses Llama 3.3 via Cloudflare Workers AI to convert text descriptions into Three.js code
- Real-time 3D Visualization: Interactive 3D scene powered by React Three Fiber and Three.js
- Component History: Track and manage generated components with metadata
- Responsive Design: Works on desktop and mobile devices


## Architecture

1. **Cloudflare Worker** (`src/worker.js`)
   - Handles AI requests using Llama 3.3
   - Validates input using Zod schemas
   - Generates Three.js component code
   - Provides REST API endpoints

2. **React Frontend** (`pages/`)
   - React application with Vite
   - Three.js integration via React Three Fiber
   - Component generation form with validation
   - 3D scene visualization and interaction

3. **AI Integration**
   - Llama 3.3 70B Instruct model
   - Custom prompting system for 3D component generation
   - Code extraction and validation

## Tech Stack

- Backend: Cloudflare Workers AI, Llama 3.3
- Frontend: React, Vite
- 3D Graphics: Three.js, React Three Fiber, Drei
- Validation: Zod schemas
- Styling: CSS3
- Icons: Lucide React

## Installation

### Prerequisites

- Node.js 18+
- Cloudflare account with Workers AI access
- Wrangler CLI

### Setup

1. Clone the repository
   ```bash
   git clone <repository-url>
   cd cf_ai_3d_component_generator
   ```

2. Install dependencies
   ```bash
   npm install
   cd pages && npm install && cd ..
   ```

3. Login to Cloudflare
   ```bash
   wrangler login
   ```

## Running the Application

### Development Mode

1. Start the Cloudflare Worker
   ```bash
   npm run dev
   ```

2. Start the frontend (in a new terminal)
   ```bash
   cd pages && npm run dev
   ```

3. Access the application
   - Frontend: http://localhost:3000 (or 3001 if 3000 is busy)
   - Worker API: http://localhost:8787

### Production Deployment

1. Deploy the Worker
   ```bash
   npm run deploy
   ```

2. Deploy the frontend
   ```bash
   cd pages && npm run build && cd ..
   npm run pages:deploy
   ```

## Usage

### Generating 3D Components

1. Describe your component: Enter a natural language description
   - Example: "A spinning golden cube with glowing edges"

2. Configure options:
   - Component Type: Choose from geometry, material, lighting, animation, or scene
   - Complexity: Select simple, medium, or complex
   - Visual Style: Pick realistic, cartoon, abstract, or minimal

3. Generate: Click "Generate Component" to create your 3D component


## API Endpoints

### POST `/api/generate-component`

Generates a Three.js component from a text description.

**Request Body:**
```json
{
  "description": "A spinning golden cube with glowing edges",
  "componentType": "geometry",
  "complexity": "medium",
  "style": "realistic"
}
```

**Response:**
```json
{
  "code": "import * as THREE from 'three';\n\n// Generated Three.js code...",
  "metadata": {
    "componentType": "geometry",
    "complexity": "medium",
    "style": "realistic",
    "dependencies": ["three"],
    "description": "A spinning golden cube with glowing edges"
  }
}
```

### GET `/api/health`

Health check endpoint.

**Response:**
```json
{
  "status": "healthy",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## Testing

```bash
# Start the worker locally
npm run dev

# In another terminal, start the frontend
cd pages && npm run dev

# Test API endpoints
curl -X POST http://localhost:8787/api/generate-component \
  -H "Content-Type: application/json" \
  -d '{"description": "A simple red cube"}'
```


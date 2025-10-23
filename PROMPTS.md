
Create a functional 3d component generation app following these instructions:
- a Cloudflare Workers project with wrangler.toml configured for Llama 3.3 AI binding, package.json with @cloudflare/workers-types and zod dependencies, and src/worker.js with proper AI integration using env.AI.run() method.

- Cloudflare Worker with async fetch handler that validates POST requests to /api/generate-component using Zod schemas, calls Llama 3.3 via env.AI.run('@cf/meta/llama-3.3-70b-instruct-fp8-fast'), includes CORS headers, error handling with try-catch, and fallback component generation when AI fails.

- Zod-validated API service class with async generateComponent() method that makes fetch requests to http://localhost:8787/api/generate-component, handles response parsing with ComponentResponseSchema.parse(), and throws proper error messages for validation failures.

- React Three Fiber component that uses useRef for meshRef, useFrame hook for rotation animation with delta parameter, conditional rendering based on components[0].metadata.description.toLowerCase() with includes() checks for cube sphere crystal gear keywords, and proper JSX return statements.

- component history system using React state array with map() rendering, component metadata display including componentType complexity style dependencies, clear button with onClick handler, and proper key props for list items.

- error handling with try-catch blocks around AI calls, Zod validation error catching with error.errors mapping, and fallback UI rendering for failed states.

Finish with a clear and concise readme file with clear installation steps
import { z } from 'zod';

const ComponentRequestSchema = z.object({
  description: z.string().min(1).max(500),
  componentType: z.enum(['geometry', 'material', 'lighting', 'animation', 'scene']).optional(),
  complexity: z.enum(['simple', 'medium', 'complex']).optional().default('medium'),
  style: z.enum(['realistic', 'cartoon', 'abstract', 'minimal']).optional().default('realistic')
});

const ComponentResponseSchema = z.object({
  code: z.string(),
  metadata: z.object({
    componentType: z.string(),
    complexity: z.string(),
    style: z.string(),
    dependencies: z.array(z.string()),
    description: z.string()
  })
});

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 200, headers: corsHeaders });
    }

    try {
      if (url.pathname === '/api/generate-component' && request.method === 'POST') {
        return await handleComponentGeneration(request, env, corsHeaders);
      }
      
      if (url.pathname === '/api/health' && request.method === 'GET') {
        return new Response(JSON.stringify({ status: 'healthy', timestamp: new Date().toISOString() }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
      }

      return new Response('Not Found', { status: 404, headers: corsHeaders });
    } catch (error) {
      console.error('Worker error:', error);
      return new Response(JSON.stringify({ error: 'Internal Server Error' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }
  }
};

async function handleComponentGeneration(request, env, corsHeaders) {
  try {
    const body = await request.json();
    const validatedRequest = ComponentRequestSchema.parse(body);
    
    const aiPrompt = createComponentPrompt(validatedRequest);
    
    let generatedCode;
    
    try {
      const aiResponse = await env.AI.run('@cf/meta/llama-3.3-70b-instruct-fp8-fast', {
        messages: [
          {
            role: 'system',
            content: `You are an expert React Three Fiber developer. Generate clean, efficient React Three Fiber component code based on user descriptions. 
            Always return valid JSX code that can be directly used in a React Three Fiber application. 
            Use React Three Fiber components like <mesh>, <boxGeometry>, <meshStandardMaterial>, etc.
            Include proper imports, error handling, and comments. Return only the JSX code without markdown formatting.
            The component should be a React functional component that returns JSX elements.`
          },
          {
            role: 'user',
            content: aiPrompt
          }
        ],
        max_tokens: 2000,
        temperature: 0.7
      });

      generatedCode = extractCodeFromResponse(aiResponse.response);
    } catch (aiError) {
      console.log('AI not available, using fallback component:', aiError.message);
      
      generatedCode = generateFallbackComponent(validatedRequest);
    }
    
    const response = ComponentResponseSchema.parse({
      code: generatedCode,
      metadata: {
        componentType: validatedRequest.componentType || 'geometry',
        complexity: validatedRequest.complexity,
        style: validatedRequest.style,
        dependencies: extractDependencies(generatedCode),
        description: validatedRequest.description
      }
    });

    return new Response(JSON.stringify(response), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('Component generation error:', error);
    
    if (error instanceof z.ZodError) {
      return new Response(JSON.stringify({ 
        error: 'Invalid request data', 
        details: error.errors 
      }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    return new Response(JSON.stringify({ error: 'Failed to generate component' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
}

function createComponentPrompt(request) {
  const { description, componentType, complexity, style } = request;
  
  return `Generate a React Three Fiber component based on this description: "${description}"

Requirements:
- Component Type: ${componentType || 'geometry'}
- Complexity Level: ${complexity}
- Visual Style: ${style}
- Use React Three Fiber JSX syntax (e.g., <mesh>, <boxGeometry>, <meshStandardMaterial>)
- Add error handling
- Include helpful comments
- Make it reusable and configurable
- Return only valid JSX code for a React functional component

The component should be a React functional component that returns JSX elements for React Three Fiber.`;
}

function extractCodeFromResponse(response) {
  let code = response.replace(/```javascript\n?/g, '').replace(/```\n?/g, '');
  
  if (!code.includes('import') && !code.includes('require')) {
    code = `import * as THREE from 'three';\n\n${code}`;
  }
  
  return code.trim();
}

function extractDependencies(code) {
  const dependencies = ['three'];
  
  if (code.includes('OrbitControls')) dependencies.push('three/examples/jsm/controls/OrbitControls');
  if (code.includes('GLTFLoader')) dependencies.push('three/examples/jsm/loaders/GLTFLoader');
  if (code.includes('DRACOLoader')) dependencies.push('three/examples/jsm/loaders/DRACOLoader');
  if (code.includes('EffectComposer')) dependencies.push('three/examples/jsm/postprocessing/EffectComposer');
  
  return dependencies;
}

function generateFallbackComponent(request) {
  const { description, componentType, complexity, style } = request;
  const desc = description.toLowerCase();
  
  if (desc.includes('cube') || desc.includes('box')) {
    return `export function GeneratedComponent() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial 
        color="${desc.includes('gold') ? '#ffd700' : desc.includes('red') ? '#ff0000' : '#3b82f6'}"
        metalness={0.8}
        roughness={0.2}
      />
    </mesh>
  );
}`;
  } else if (desc.includes('sphere') || desc.includes('ball')) {
    return `export function GeneratedComponent() {
  return (
    <mesh>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial 
        color="${desc.includes('blue') ? '#3b82f6' : '#10b981'}"
        metalness={0.6}
        roughness={0.3}
      />
    </mesh>
  );
}`;
  } else if (desc.includes('crystal') || desc.includes('diamond')) {
    return `export function GeneratedComponent() {
  return (
    <mesh>
      <octahedronGeometry args={[1, 0]} />
      <meshStandardMaterial 
        color="#ffffff"
        transparent
        opacity={0.8}
        metalness={0.9}
        roughness={0.1}
      />
    </mesh>
  );
}`;
  } else if (desc.includes('gear') || desc.includes('mechanical')) {
    return `export function GeneratedComponent() {
  return (
    <mesh>
      <cylinderGeometry args={[1, 1, 0.3, 8]} />
      <meshStandardMaterial 
        color="#6b7280"
        metalness={0.9}
        roughness={0.1}
      />
    </mesh>
  );
}`;
  } else {
    return `export function GeneratedComponent() {
  return (
    <mesh>
      <coneGeometry args={[1, 2, 8]} />
      <meshStandardMaterial 
        color="#10b981"
        metalness={0.5}
        roughness={0.4}
      />
    </mesh>
  );
}`;
  }
}

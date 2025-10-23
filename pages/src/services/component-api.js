import { z } from 'zod'

const ComponentResponseSchema = z.object({
  code: z.string(),
  metadata: z.object({
    componentType: z.string(),
    complexity: z.string(),
    style: z.string(),
    dependencies: z.array(z.string()),
    description: z.string()
  })
})

const ComponentRequestSchema = z.object({
  description: z.string().min(1).max(500),
  componentType: z.enum(['geometry', 'material', 'lighting', 'animation', 'scene']).optional(),
  complexity: z.enum(['simple', 'medium', 'complex']).optional().default('medium'),
  style: z.enum(['realistic', 'cartoon', 'abstract', 'minimal']).optional().default('realistic')
})

export class ComponentApiService {
  constructor(baseUrl = '') {
    this.baseUrl = baseUrl
  }

  async generateComponent(request) {
    try {
      // Validate request
      const validatedRequest = ComponentRequestSchema.parse(request)
      
      const response = await fetch(`${this.baseUrl}/api/generate-component`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(validatedRequest)
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`)
      }

      const result = await response.json()
      return ComponentResponseSchema.parse(result)
      
    } catch (error) {
      if (error instanceof z.ZodError) {
        throw new Error(`Validation error: ${error.errors.map(e => e.message).join(', ')}`)
      }
      throw error
    }
  }

  async checkHealth() {
    try {
      const response = await fetch(`${this.baseUrl}/api/health`)
      
      if (!response.ok) {
        throw new Error(`Health check failed: ${response.status}`)
      }
      
      return await response.json()
    } catch (error) {
      throw new Error(`Health check error: ${error.message}`)
    }
  }
}

export const componentApi = new ComponentApiService('http://localhost:8787')

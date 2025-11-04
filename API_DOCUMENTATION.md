# LearnAI Nexus - API Documentation

## Base URL
```
Production: https://your-domain.com/api
Development: http://localhost:3000/api
```

## Authentication

Currently, the API is open. In production, implement authentication:

```typescript
// Example: Bearer token authentication
headers: {
  'Authorization': 'Bearer YOUR_API_KEY',
  'Content-Type': 'application/json'
}
```

---

## Endpoints

### 1. Get All Agents

Retrieve a list of all AI agents with optional filtering.

**Endpoint:** `GET /api/agents`

**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| category | string | Filter by category (optional) |
| query | string | Search query (optional) |
| limit | number | Maximum results (optional) |

**Example Request:**
```bash
curl -X GET "https://your-domain.com/api/agents?category=mathematics&limit=10"
```

**Example Response:**
```json
{
  "success": true,
  "count": 10,
  "data": [
    {
      "id": "math-001",
      "name": "Calculus Master",
      "category": "mathematics",
      "description": "Expert in differential and integral calculus",
      "capabilities": ["Solve calculus problems", "Explain concepts"],
      "expertise": ["Limits", "Derivatives", "Integrals"],
      "languages": ["en", "uz", "es", "fr"],
      "icon": "∫",
      "color": "#3B82F6",
      "model": "gpt-4"
    }
  ]
}
```

---

### 2. Get Specific Agent

Retrieve details of a specific AI agent by ID.

**Endpoint:** `GET /api/agents/[id]`

**Path Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| id | string | Agent identifier |

**Example Request:**
```bash
curl -X GET "https://your-domain.com/api/agents/math-001"
```

**Example Response:**
```json
{
  "success": true,
  "data": {
    "id": "math-001",
    "name": "Calculus Master",
    "category": "mathematics",
    "description": "Expert in differential and integral calculus, limits, derivatives, and applications",
    "capabilities": [
      "Solve calculus problems",
      "Explain concepts",
      "Provide step-by-step solutions",
      "Visual explanations"
    ],
    "expertise": [
      "Limits",
      "Derivatives",
      "Integrals",
      "Series",
      "Multivariable Calculus"
    ],
    "languages": ["en", "uz", "es", "fr", "de", "ru", "zh", "ja", "ar", "hi"],
    "icon": "∫",
    "color": "#3B82F6",
    "model": "gpt-4",
    "prompt": "You are an expert calculus tutor...",
    "examples": [
      {
        "input": "Find derivative of x^2",
        "output": "The derivative is 2x..."
      }
    ]
  }
}
```

**Error Response (404):**
```json
{
  "error": "Agent not found"
}
```

---

### 3. Chat with Agent

Send a message to an AI agent and receive a response.

**Endpoint:** `POST /api/chat`

**Request Body:**
```json
{
  "agentId": "math-001",
  "message": "Explain derivatives to me",
  "conversationHistory": [
    {
      "role": "user",
      "content": "Hello"
    },
    {
      "role": "assistant",
      "content": "Hi! How can I help you?"
    }
  ],
  "language": "en"
}
```

**Body Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| agentId | string | Yes | ID of the agent to chat with |
| message | string | Yes | User's message |
| conversationHistory | array | No | Previous conversation messages |
| language | string | No | Response language (default: 'en') |

**Example Request:**
```bash
curl -X POST "https://your-domain.com/api/chat" \
  -H "Content-Type: application/json" \
  -d '{
    "agentId": "math-001",
    "message": "What is a derivative?",
    "language": "en"
  }'
```

**Example Response:**
```json
{
  "success": true,
  "data": {
    "agent": {
      "id": "math-001",
      "name": "Calculus Master"
    },
    "response": "A derivative represents the rate of change of a function at a specific point...",
    "confidence": 0.95,
    "sources": [
      "Calculus: Early Transcendentals",
      "MIT OpenCourseWare"
    ],
    "followUpQuestions": [
      "Can you show me how to find the derivative of x³?",
      "What is the chain rule?",
      "How do I find derivatives of trigonometric functions?"
    ],
    "timestamp": "2024-11-04T10:30:00.000Z"
  }
}
```

**Error Responses:**

**400 - Bad Request:**
```json
{
  "error": "Missing required fields: agentId and message"
}
```

**404 - Agent Not Found:**
```json
{
  "error": "Agent not found"
}
```

**500 - Server Error:**
```json
{
  "error": "Internal server error"
}
```

---

## Data Models

### Agent Model

```typescript
interface AIAgent {
  id: string;                    // Unique identifier
  name: string;                  // Display name
  category: AgentCategory;       // Category classification
  description: string;           // Brief description
  capabilities: string[];        // List of capabilities
  expertise: string[];           // Areas of expertise
  languages: string[];           // Supported languages
  icon: string;                  // Emoji or icon
  color: string;                 // Hex color code
  model: 'gpt-4' | 'claude-3-opus' | 'gemini-pro' | 'custom';
  prompt: string;                // System prompt
  examples: AgentExample[];      // Example interactions
}

type AgentCategory = 
  | 'mathematics'
  | 'science'
  | 'programming'
  | 'languages'
  | 'arts'
  | 'business'
  | 'health'
  | 'engineering'
  | 'social-sciences'
  | 'test-prep'
  | 'career'
  | 'research';
```

### Agent Response Model

```typescript
interface AgentResponse {
  agent: AIAgent;                // Agent information
  response: string;              // AI-generated response
  confidence: number;            // Confidence score (0-1)
  sources?: string[];            // Reference sources
  followUpQuestions?: string[];  // Suggested questions
  timestamp: Date;               // Response timestamp
}
```

### Conversation Message Model

```typescript
interface ConversationMessage {
  id: string;                    // Message ID
  role: 'user' | 'agent';       // Message sender
  content: string;               // Message content
  agentId?: string;             // Agent ID (if agent message)
  timestamp: Date;               // Message timestamp
  audioUrl?: string;            // Audio recording URL (if voice)
}
```

---

## Rate Limiting

**Current Limits:**
- 100 requests per minute per IP
- 1000 requests per hour per IP

**Rate Limit Headers:**
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1699084800
```

**Rate Limit Exceeded Response (429):**
```json
{
  "error": "Rate limit exceeded",
  "retryAfter": 60
}
```

---

## Error Handling

### Error Response Format

```json
{
  "error": "Error message",
  "code": "ERROR_CODE",
  "details": {
    "field": "Additional information"
  }
}
```

### Common Error Codes

| Code | Status | Description |
|------|--------|-------------|
| INVALID_REQUEST | 400 | Invalid request parameters |
| AGENT_NOT_FOUND | 404 | Agent ID not found |
| RATE_LIMIT_EXCEEDED | 429 | Too many requests |
| SERVER_ERROR | 500 | Internal server error |
| SERVICE_UNAVAILABLE | 503 | AI service temporarily unavailable |

---

## Code Examples

### JavaScript/TypeScript

```typescript
// Fetch all agents
async function getAllAgents() {
  const response = await fetch('https://your-domain.com/api/agents');
  const data = await response.json();
  return data.data;
}

// Chat with agent
async function chatWithAgent(agentId: string, message: string, language: string = 'en') {
  const response = await fetch('https://your-domain.com/api/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      agentId,
      message,
      language,
    }),
  });
  
  const data = await response.json();
  return data.data;
}

// Usage
const agents = await getAllAgents();
const response = await chatWithAgent('math-001', 'Explain derivatives', 'en');
console.log(response.response);
```

### Python

```python
import requests

BASE_URL = 'https://your-domain.com/api'

# Get all agents
def get_all_agents():
    response = requests.get(f'{BASE_URL}/agents')
    return response.json()['data']

# Chat with agent
def chat_with_agent(agent_id, message, language='en'):
    payload = {
        'agentId': agent_id,
        'message': message,
        'language': language
    }
    response = requests.post(
        f'{BASE_URL}/chat',
        json=payload
    )
    return response.json()['data']

# Usage
agents = get_all_agents()
response = chat_with_agent('math-001', 'Explain derivatives', 'en')
print(response['response'])
```

### cURL

```bash
# Get all agents
curl -X GET "https://your-domain.com/api/agents"

# Get specific agent
curl -X GET "https://your-domain.com/api/agents/math-001"

# Chat with agent
curl -X POST "https://your-domain.com/api/chat" \
  -H "Content-Type: application/json" \
  -d '{
    "agentId": "math-001",
    "message": "What is a derivative?",
    "language": "en"
  }'
```

---

## Webhooks (Coming Soon)

Register webhooks to receive real-time notifications:

```typescript
// Register webhook
POST /api/webhooks
{
  "url": "https://your-domain.com/webhook",
  "events": ["chat.completed", "agent.created"]
}
```

---

## SDK Libraries (Planned)

Official SDKs coming soon:
- JavaScript/TypeScript
- Python
- Java
- Go
- Ruby

---

## Best Practices

### 1. Conversation Management
```typescript
// Maintain conversation context
const conversationHistory = [];

async function chat(message: string) {
  conversationHistory.push({
    role: 'user',
    content: message
  });
  
  const response = await chatWithAgent(
    'math-001',
    message,
    conversationHistory
  );
  
  conversationHistory.push({
    role: 'assistant',
    content: response.response
  });
  
  return response;
}
```

### 2. Error Handling
```typescript
async function safeChat(agentId: string, message: string) {
  try {
    const response = await chatWithAgent(agentId, message);
    return response;
  } catch (error) {
    if (error.status === 429) {
      // Rate limited - wait and retry
      await new Promise(resolve => setTimeout(resolve, 60000));
      return safeChat(agentId, message);
    }
    throw error;
  }
}
```

### 3. Caching
```typescript
// Cache agent list
let cachedAgents = null;
let cacheTime = 0;
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

async function getAgents() {
  const now = Date.now();
  if (cachedAgents && (now - cacheTime < CACHE_DURATION)) {
    return cachedAgents;
  }
  
  cachedAgents = await getAllAgents();
  cacheTime = now;
  return cachedAgents;
}
```

---

## Testing

### Test Environment
```
Base URL: https://staging.your-domain.com/api
```

### Test Agent IDs
- `test-math-001` - Math test agent
- `test-prog-001` - Programming test agent
- `test-lang-001` - Language test agent

---

## Changelog

### Version 1.0.0 (2024-11-04)
- Initial API release
- 300+ AI agents
- 30 language support
- Chat functionality

---

## Support

- GitHub Issues: https://github.com/yourusername/learnai-nexus/issues
- API Status: https://status.learnai-nexus.com
- Email: api@learnai-nexus.com
- Discord: https://discord.gg/learnai-nexus

---

**Last Updated:** 2024-11-04
**API Version:** 1.0.0

// Simple Sample Logistics API
const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 3000;

// Enable CORS and JSON parsing
app.use(cors());
app.use(express.json());

// In-memory data
let samples = [];
let agents = [
  { id: 'agent1', name: 'Rishab Thakur', token: 'abc123' },
  { id: 'agent2', name: 'Utkarsh Singh', token: 'def456' }
];

// Simple Auth Middleware 
function authenticateAgent(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ error: 'No token' });
  const token = auth.replace('Bearer ', '');
  const agent = agents.find(a => a.token === token);
  if (!agent) return res.status(401).json({ error: 'Invalid token' });
  req.agent = agent;
  next();
}

// Endpoints 

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'API running', version: '1.0.0' });
});

// Add new sample
app.post('/api/samples', (req, res) => {
  const { patientId, hospitalId, sampleType, pickupAddress, priority = 'normal', scheduledPickupTime } = req.body;
  if (!patientId || !hospitalId || !sampleType || !pickupAddress) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  const sample = {
    id: uuidv4(),
    patientId,
    hospitalId,
    sampleType,
    pickupAddress,
    priority,
    scheduledPickupTime: scheduledPickupTime || new Date().toISOString(),
    status: 'pending',
    assignedAgent: null,
    createdAt: new Date().toISOString(),
    collectedAt: null
  };
  samples.push(sample);
  res.status(201).json({ message: 'Sample added', sample });
});

// Mark sample as collected (agent only)
app.patch('/api/samples/:id/collect', authenticateAgent, (req, res) => {
  const { id } = req.params;
  const sample = samples.find(s => s.id === id);
  if (!sample) return res.status(404).json({ error: 'Sample not found' });
  if (sample.status === 'collected') return res.status(400).json({ error: 'Already collected' });
  sample.status = 'collected';
  sample.assignedAgent = req.agent.id;
  sample.collectedAt = new Date().toISOString();
  res.json({ message: 'Sample collected', sample });
});

// Fetch samples for an agent (pending or assigned)
app.get('/api/agents/samples', authenticateAgent, (req, res) => {
  const agentId = req.agent.id;
  let agentSamples = samples.filter(s => s.assignedAgent === agentId || (s.status === 'pending' && !s.assignedAgent));
  res.json({ agent: { id: agentId, name: req.agent.name }, samples: agentSamples, total: agentSamples.length });
});

// Admin: get all samples
app.get('/api/samples', (req, res) => {
  res.json({ samples, total: samples.length });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
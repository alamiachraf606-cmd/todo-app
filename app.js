// Le serveur Node.js avec Express

const express = require('express');
const path = require('path');
const taskManager = require('./tasks');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Routes API

// GET - Obtenir toutes les tâches
app.get('/api/tasks', (req, res) => {
  try {
    const tasks = taskManager.getTasks();
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST - Ajouter une nouvelle tâche
app.post('/api/tasks', (req, res) => {
  try {
    const { title } = req.body;
    if (!title) {
      return res.status(400).json({ error: 'Le titre est requis' });
    }
    
    const task = taskManager.addTask(title);
    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE - Supprimer une tâche
app.delete('/api/tasks/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'ID invalide' });
    }
    
    const task = taskManager.removeTask(id);
    res.json({ message: 'Tâche supprimée', task });
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
});

// PUT - Marquer une tâche comme complétée
app.put('/api/tasks/:id/complete', (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'ID invalide' });
    }
    
    const task = taskManager.completeTask(id);
    res.json(task);
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});

module.exports = app;

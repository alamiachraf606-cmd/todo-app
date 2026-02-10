// La logique métier pour la gestion des tâches

let tasks = [];
let nextId = 1;

// Ajouter une tâche
function addTask(title) {
  if (!title || title.trim() === '') {
    throw new Error('Le titre de la tâche ne peut pas être vide');
  }
  
  const task = {
    id: nextId++,
    title: title.trim(),
    completed: false,
    createdAt: new Date().toISOString()
  };
  
  tasks.push(task);
  return task;
}

// Obtenir toutes les tâches
function getTasks() {
  return [...tasks];
}

// Obtenir une tâche par ID
function getTask(id) {
  return tasks.find(task => task.id === id);
}

// Supprimer une tâche
function removeTask(id) {
  const index = tasks.findIndex(task => task.id === id);
  if (index === -1) {
    throw new Error('Tâche non trouvée');
  }
  
  const removed = tasks.splice(index, 1);
  return removed[0];
}

// Marquer une tâche comme complétée
function completeTask(id) {
  const task = getTask(id);
  if (!task) {
    throw new Error('Tâche non trouvée');
  }
  
  task.completed = true;
  return task;
}

// Réinitialiser les tâches (utile pour les tests)
function resetTasks() {
  tasks = [];
  nextId = 1;
}

module.exports = {
  addTask,
  getTasks,
  getTask,
  removeTask,
  completeTask,
  resetTasks
};

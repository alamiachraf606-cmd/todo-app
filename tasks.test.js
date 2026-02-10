// Les tests avec Jest

const {
  addTask,
  getTasks,
  getTask,
  removeTask,
  completeTask,
  resetTasks
} = require('./tasks');

describe('Task Manager', () => {
  
  beforeEach(() => {
    resetTasks();
  });

  describe('addTask', () => {
    it('doit ajouter une tâche avec succès', () => {
      const task = addTask('Ma première tâche');
      
      expect(task).toBeDefined();
      expect(task.id).toBe(1);
      expect(task.title).toBe('Ma première tâche');
      expect(task.completed).toBe(false);
      expect(task.createdAt).toBeDefined();
    });

    it('doit lever une erreur si le titre est vide', () => {
      expect(() => addTask('')).toThrow('Le titre de la tâche ne peut pas être vide');
      expect(() => addTask('   ')).toThrow('Le titre de la tâche ne peut pas être vide');
    });

    it('doit incrémenter les IDs des tâches', () => {
      const task1 = addTask('Tâche 1');
      const task2 = addTask('Tâche 2');
      const task3 = addTask('Tâche 3');
      
      expect(task1.id).toBe(1);
      expect(task2.id).toBe(2);
      expect(task3.id).toBe(3);
    });

    it('doit trimmer les espaces du titre', () => {
      const task = addTask('  Tâche avec espaces  ');
      expect(task.title).toBe('Tâche avec espaces');
    });
  });

  describe('getTasks', () => {
    it('doit retourner un tableau vide au démarrage', () => {
      const tasks = getTasks();
      expect(tasks).toEqual([]);
    });

    it('doit retourner toutes les tâches ajoutées', () => {
      addTask('Tâche 1');
      addTask('Tâche 2');
      
      const tasks = getTasks();
      expect(tasks).toHaveLength(2);
      expect(tasks[0].title).toBe('Tâche 1');
      expect(tasks[1].title).toBe('Tâche 2');
    });

    it('doit retourner une copie du tableau', () => {
      addTask('Tâche originale');
      const tasks1 = getTasks();
      const tasks2 = getTasks();
      
      expect(tasks1).not.toBe(tasks2);
      expect(tasks1).toEqual(tasks2);
    });
  });

  describe('getTask', () => {
    it('doit retourner une tâche par son ID', () => {
      addTask('Tâche 1');
      addTask('Tâche 2');
      
      const task = getTask(1);
      expect(task).toBeDefined();
      expect(task.title).toBe('Tâche 1');
    });

    it('doit retourner undefined si la tâche n\'existe pas', () => {
      const task = getTask(999);
      expect(task).toBeUndefined();
    });
  });

  describe('removeTask', () => {
    it('doit supprimer une tâche existante', () => {
      addTask('Tâche 1');
      addTask('Tâche 2');
      
      const removed = removeTask(1);
      expect(removed.title).toBe('Tâche 1');
      expect(getTasks()).toHaveLength(1);
      expect(getTasks()[0].title).toBe('Tâche 2');
    });

    it('doit lever une erreur si la tâche n\'existe pas', () => {
      expect(() => removeTask(999)).toThrow('Tâche non trouvée');
    });
  });

  describe('completeTask', () => {
    it('doit marquer une tâche comme complétée', () => {
      addTask('Tâche à compléter');
      
      const completed = completeTask(1);
      expect(completed.completed).toBe(true);
      expect(getTask(1).completed).toBe(true);
    });

    it('doit lever une erreur si la tâche n\'existe pas', () => {
      expect(() => completeTask(999)).toThrow('Tâche non trouvée');
    });
  });

  describe('resetTasks', () => {
    it('doit réinitialiser toutes les tâches', () => {
      addTask('Tâche 1');
      addTask('Tâche 2');
      
      resetTasks();
      expect(getTasks()).toEqual([]);
    });

    it('doit réinitialiser les IDs après reset', () => {
      addTask('Tâche 1');
      resetTasks();
      
      const newTask = addTask('Nouvelle tâche');
      expect(newTask.id).toBe(1);
    });
  });

  describe('Scénarios intégrés', () => {
    it('doit gérer un workflow complet', () => {
      // Ajouter des tâches
      addTask('Faire les courses');
      addTask('Appeler maman');
      addTask('Étudier Jest');
      
      let tasks = getTasks();
      expect(tasks).toHaveLength(3);
      
      // Marquer une tâche comme complétée
      completeTask(2);
      const task2 = getTask(2);
      expect(task2.completed).toBe(true);
      
      // Supprimer une tâche
      removeTask(1);
      tasks = getTasks();
      expect(tasks).toHaveLength(2);
      
      // Vérifier l'état final
      expect(tasks[0].title).toBe('Appeler maman');
      expect(tasks[0].completed).toBe(true);
      expect(tasks[1].title).toBe('Étudier Jest');
      expect(tasks[1].completed).toBe(false);
    });
  });
});

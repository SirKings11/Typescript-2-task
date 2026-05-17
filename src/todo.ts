export interface TodoItem {
  id: number;
  task: string;
  completed: boolean;
  dueDate: Date;
}

/**
 * Manage a list of todos.
 * Methods throw on invalid input to make failure modes explicit.
 */
export class TodoList {
  private todos: TodoItem[] = [];
  private nextId = 1;

  /**
   * Add a new todo.
   * @param task Non-empty task description
   * @param dueDate Optional due date (Date or ISO string). Defaults to now.
   * @returns The created TodoItem (shallow copy)
   * @throws Error when task is empty or dueDate is invalid
   */
  public addTodo(task: string, dueDate?: Date | string): TodoItem {
    if (!task || task.trim() === '') throw new Error('task must be a non-empty string');

    let due: Date;
    if (dueDate instanceof Date) due = dueDate;
    else if (typeof dueDate === 'string') due = new Date(dueDate);
    else due = new Date();

    if (isNaN(due.getTime())) throw new Error('invalid dueDate');

    const todo: TodoItem = {
      id: this.nextId++,
      task: task.trim(),
      completed: false,
      dueDate: due,
    };

    this.todos.push(todo);
    return { ...todo };
  }

  /**
   * Mark a todo completed.
   * @throws Error when the id does not exist
   * @returns The updated TodoItem (shallow copy)
   */
  public completeTodo(id: number): TodoItem {
    const t = this.findById(id);
    t.completed = true;
    return { ...t };
  }

  /**
   * Remove a todo by id.
   * @throws Error when the id does not exist
   * @returns The removed TodoItem
   */
  public removeTodo(id: number): TodoItem {
    const idx = this.todos.findIndex((x) => x.id === id);
    if (idx === -1) throw new Error(`todo with id ${id} not found`);
    const [removed] = this.todos.splice(idx, 1);
    return { ...removed };
  }

  /**
   * List all todos (returns copies to prevent external mutation).
   */
  public listTodos(): TodoItem[] {
    return this.todos.map((t) => ({ ...t }));
  }

  /**
   * Filter todos by completion status (returns copies).
   */
  public filterTodos(completed: boolean): TodoItem[] {
    return this.todos.filter((x) => x.completed === completed).map((t) => ({ ...t }));
  }

  /**
   * Update the task description for a todo.
   * @throws Error when the id does not exist or task is empty
   */
  public updateTask(id: number, task: string): TodoItem {
    if (!task || task.trim() === '') throw new Error('task must be a non-empty string');
    const t = this.findById(id);
    t.task = task.trim();
    return { ...t };
  }

  /**
   * Clear all completed todos.
   * @returns Number of removed items
   */
  public clearCompleted(): number {
    const before = this.todos.length;
    this.todos = this.todos.filter((x) => !x.completed);
    return before - this.todos.length;
  }

  private findById(id: number): TodoItem {
    const t = this.todos.find((x) => x.id === id);
    if (!t) throw new Error(`todo with id ${id} not found`);
    return t;
  }
}

export function demo(): void {
  const todos = new TodoList();

  todos.addTodo('Buy milk', new Date('2026-06-01'));
  todos.addTodo('Write report');

  todos.completeTodo(1);

  console.log('All todos:', todos.listTodos());
  console.log('Incomplete todos:', todos.filterTodos(false));

  todos.updateTask(2, 'Write annual report');
  todos.clearCompleted();

  console.log('After clearing completed:', todos.listTodos());
}


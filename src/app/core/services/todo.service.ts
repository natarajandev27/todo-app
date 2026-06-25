import { Injectable } from '@angular/core';
import { Todo } from '../../models/todo';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private todos: Todo[] = [
    { id: 1, title: 'Learning Angular', completed: false },
    { id: 2, title: 'Playing Chess', completed: false },
    { id: 3, title: 'Learning Korean', completed: false },
  ];

  getTodos(): Todo[] {
    return this.todos;
  }

  addTodos(title: string): void {
    const newTodo: Todo = {
      id: this.todos.length + 1,
      title,
      completed: false
    }
    this.todos.push(newTodo);
  }

  deleteTodos(id: number): void {
    this.todos = this.todos.filter(todo => todo.id !== id);     
  }

  toggleTodos(id: number): void {
    const todo = this.todos.find(todo => todo.id === id);
    if(todo) {
      todo.completed = !todo.completed;
    }
  }
}

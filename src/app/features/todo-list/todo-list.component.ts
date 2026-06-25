import { Component, OnInit } from '@angular/core';
import { TodoService } from '../../core/services/todo.service';
import { Todo } from '../../models/todo';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [],
  templateUrl: './todo-list.component.html',
  styleUrl: './todo-list.component.css',
})
export class TodoListComponent implements OnInit {
  todoList: Todo[] = [];

  constructor(private todoService: TodoService) {}

  ngOnInit() {
    this.todoList = this.todoService.getTodos();
  }

  addTodo(title: string) {
    if(title.trim()) {
      this.todoService.addTodos(title);
      this.todoList = this.todoService.getTodos();
    }    
  }

  toggleTodo(id: number) {
    this.todoService.toggleTodos(id);
  }

  deleteTodo(id: number) {
    this.todoService.deleteTodos(id);
    this.todoList = this.todoService.getTodos();
  }
}

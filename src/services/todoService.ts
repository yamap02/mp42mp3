import { Todo } from '../domain/todo';

export class TodoService {
    private static STORAGE_KEY = 'TODOS';

    static getTodos(): Todo[] {
        const json = PropertiesService.getScriptProperties().getProperty(this.STORAGE_KEY);
        return json ? JSON.parse(json) : [];
    }

    static addTodo(title: string): Todo {
        const todos = this.getTodos();
        const newTodo: Todo = {
            id: new Date().getTime().toString(),
            title,
            completed: false,
        };
        todos.push(newTodo);
        this.saveTodos(todos);
        return newTodo;
    }

    private static saveTodos(todos: Todo[]) {
        PropertiesService.getScriptProperties().setProperty(this.STORAGE_KEY, JSON.stringify(todos));
    }
}

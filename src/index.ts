import { TodoService } from './services/todoService';

declare let global: any;

global.testTodoApp = () => {
    console.log('--- Todo App Demo ---');

    // Create a Todo
    const todo = TodoService.addTodo('Learn TypeScript for GAS');
    console.log('Created Todo:', JSON.stringify(todo));

    // List Todos
    const todos = TodoService.getTodos();
    console.log('Current Todos:', todos.length);
    todos.forEach((t) => console.log(`- [${t.completed ? 'x' : ' '}] ${t.title}`));
};

global.doGet = (_e: any) => {
    return ContentService.createTextOutput('Hello from GAS with TypeScript & Webpack!');
};

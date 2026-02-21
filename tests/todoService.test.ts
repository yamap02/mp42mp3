import './mocks'; // Load mocks first
import { TodoService } from '../src/services/todoService';

describe('TodoService', () => {
    beforeEach(() => {
        // Clear storage before each test
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (PropertiesService as any).getScriptProperties().deleteAllProperties();
    });

    test('should return empty list initially', () => {
        const todos = TodoService.getTodos();
        expect(todos).toEqual([]);
    });

    test('should add a todo', () => {
        const todo = TodoService.addTodo('Test Item');
        expect(todo.title).toBe('Test Item');
        expect(todo.id).toBeDefined();

        const todos = TodoService.getTodos();
        expect(todos).toHaveLength(1);
        expect(todos[0].title).toBe('Test Item');
    });
});

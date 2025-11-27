import {
	useRequestGetTodos,
	useRequestAddTodo,
	useRequestUpdateTodo,
	useRequestDeleteTodo,
} from './hooks';
import { useState, useEffect } from 'react';
import { handleAddTodo, handleDeleteTodo, handleToggleTodo } from './handle';
import { AppContext } from './context/context';
import { TodoFilters } from './components/todo-filters/todo-filters';
import { TodoList } from './components/todo-list';

export const App = () => {
	const [isSorted, setIsSorted] = useState(false);
	const [searchTerm, setSearchTerm] = useState('');
	const [theme, setTheme] = useState(localStorage.getItem('todo-theme') || 'light');

	useEffect(() => {
		localStorage.setItem('todo-theme', theme);
	}, [theme]);

	const contextValue = {
		isSorted,
		setIsSorted,
		searchTerm,
		setSearchTerm,
		theme,
		setTheme,
	};

	const { todos, setTodos, isLoading } = useRequestGetTodos();
	const { requestAddTodo, isCreating } = useRequestAddTodo(setTodos);
	const { requestUpdateTodo } = useRequestUpdateTodo(setTodos);
	const { requestDeleteTodo } = useRequestDeleteTodo(setTodos);

	return (
		<AppContext.Provider value={contextValue}>
			<TodoFilters />
			<TodoList
				todos={todos}
				isLoading={isLoading}
				isCreating={isCreating}
				handleAddTodo={handleAddTodo}
				handleDeleteTodo={handleDeleteTodo}
				handleToggleTodo={handleToggleTodo}
				requestAddTodo={requestAddTodo}
				requestDeleteTodo={requestDeleteTodo}
				requestUpdateTodo={requestUpdateTodo}
			/>
		</AppContext.Provider>
	);
};

import { useContext } from 'react';
import { AppContext } from '../../context/context';
import styles from '../../app.module.css';

export const TodoList = ({
	todos,
	isLoading,
	handleAddTodo,
	handleDeleteTodo,
	handleToggleTodo,
	requestAddTodo,
	requestDeleteTodo,
	requestUpdateTodo,
	isCreating,
}) => {
	const { searchTerm, isSorted, theme } = useContext(AppContext);

	const displayedTodos = todos
		.filter((todo) => todo.title.toLowerCase().includes(searchTerm.toLowerCase()))
		.sort((a, b) => {
			if (!isSorted) return 0;
			if (a.title > b.title) return 1;
			if (a.title < b.title) return -1;
			return 0;
		});

	return (
		<div className={`${styles.app} ${theme === 'dark' ? styles.darkTheme : ''}`}>
			<h1>Список задач</h1>

			{isLoading ? (
				<div className={styles.loading}>Загрузка...</div>
			) : (
				<>
					{todos.length === 0 ? (
						<p className={styles.emptyMessage}>Список задач пуст</p>
					) : (
						<ul className={styles.todoList}>
							{displayedTodos.map((todo) => (
								<li key={todo.id} className={styles.todoItem}>
									<div
										className={todo.completed ? styles.completed : ''}
									>
										<input
											type="checkbox"
											checked={todo.completed}
											onChange={() =>
												handleToggleTodo(todo, requestUpdateTodo)
											}
										/>
										<span>{todo.title}</span>
									</div>

									<button
										className={styles.deleteButton}
										onClick={() =>
											handleDeleteTodo(todo.id, requestDeleteTodo)
										}
									>
										Удалить
									</button>
								</li>
							))}
						</ul>
					)}
				</>
			)}

			<div className={styles.actionsContainer}>
				<button
					className={styles.addButton}
					disabled={isCreating}
					onClick={() => handleAddTodo(requestAddTodo)}
				>
					Добавить задачу
				</button>
			</div>
		</div>
	);
};

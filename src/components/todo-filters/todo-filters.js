import { useContext } from 'react';
import { AppContext } from '../../context/context';
import styles from '../.././app.module.css';

export const TodoFilters = () => {
	const { isSorted, setIsSorted, setSearchTerm, searchTerm, setTheme, theme } =
		useContext(AppContext);

	const toggleTheme = () => {
		setTheme(theme === 'light' ? 'dark' : 'light');
	};

	return (
		<div className={styles.filtersWrapper}>
			<input
				type="text"
				placeholder="Поиск задач..."
				value={searchTerm}
				onChange={(e) => setSearchTerm(e.target.value)}
				className={styles.searchInput}
			/>

			<button
				className={`${styles.sortButton} ${isSorted ? styles.activeSort : ''}`}
				onClick={() => setIsSorted((prev) => !prev)}
			>
				{isSorted ? 'Сортировать по умолчанию' : 'Сортировать по алфавиту'}
			</button>

			<button className={styles.themeButton} onClick={toggleTheme}>
				{theme === 'light' ? '🌙 Темная' : '☀️ Светлая'}
			</button>
		</div>
	);
};

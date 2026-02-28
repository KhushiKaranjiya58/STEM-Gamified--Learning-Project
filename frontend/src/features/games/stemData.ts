export type GameId = string

export interface StemGame {
	id: GameId
	name: string
	description: string
	component?: 'GravityGame' | 'CodeDebuggingChallenge' | 'CircuitBuilderGame' | 'RobotNavigationPuzzle' | 'BridgeBuilder' | 'TowerStackChallenge' | 'CatapultLaunchGame' | 'BridgeBuilderSimulator' | 'MathMazeAdventure' | 'GeometryBuilder' | 'FractionQuest' | 'AlgebraTycoon' | 'NumberPatternSolver'
}

export interface StemCategory {
	id: string
	title: string
	colorFrom: string
	colorTo: string
	games: StemGame[]
}

export const stemCategories: StemCategory[] = [
	{
		id: 'science',
		title: 'Science',
		colorFrom: 'from-blue-500',
		colorTo: 'to-teal-500',
		games: [
			{ id: 'gravity', name: 'Gravity', description: 'Steer a falling ball to land safely.', component: 'GravityGame' },
		],
	},
	{
		id: 'technology',
		title: 'Technology',
		colorFrom: 'from-cyan-500',
		colorTo: 'to-blue-600',
		games: [
			{ id: 'code-debug', name: 'Code Debugging Challenge', description: 'Pick the right fix before time runs out.', component: 'CodeDebuggingChallenge' },
			{ id: 'circuit-builder', name: 'Circuit Builder', description: 'Drag parts to complete a circuit.', component: 'CircuitBuilderGame' },
			{ id: 'robot-navigation', name: 'Robot Navigation Puzzle', description: 'Guide a robot through a grid to the goal.', component: 'RobotNavigationPuzzle' },
		],
	},
	{
		id: 'engineering',
		title: 'Engineering',
		colorFrom: 'from-emerald-500',
		colorTo: 'to-lime-500',
		games: [
			{ id: 'bridge-builder', name: 'Bridge Builder', description: 'Construct a bridge to let vehicles pass.', component: 'BridgeBuilder' },
			{ id: 'bridge-simulator', name: 'Bridge Builder Simulator', description: 'Matter.js physics bridge building with levels.', component: 'BridgeBuilderSimulator' },
			{ id: 'tower-stack', name: 'Tower Stack Challenge', description: 'Stack blocks to build a stable tower.', component: 'TowerStackChallenge' },
			{ id: 'catapult-launch', name: 'Catapult Launch Game', description: 'Adjust angle and power to hit targets.', component: 'CatapultLaunchGame' },
		],
	},
	{
		id: 'mathematics',
		title: 'Mathematics',
		colorFrom: 'from-purple-500',
		colorTo: 'to-pink-500',
		games: [
			{ id: 'math-maze', name: 'Math Maze Adventure', description: 'Solve math at checkpoints to open doors.', component: 'MathMazeAdventure' },
			{ id: 'geometry-builder', name: 'Geometry Builder', description: 'Construct shapes and get measurements.', component: 'GeometryBuilder' },
			{ id: 'fraction-quest', name: 'Fraction Quest', description: 'Catch fractions to sum to one.', component: 'FractionQuest' },
			{ id: 'algebra-tycoon', name: 'Algebra Tycoon', description: 'Solve algebra to upgrade your factory.', component: 'AlgebraTycoon' },
			{ id: 'pattern-solver', name: 'Number Pattern Solver', description: 'Pick the missing number with a timer.', component: 'NumberPatternSolver' },
		],
	},
]

export function findCategory(categoryId: string) {
	return stemCategories.find((c) => c.id === categoryId)
}

export function findGame(categoryId: string, gameId: string) {
	const category = findCategory(categoryId)
	return { category, game: category?.games.find((g) => g.id === gameId) }
}



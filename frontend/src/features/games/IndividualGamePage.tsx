import { Link, useParams } from 'react-router-dom'
import GravityGame from '../phaser/GravityGame'
import CodeDebuggingChallenge from '../tech/CodeDebuggingChallenge'
import CircuitBuilderGame from '../tech/CircuitBuilderGame'
import RobotNavigationPuzzle from '../tech/RobotNavigationPuzzle'
import BridgeBuilder from '../engineering/BridgeBuilder'
import TowerStackChallenge from '../engineering/TowerStackChallenge'
import CatapultLaunchGame from '../engineering/CatapultLaunchGame'
import BridgeBuilderSimulator from '../engineering/BridgeBuilderSimulator'
import MathMazeAdventure from '../math/MathMazeAdventure'
import GeometryBuilder from '../math/GeometryBuilder'
import FractionQuest from '../math/FractionQuest'
import AlgebraTycoon from '../math/AlgebraTycoon'
import NumberPatternSolver from '../math/NumberPatternSolver'
import { findGame } from './stemData'

export default function IndividualGamePage() {
	const { categoryId, gameId } = useParams()
	const { category, game } = (categoryId && gameId) ? findGame(categoryId, gameId) : { category: undefined, game: undefined }

	if (!category || !game) {
		return (
			<div className="space-y-4">
				<p className="text-gray-700">Game not found.</p>
				<Link to="/games" className="text-blue-600 hover:underline">Back to STEM Games</Link>
			</div>
		)
	}

	return (
		<div className="space-y-6">
			<nav className="text-sm text-gray-600">
				<Link to="/games" className="hover:underline">STEM</Link>
				<span className="mx-2">/</span>
				<Link to={`/games/${category.id}`} className="hover:underline">{category.title}</Link>
				<span className="mx-2">/</span>
				<span className="text-gray-900">{game.name}</span>
			</nav>
			<div className="flex items-center justify-between">
				<h2 className="text-xl md:text-2xl font-semibold">{game.name}</h2>
				<Link to={`/games/${category.id}`} className="text-blue-600 hover:underline">Back</Link>
			</div>
			<div className="mt-2">
				{game.component === 'GravityGame' && <GravityGame />}
				{game.component === 'CodeDebuggingChallenge' && <CodeDebuggingChallenge />}
				{game.component === 'CircuitBuilderGame' && <CircuitBuilderGame />}
				{game.component === 'RobotNavigationPuzzle' && <RobotNavigationPuzzle />}
				{game.component === 'BridgeBuilder' && <BridgeBuilder />}
				{game.component === 'TowerStackChallenge' && <TowerStackChallenge />}
				{game.component === 'CatapultLaunchGame' && <CatapultLaunchGame />}
				{game.component === 'BridgeBuilderSimulator' && <BridgeBuilderSimulator />}
				{game.component === 'MathMazeAdventure' && <MathMazeAdventure />}
				{game.component === 'GeometryBuilder' && <GeometryBuilder />}
				{game.component === 'FractionQuest' && <FractionQuest />}
				{game.component === 'AlgebraTycoon' && <AlgebraTycoon />}
				{game.component === 'NumberPatternSolver' && <NumberPatternSolver />}
				{!game.component && (
					<div className="p-6 rounded-lg bg-white/80 border border-white/60">Game component not available.</div>
				)}
			</div>
		</div>
	)
}



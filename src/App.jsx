import './index.css'
import GameCards from './components/GameCards';
import NewGameForm from './components/NewGameForm';
import UseCollectionGames from './Hooks/UseCollectionGames';


function App() {

  const {games, AddGame, RemoveGame} = UseCollectionGames();

  return (
    <div className="App">
      <h1>Biblioteca de Jogos</h1>
      <NewGameForm AddGame={AddGame} />
      <div className='games'>
        {games.map((game) => (
          <GameCards
            key={game.id}
            title={game.title}
            cover={game.cover}
            onRemove={() => RemoveGame(game.id)}
          />
        ))}
      </div>
    </div>


  )
}

export default App

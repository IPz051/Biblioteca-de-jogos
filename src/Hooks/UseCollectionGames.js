import { useState } from "react";

export default function UseCollectionGames() {
    
          const [games, setGames] = useState(() => {
            const savedGames = localStorage.getItem('obc-game-lib');
            if (!savedGames) {return [];}
            const parsedGames = JSON.parse(savedGames);
            return parsedGames;
          })
          const AddGame = ({ title, cover }) => {
            const id = Math.floor(Math.random() * 10000); // Id unico para cada jogo
            const newGame = { id, title, cover }; // Cria um novo objeto de jogo
            setGames(state => {
              const newState = [...state, newGame]
              localStorage.setItem('obc-game-lib', JSON.stringify(newState)); // define o novo estado no localStorage
              return newState;
            });
        
          }
          const RemoveGame = (id) => {
            setGames(state => {
              const newState = state.filter((game) => game.id !== id)
              localStorage.setItem('obc-game-lib', JSON.stringify(newState)); // remove o jogo do localStorage
              return newState;
            });
          }
          return {games, AddGame, RemoveGame};
}
    
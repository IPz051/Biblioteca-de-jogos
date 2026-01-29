import PropTypes from 'prop-types';

GameCards.PropTypes = {
    title: PropTypes.string.isRequired,
    cover: PropTypes.string.isRequired,
    onRemove: PropTypes.func.isRequired,
}


export default function GameCards({title,cover,onRemove}) {
    return(
        <div>
            <img src={cover} alt={`Capa do jogo ${title}`} />
            <div>
              <h2>{title}</h2>
              <button onClick={onRemove}>Remover jogo</button>
            </div>
          </div>
    )
}
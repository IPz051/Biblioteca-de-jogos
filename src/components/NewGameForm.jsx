import { useState } from "react";
import PropTypes from "prop-types";
import TextInput from './TextInput'


NewGameForm.propTypes = {
  AddGame: PropTypes.func.isRequired,
};


export default function NewGameForm({ AddGame }) {

      const [title, setTitle] = useState('');
      const [cover, setCover] = useState('');
    


  const handleSubmit = (ev) => {
    ev.preventDefault();
    AddGame({ title, cover });
    setTitle('');
    setCover('');
  }

    return (
        <form onSubmit={handleSubmit}>
            <TextInput id={"title"} label={"Titulo:"} value={title} setValue={setTitle} />
            <TextInput id={"cover"} label={"Capa:"} value={cover} setValue={setCover} />
        <button type='submit' onClick={handleSubmit}>
          Adicionar Jogo
        </button>
      </form>
    )
}
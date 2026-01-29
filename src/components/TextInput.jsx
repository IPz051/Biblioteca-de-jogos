import PropTypes from "prop-types"

TextInput.propTypes = {
  id: PropTypes.string,
  label: PropTypes.string,
  value: PropTypes.string.isRequired,
  setValue: PropTypes.func.isRequired,
};


export default function TextInput({id,label,value,setValue}) {

    return (
           <div>
          <label htmlFor={id}>{label}</label>
          <input
            type="text"
            id={id}
            name={id}
            value={value}
            onChange={(ev) => setValue(ev.target.value)}
          />
        </div>
        
    )
}
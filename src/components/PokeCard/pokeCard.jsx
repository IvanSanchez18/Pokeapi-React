import "./pokeCard.css"

function pokeCard(props) {
    let image = props.image != undefined && props.image != null ? props.image : "./public/pokeball.png";
    let name = props.name != undefined && props.name != null ? props.name : "Nombre";
    let type = props.type != undefined && props.type != null ? props.type : "Tipo";
    let type2 = props.type2 != undefined && props.type2 != null ? props.type2 : "";


    return (
        <div className="PokeContenedor">
            <p className="PokeNombre">{name}</p>
            <div className="PokeImage">
                <img src={image} alt={name} />
            </div>
            <div className={`PokeTipos type-${type.toLowerCase()}`}>
                <p>{type}</p>
                {type2 !== "" && <p>{type2}</p>}
            </div>
        </div>
    )

}

export default pokeCard
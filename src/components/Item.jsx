import propTypes from "prop-types";

function Item({album_famoso, nome_real, mais_famosa, ouvintes_mensais}){
    return(
        <>
            <li>{album_famoso}</li>
            <li>{nome_real}</li>
            <li>{mais_famosa}</li>
            <li>{ouvintes_mensais}</li>
        </>
    )
}
Item.PropTypes={
    album_famoso: propTypes.string,
    ouvintes_mensais: propTypes.string,
    mais_famosa: propTypes.string,
    nome_real: propTypes.string,

}

export default Item;
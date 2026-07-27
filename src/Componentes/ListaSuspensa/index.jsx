export function ListaSuspensa(props) {
    return (
        <>
        <label htmlFor={props.id}>{props.label}</label>
        <select className="campo-lista-suspensa-form" id={props.id} name={props.name} onChange={props.onChange} defaultValue="">
            <option value="" disabled>Selecione uma opção</option>
            {props.temas.map( function (item) {
                return (
                    <option key={item.id} value={item.id}>{item.nome}</option>
                )
            })}
        </select>
        </>
    )
}
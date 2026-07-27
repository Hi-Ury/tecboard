export function InputFormulario(props) {
  return (
    <>
      <label htmlFor={props.id}>{props.label}</label>
      <input type={props.type} id={props.id} name={props.name} placeholder={props.placeholder} className="campo-input-form" />
    </>
  );
}
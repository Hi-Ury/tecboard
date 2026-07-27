import "./card-evento.style.css";

export function CardEvento({ evento }) {
  return (
    <div className="card-evento">
      <img src={evento.capa} alt={evento.titulo} />
      <div className="card-evento-body">
        <p className="tag">{evento.tema.nome}</p>
        <p className="card-evento-data">{evento.data.toLocaleDateString('pt-BR')}</p>
        <h4>{evento.titulo}</h4>
      </div>
    </div>
  );
}

import { Bottom } from "../bottom";
import { InputFormulario } from "../InpuFormulario";
import { ListaSuspensa } from "../ListaSuspensa";
import { TituloFormulario } from "../TituloFormulario";

export function FormularioDeEvento({ temas, aoSubmit }) {
  function aoFormSubmitido(formData) {

    console.log("Formulário enviado", formData);

    const evento = {
      capa: formData.get("capa"),
      tema: temas.find(function (item) {
        return item.id == formData.get("tema");
      }),
      data: new Date(formData.get("data")),
      titulo: formData.get("nome"),
    };

    aoSubmit(evento)
  }

  return (
    <form className="formu-evento" action={aoFormSubmitido}>
      <TituloFormulario>Preencha para criar um evento:</TituloFormulario>
      <div className="campos-Form">
        <fieldset>
          <InputFormulario
            label="Qual o nome do evento?"
            type="text"
            id="nome"
            name="nome"
            placeholder="Summer dev hits"
          />
        </fieldset>
      </div>
      <div className="campos-Form">
        <fieldset>
          <InputFormulario
            label="Data do evento"
            type="date"
            id="data"
            name="data"
            placeholder="XX/XX/XXXX"
          />
        </fieldset>
      </div>
      <div className="campos-Form">
        <fieldset>
          <InputFormulario
            label="Data do evento"
            type="text"
            id="capa"
            name="capa"
            placeholder="htpp://www.exemplo.com/imagem.png"
          />
        </fieldset>
      </div>
      <div className="campos-Form">
        <fieldset>
          <label htmlFor="tema">Tema do evento</label>
          <ListaSuspensa
            id="tema"
            name="tema"
            onChange={(e) => console.log(e.target.value)}
            temas={temas}
          />
        </fieldset>
      </div>
      <div className="acoes">
        <Bottom>Criar Evento</Bottom>
      </div>
    </form>
  );
}

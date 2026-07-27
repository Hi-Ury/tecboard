import { useState } from "react";
import "./App.css";
import { FormularioDeEvento } from "./Componentes/FormularioDeEventos";
import "./Componentes/FormularioDeEventos/formulario-de-eventos.css";
import "./Componentes/TituloFormulario/titulo-formulario.style.css";
import "./Componentes/InpuFormulario/input-formulario.style.css";
import "./Componentes/ListaSuspensa/lista-supensa.style.css";
import { Tema } from "./Componentes/Tema";
import { CardEvento } from "./Componentes/CardEvento";
import { Footer } from "./Componentes/Footer";

function App() {
  const [count, setCount] = useState(0);

  const temas = [
    { id: "0", nome: "Inteligência Artificial" },
    { id: "1", nome: "Front-end" },
    { id: "2", nome: "Backend" },
    { id: "3", nome: "Devops" },
    { id: "4", nome: "Data Science" },
    { id: "5", nome: "Cloud" },
  ];
  
  //primeiro parametro o valor do arrray, segundo valor função que atualza o primeiro
  const [eventos, setEventos] = useState([
    {
      capa: 'https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_1.png',
      tema: temas[1],
      data: new Date(),
      titulo: 'Mulheres no Front',
    },
    {
      capa: 'https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_2.png',
      tema: temas[1],
      data: new Date(),
      titulo: 'Pixel & Code',
    },
    {
      capa: 'https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_3.png',
      tema: temas[2],
      data: new Date(),
      titulo: 'Back-End Masters',
    },
    {
      capa: 'https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_4.png',
      tema: temas[2],
      data: new Date(),
      titulo: 'Code to Core',
    },
    {
      capa: 'https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_5.png',
      tema: temas[2],
      data: new Date(),
      titulo: 'Server Side Summit',
    },
    {
      capa: 'https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_6.png',
      tema: temas[3],
      data: new Date(),
      titulo: 'DevOps Evolution',
    },
    {
      capa: 'https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_7.png',
      tema: temas[0],
      data: new Date(),
      titulo: 'Deep Learning Days',
    },
    {
      capa: 'https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_8.png',
      tema: temas[0],
      data: new Date(),
      titulo: 'IA na palma da mão',
    },
    {
      capa: 'https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_9.png',
      tema: temas[0],
      data: new Date(),
      titulo: 'IA Segura e Acessível',
    },
    {
      capa: 'https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_10.png',
      tema: temas[4],
      data: new Date(),
      titulo: 'Data Pulse',
    },
    {
      capa: 'https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_11.png',
      tema: temas[4],
      data: new Date(),
      titulo: 'Data Revolution',
    },
    {
      capa: 'https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_12.png',
      tema: temas[4],
      data: new Date(),
      titulo: 'Driven by Data',
    },
    {
      capa: 'https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_13.png',
      tema: temas[4],
      data: new Date(),
      titulo: 'SQL Summit',
    },
    {
      capa: 'https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_14.png',
      tema: temas[5],
      data: new Date(),
      titulo: 'SkyTech Summit',
    },
    {
      capa: 'https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_15.png',
      tema: temas[5],
      data: new Date(),
      titulo: 'Mundo Cloud',
    }
  ])

  function adicionarEvento(evento) {
    // eventos.push(evento)
    // console.log(eventos)
    //o array tem que ser atuzalizado pela function, atualizar direto o array não funciona
    setEventos([...eventos, evento])
  }

  return (
    <main>
      <header>
        <img src="./public/logo.png" alt="hero" />
      </header>
      <section className="hero">
        <img src="./public/banner.png" alt="banner" />
      </section>
      <FormularioDeEvento temas={temas} aoSubmit={adicionarEvento} />
      <section className="contaner">
      {temas.map( function (tema) {
        if (!eventos.some(function(evento){
          return evento.tema.id == tema.id
        })) {
          return null
        }
        return (
          <section key={tema.id} className="container-eventos">
            <Tema tema={tema} />

            <div className="eventos">
            {eventos
            .filter(function (evento){
              return evento.tema.id == tema.id
            })
            .map( function(evento, index){
              return <CardEvento evento={evento} key={index} />
            })}
            </div>
          </section>
        );
      })}
      </section>
      <Footer/>
    </main>
  );
}

export default App;

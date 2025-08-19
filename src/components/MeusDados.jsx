import "./MeusDados.css"


export default function MeusDados() {

    let nome = "Pauline Wagner"
    let idade = 29
    let Profissao = "Engenheira"

    let formParagrafo = {
        color:"blue", 
        fontSize: "25px",
        background: "yellow"
    }

    return(
    <>
     <h2>Meus Dados </h2>
     <p style={{color:"red", textAlign: "center"}} >Nome: {nome}</p>
     <p style={formParagrafo}>Idade: {idade} </p>
     <p className="terceiro"> Profissão: {Profissao} </p>
    </> 
    )
}
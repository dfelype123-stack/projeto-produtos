import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Cidade() {
const { nome } = useParams()
const [ clima, setClima] = useState(null)
const [ loanding, setLoandig ] = useState(true)

useEffect( ()=> {
    setLoandig(true)

    const timer = setTimeout ( ()=> {
        const dadosFake = {
            Fortaleza: {temp: 32, condicao: "Céu reluzente"},
            Quixada: {temp: 37, condicao: "Frio"},
            Sobral: {temp: 31, condicao: "quente"}

        }
        setClima(dadosFake[nome] || { temp: "??", condicao: "Desconhecido"})
        setLoandig(false)
        
    }, 1500) 
    return () => clearTimeout(timer) 
}, [nome])



return (
    <div style={ {textAlign: "center"} }>
        <h2> {nome}</h2>
        { loanding ? (
            <p> Consultando o clima nos pargaminhos antigos...</p>

        ) : (
            <div>
                <p>Temperatura: {clima.temp}</p>
                <p>Condicção: {clima.condicao}</p>
            </div>
        )}
    </div>
)
}
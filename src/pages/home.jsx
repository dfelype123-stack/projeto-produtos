import { Link } from "react-router-dom";

export default function Home() {
    const cidades = ["Fortaleza", "Quixada", "Sobral", "Guaramiranga"]

    return (
        <div style={{textAlign: "center"}}>
            <h1>Clima Magico</h1>
            <p>Escolha uma cidade encantada par aver o clima</p>
            <ul styme={{ listStyle: "nome"}}>
                {cidades.map( (cidade) => (
                    <li kay={cidade}>
                        <Link to={`/cidade/${cidade}`}>{cidade}</Link>
                    </li>
                ))}
            </ul>
        </div>
    )
}
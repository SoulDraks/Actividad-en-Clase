const Arrays = [
    {
        Codigo: 1,
        Nombre: "Pepe"
    },
    {
        Codigo: 2,
        Nombre: "Pepe"
    }
]

export const db = Arrays.map(i => {
    return (
        <div className="contenedor" key={i.Codigo}>
            <h1 className="txtCodigo">Codigo={i.Codigo}</h1>
            <h2 className="Nombre">Nombre={i.Nombre}</h2>
        </div>
    )
})

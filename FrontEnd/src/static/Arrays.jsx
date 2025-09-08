import "./Arrays.css"

const Arrays = [
    {    
        Codigo: 1,
        Nombre: "Pantalon camuflado",
        Cantidad: 40,
        Precio: 5000,
        Talla: "40",
        Imagen: "Ropa/1.jpg",
        Descripcion: "Pantalon estilo camuflaje forestal con corte acampanado."
    },
    {
        Codigo: 2,
        Nombre: "Pantalon camuflado",
        Cantidad: 20,
        Precio: 7000,
        Talla: "44",
        Imagen: "Ropa/2.jpg",
        Descripcion: "Pantalon recto con estampado camuflaje forestal."
    },
    {
        Codigo: 3,
        Nombre: "Campera rosa",
        Cantidad: 15,
        Precio: 8000,
        Talla: "M",
        Imagen: "Ropa/3.jpg",
        Descripcion: "Campera entallada de color rosa claro."
    },
    {
        Codigo: 4,
        Nombre: "Jogger gris",
        Cantidad: 20,
        Precio: 7000,
        Talla: "44",
        Imagen: "Ropa/4.jpg",
        Descripcion: "Pantalon jogger de corte oxford con detalles y dobladillos."
    },
    {
        Codigo: 5,
        Nombre: "Pantalon negro",
        Cantidad: 15,
        Precio: 8000,
        Talla: "42",
        Imagen: "Ropa/5.jpg",
        Descripcion: "Pantalon negro con corte amplio y rayas estilo deportivo."
    },
    {
        Codigo: 6,
        Nombre: "Pantalon camuflado",
        Cantidad: 10,
        Precio: 7000,
        Talla: "44",
        Imagen: "Ropa/6.jpg",
        Descripcion: "Pantalon de corte recto con estampado de camuflaje otoñal."
    },
    {
        Codigo: 7,
        Nombre: "Pantalon camuflado claro",
        Cantidad: 8,
        Precio: 9500,
        Talla: "44",
        Imagen: "Ropa/7.jpg",
        Descripcion: "Pantalon de camuflaje en tonos claros con diseño forestal."
    },
    {
        Codigo: 8,
        Nombre: "Buzo camuflado",
        Cantidad: 20,
        Precio: 8000,
        Talla: "L",
        Imagen: "Ropa/8.jpg",
        Descripcion: "Buzo camuflado con capucha, con diseño en tonos grisaceos y marrones."
    },
    {
        Codigo: 9,
        Nombre: "Campera camuflada",
        Cantidad: 10,
        Precio: 9000,
        Talla: "L",
        Imagen: "Ropa/9.jpg",
        Descripcion: "Campera con capucha forrada en piel sintetica, ideal para climas frios."
    },
    {
        Codigo: 10,
        Nombre: "Buzo camuflado",
        Cantidad: 20,
        Precio: 8500,
        Talla: "M",
        Imagen: "Ropa/10.jpg",
        Descripcion: "Buzo camuflado de corte clásico con capucha."
    },
    {
        Codigo: 11,
        Nombre: "Pantalon deportivo gris",
        Cantidad: 30,
        Precio: 9800,
        Talla: "44",
        Imagen: "Ropa/11.jpg",
        Descripcion: "Pantalon deportivo gris claro con líneas blancas a los costados."
    },
    {
        Codigo: 12,
        Nombre: "Jardinero camuflado",
        Cantidad: 20,
        Precio: 8500,
        Talla: "L",
        Imagen: "Ropa/12.jpg",
        Descripcion: "Jardinero camuflado de invierno con diseño de camuflaje."
    },
    {
        Codigo: 13,
        Nombre: "Pantalon estilo graffiti",
        Cantidad: 30,
        Precio: 9000,
        Talla: "44",
        Imagen: "Ropa/13.jpg",
        Descripcion: "Pantalón con estampado tipo graffiti en tonos grises y negros."
    },
    {
        Codigo: 14,
        Nombre: "Jeans azul",
        Cantidad: 40,
        Precio: 8500,
        Talla: "46",
        Imagen: "Ropa/14.jpg",
        Descripcion: "Pantalon Jeans azul con estampado de la marca."
    },
    {
        Codigo: 15,
        Nombre: "Gorra camuflada",
        Cantidad: 45,
        Precio: 3000,
        Talla: "Ajustable",
        Imagen: "Ropa/15.jpg",
        Descripcion: "Gorra camuflada con estilo forestal."
    }
]

export const db = Arrays.map(i => {
    return (
        <div className="Prenda" key={i.Codigo}>
            <img src={i.Imagen} alt={i.Nombre} />
            <h3>{i.Nombre}</h3>
            <p>{i.Descripcion}</p>
            <p><strong>{i.Precio}</strong></p>
        </div>
    )
})
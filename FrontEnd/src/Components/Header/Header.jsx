// ---> Atajo 1° rfec + Enter

import './Header.css';  // --->Importamos la Hoja de Estilos
import LogoTipo from '../../assets/Logo/logo.png';


function Header() {
    return (
        <>
            <header className="encabezado">
                <img src={LogoTipo} alt="" title='Logo' />
                <nav className="menu">
                    <a href="">Nosotros</a>
                    <a href="">Productos</a>
                    <a href="">Contactos</a>
                </nav>
            </header>
        </>
    )
}

export default Header
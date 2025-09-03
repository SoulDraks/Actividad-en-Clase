import './Footer.css';
import Instagram from '../../assets/Footer/instagram.png';
import Whatsapp from '../../assets/Footer/wht.png';
import Github from '../../assets/Footer/github.png';
import Linkedin from '../../assets/Footer/in.png';

function Footer() {
    return (
        <>
            <footer className="pie">
                <img src={Instagram} alt="" title="Instagram" />
                <img src={Whatsapp} alt="" title="Whatsapp" />
                <img src={Github} alt="" title="Github" />
                <img src={Linkedin} alt="" title="Linkedin" />
            </footer>
        </>
    )
}

export default Footer
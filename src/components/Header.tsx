import './Header.css';
import { useNavigate } from 'react-router-dom';

function Header(){
    const navigate = useNavigate();
    
    const handleClick=()=>{
        navigate('/contact');
    }
    return(
        <>
        <header className="Navbar">
            <nav className='nav-links'>
                <div className='company-name'>Ideal It Techno</div>
                <ul>
                    <li>Company</li>
                    <li>Services</li>
                    <li>Hire Developers</li>
                    <li>Industries</li>
                    <li>Our Work</li>
                    <li>Resources</li>
                    <li>AI Solutions</li>
                </ul>
                <div className='contact'>
                    <button onClick={handleClick} className='contact-btn'>Contact Us</button>
                </div>
            </nav>
        </header>
        </>
    )
}
export default Header;
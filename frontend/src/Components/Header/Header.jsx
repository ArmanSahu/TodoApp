import { Link } from 'react-router-dom'
import './Header.css'

export const Header = () => {
    return <div className="headerContainer">

        <Logo />
        <NavBar />

    </div>
} 

const Logo = () => {
    return <div className='logoContainer'>
        <Link style={{textDecoration:"none"}}><p>TodoFy</p></Link>
    </div>
}
const NavBar = () => {
    return <div className='navbarContainer'>
        <div className='navigationLinks'>
            <Link>Home</Link>
            <Link>Features</Link>
            <Link>About</Link>
        </div>
        <div className='auth'>
            <Link>Login</Link>
            <button>Sign Up</button>
        </div>
    </div>
}
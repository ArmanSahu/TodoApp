import './hero.css';
import heroImage from "../../Images/Img.png";
import { Link } from 'react-router-dom';
export const Hero = () => {
  return <div className='heroContainer'>
    <Content />
    <Image />
  </div>
}

const Content = () => {
  return <div className='contenContainer'>
   <div className='innerContainer'>
    <h1>Organize your </h1>
    <h1>work & life,finally.</h1>
    <br />
    <p>Increase your productivity with a simple,</p>
    <p>effective,and easy-to-use todo application</p>
    <br />
    <button>Get Started-It's Free</button>
     <br />
     <br />
    <Link style={{textDecoration:"none"}}><p>View on GitHub</p></Link>
   </div>
  </div>
}

const Image = () => {
  return <div className='imageContainer'>
    <img src={heroImage} />
  </div>
}
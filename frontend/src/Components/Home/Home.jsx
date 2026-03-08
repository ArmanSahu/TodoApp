import { Description } from '../Description/Description';
import { Hero } from '../Hero/Hero';
import './Home.css';

export const Home = () => {
    return (
      <div className='homeContainer'>

        <Hero />
        <Description />

      </div>
    )
}
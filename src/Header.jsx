import './index.css';
import ChefHat from './assets/CHEFHAT.png';

export default function Header() {
   

    return (
        <header>
            <img src={ChefHat} alt="chefhat" width="44" height="40"  />
            <h4>Chef Claude</h4>
        </header>
    );
}

import logo from '../../assets/logo.png';
import coin from '../../assets/coin.png';
import PropTypes from 'prop-types';


const Navbar = ({coinAmount}) => {
    return (
        <nav className='flex justify-between items-center max-w-7xl mx-auto mb-6 sticky top-0 bg-white z-20'>
            <div>
                <img src={logo} alt="" />
            </div>
            <ul className='flex gap-12 items-center'>
                <li><a href="">Home</a></li>
                <li><a href="">Fixture</a></li>
                <li><a href="">Teams</a></li>
                <li><a href="">Schedules</a></li>
                <li className="flex gap-2 items-center border py-4 px-5 rounded-xl">
                    <span className='font-semibold'>{coinAmount} Coin </span><img src={coin} className='w-5 h-5' alt="" />
                </li>
            </ul>
            
        </nav>
    );
};

Navbar.propTypes = {
    coinAmount: PropTypes.number
}

export default Navbar;
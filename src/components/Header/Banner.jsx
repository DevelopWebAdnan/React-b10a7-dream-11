import banner_main from '../../assets/banner-main.png';
import PropTypes from 'prop-types';


const Banner = ({handleIncreaseCoinAmount}) => {
    return (
        <div className="bg-banner-shadow bg-black bg-no-repeat text-center py-16 px-44 rounded-3xl bg-cover max-w-7xl mx-auto mb-20">
            <img src={banner_main} className='mx-auto mb-6 w-64' alt="" />
            <h1 className="font-bold text-4xl text-white mb-4">Assemble Your Ultimate Dream 11 Cricket Team</h1>
            <p className="inter-medium text-2xl text-white">Beyond Boundaries Beyond Limits</p>
            <button onClick={handleIncreaseCoinAmount} className="font-bold px-5 py-4 rounded-xl bg-btn_bpl_dream_11 mt-6">Claim Free Credit</button>
        </div>
    );
};

Banner.propTypes = {
    handleIncreaseCoinAmount: PropTypes.func
}

export default Banner;
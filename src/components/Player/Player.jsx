import PropTypes from 'prop-types';


const Player = ({player, handleSelectedPlayer, showWarningToast, showInfoToast, showSuccessToast, showToastMessage}) => {
    const {name, image, country, role, batting_bowling_type, bidding_price} = player;
    
    return (
        <div className='border p-6 rounded-2xl'>
            <figure className="h-60 mb-6">
                <img className='w-full h-full rounded-2xl object-cover' src={image} alt="" />
            </figure>
            <h2 className="font-semibold text-xl">{name}</h2>
            <div className="flex justify-between items-center border-b pb-4 my-4">
                <p>{country}</p>
                <p className="px-4 py-2 rounded-lg bg-gray-100">{role}</p>
            </div>
                <p className='font-bold'>Rating</p>
            <div className="flex justify-between items-center my-4">
                <p className='font-semibold'>{batting_bowling_type}</p>
                <p>{batting_bowling_type}</p>
            </div>
            <div className="flex justify-between items-center">
                <p className='font-semibold'>Price: ${bidding_price}</p>
                <button onClick={() => handleSelectedPlayer(player, bidding_price, showWarningToast, showInfoToast, showSuccessToast, showToastMessage)} className="px-4 py-2 rounded-lg border border-gray-300">Choose Player</button>
            </div>
        </div>
    );
};

Player.propTypes = {
    player: PropTypes.object.isRequired,
    handleSelectedPlayer: PropTypes.func,
    showWarningToast: PropTypes.func,
    showInfoToast: PropTypes.func,
    showSuccessToast: PropTypes.func,
    showToastMessage: PropTypes.func
}

export default Player;
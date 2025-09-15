import PropTypes from 'prop-types';
import { RiDeleteBinLine } from 'react-icons/ri';


const SelectedPlayer = ({selectedPlayer, handleDelete}) => {
    const {player_id, image, name, batting_bowling_type} = selectedPlayer;

    return (
        <div className='border p-6 rounded-2xl flex justify-between items-center mb-6'>
            <div className='flex items-center'>
                <figure className="h-20 w-20">
                    <img className='w-full h-full rounded-2xl object-cover' src={image} alt="" />
                </figure>
                <div className="ml-6">
                    <h2 className="font-semibold text-2xl mb-3">{name}</h2>
                    <p>{batting_bowling_type}</p>
                </div>
            </div>
                <button onClick={() => handleDelete(player_id)} className='text-2xl text-red-400'><RiDeleteBinLine></RiDeleteBinLine></button>
        </div>
    );
};

SelectedPlayer.propTypes = {
    selectedPlayer: PropTypes.object,
    handleDelete: PropTypes.func
}

export default SelectedPlayer;
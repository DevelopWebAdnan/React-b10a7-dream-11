import PropTypes from "prop-types";
import SelectedPlayer from "../SelectedPlayer/SelectedPlayer";


const SelectedPlayers = ({selectedPlayers, handleDelete, handleIsActiveState}) => {
    
    return (
        <div>
            <h2 className="font-bold text-xl">{`(${selectedPlayers.length}/6)`}</h2>
            
                {
                    selectedPlayers.map(selectedPlayer => <SelectedPlayer 
                        key={selectedPlayer.player_id}
                        handleDelete={handleDelete}
                        selectedPlayer={selectedPlayer}>

                        </SelectedPlayer>)
                }

                    <button onClick={() => handleIsActiveState("available")} className="font-bold px-5 py-4 rounded-2xl bg-btn_bpl_dream_11 mt-12">Add More Player</button>
        </div>
    );
};

SelectedPlayers.propTypes = {
    selectedPlayers: PropTypes.array,
    handleDelete: PropTypes.func,
    handleIsActiveState: PropTypes.func
}

export default SelectedPlayers;
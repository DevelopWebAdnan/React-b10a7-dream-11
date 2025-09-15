import { useState } from 'react';
import Players from '../Players/Players';
import './PlayerContainer.css';
import SelectedPlayers from '../SelectedPlayers/SelectedPlayers';
import PropTypes from 'prop-types';


const PlayerContainer = ({handleIsActiveState, isActive, handleDecreaseCoinAmount, coinAmount, showWarningToast, showInfoToast, showSuccessToast, showToastMessage}) => {

    const [selectedPlayers, setSelectedPlayers] = useState([]);

    const handleSelectedPlayer = (player) => {

        const isExist = selectedPlayers.find((p) => p.player_id == player.player_id);

        if(selectedPlayers.length > 5){
            return showWarningToast();

        }else if(isExist) {
            return showInfoToast();

        }else if(coinAmount >= player.bidding_price){
            showSuccessToast(player);

            handleDecreaseCoinAmount(player.bidding_price)
            const newSelectedPlayers = [...selectedPlayers, player];
            setSelectedPlayers(newSelectedPlayers);

        }else {    
            showToastMessage();
        }        
    }
    
    const handleDelete = player_id => {
        // console.log("removing player", player_id);
        const remainingSelectedPlayers = selectedPlayers.filter(selectedPlayer => selectedPlayer.player_id != player_id);
        setSelectedPlayers(remainingSelectedPlayers);
    }

    return (
        <div className="max-w-7xl mx-auto">
            
            <div className="flex justify-between items-center mb-8">
                <h2 className="font-bold text-xl">{`${isActive.available?"Available Players":"Selected Player "}`}</h2>
                <div>
                    <button onClick={() => handleIsActiveState("available")} className={`${isActive.available?" btn-available active":"btn-available"}`}>Available</button>
                    <button onClick={() => handleIsActiveState("selected")} className={`${isActive.available?" btn-selected":"active btn-selected"}`}>{`Selected (${selectedPlayers.length})`}</button>
                </div>
            </div>
            {isActive.available?<Players showWarningToast={showWarningToast} showInfoToast={showInfoToast} showSuccessToast={showSuccessToast} showToastMessage={showToastMessage} handleSelectedPlayer={handleSelectedPlayer}></Players>:
            <SelectedPlayers handleDelete={handleDelete} isActive={isActive} handleIsActiveState={handleIsActiveState} selectedPlayers={selectedPlayers}></SelectedPlayers>}
        </div>
    );
};

PlayerContainer.propTypes = {
    handleIsActiveState: PropTypes.func,
    isActive: PropTypes.object,
    handleDecreaseCoinAmount: PropTypes.func,
    coinAmount: PropTypes.number,
    showWarningToast: PropTypes.func,
    showInfoToast: PropTypes.func,
    showSuccessToast: PropTypes.func,
    showToastMessage: PropTypes.func
}

export default PlayerContainer;
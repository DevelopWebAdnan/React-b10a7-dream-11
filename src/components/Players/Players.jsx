import { useEffect } from "react";
import { useState } from "react";
import Player from "../Player/Player";
import PropTypes from "prop-types";


const Players = ({handleSelectedPlayer, showWarningToast, showInfoToast, showSuccessToast, showToastMessage}) => {
    const [players, setPlayers] = useState([]);

    useEffect( () => {
        fetch('players.json')
        .then(res => res.json())
        .then(data => setPlayers(data))
    }, [])
    
    return (
        <div className="max-w-7xl mx-auto">
            
            <div className="grid grid-cols-3 gap-6">
                {
                players.map(player => <Player key={player.player_id} player={player} showWarningToast={showWarningToast} showInfoToast={showInfoToast} showSuccessToast={showSuccessToast} showToastMessage={showToastMessage} handleSelectedPlayer={handleSelectedPlayer}></Player>)
                }
            </div>
        </div>
    );
};

Players.propTypes = {
    handleSelectedPlayer: PropTypes.func,
    showWarningToast: PropTypes.func,
    showInfoToast: PropTypes.func,
    showSuccessToast: PropTypes.func,
    showToastMessage: PropTypes.func
}

export default Players;
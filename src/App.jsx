import { useEffect, useState } from 'react';
import './App.css'
import Banner from './components/Header/Banner';
import Navbar from './components/Header/Navbar';
import PlayerContainer from './components/PlayerContainer/PlayerContainer';
import Newsletter from './components/Newsletter/Newsletter';
import Footer from './components/Footer/Footer';
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';


function App() {

  useEffect(() => {
    document.title = 'React-b10a7-bpl_dream_11';
  }, []);

  const showSuccessToast = (player) => {
    toast.success(`Congrats !! ${player.name} is now in your squad.`, {
      position: "top-center",
    });
  };

  const showWarningToast = () => {
    toast.warning("You have already selected the maximum amount of players.", {
      position: "bottom-left",
    });
  };

  const showInfoToast = () => {
    toast.info("This player is already selected.", {
      position: "bottom-center",
    });
  };

  const showToastMessage = () => {
    toast("You need more coins to select this player.", {
      position: "top-right",
    });
  };

  const [isActive, setIsActive] = useState({
    available: true,
    status: "available"
  })

  const [coinAmount, setCoinAmount] = useState(0);

  const handleIsActiveState = (status) => {
    if(status == "available") {
      setIsActive({
        available: true,
        status: "available"
      })
    }
    else {
      setIsActive({
        available: false,
        status: "selected"
      })
    }
  }

  const handleIncreaseCoinAmount = () => {
    const newCoinAmount = coinAmount + 1000000;
    setCoinAmount(newCoinAmount);
  }

  const handleDecreaseCoinAmount = bidding_price => {
    const deductBiddingPrice = coinAmount - bidding_price;
    setCoinAmount(deductBiddingPrice);
  }
  
  return (
    <>
    <ToastContainer></ToastContainer>

      <Navbar coinAmount={coinAmount}></Navbar>

      <Banner handleIncreaseCoinAmount={handleIncreaseCoinAmount}></Banner>

      <PlayerContainer isActive={isActive} showWarningToast={showWarningToast} showInfoToast={showInfoToast} showSuccessToast={showSuccessToast} showToastMessage={showToastMessage} handleIsActiveState={handleIsActiveState} handleDecreaseCoinAmount={handleDecreaseCoinAmount} coinAmount={coinAmount}></PlayerContainer>
      
      <Newsletter></Newsletter>
      
      <Footer></Footer>
    </>
  );
};

export default App

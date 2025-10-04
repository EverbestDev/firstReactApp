import React from 'react';
import profilePic from './assets/wire.png';
function Card(){
    const subsriber = "906";
    const likes = "9234";
    const shares = "123";
    return (
        <div className="section">
            <div className="card">
                <img src={profilePic} alt="profile" className="cardPic"/>
                <h2 className="cardTag">Abidemi</h2>
                <p className="cardSubTag">I aspire to be a Fullstck developer and designer</p>
                <div className='btn'>
                    <button onClick = {() => alert(`Congratulations! You have ${likes} Likes so far`)}>Likes</button>
                    <button onClick = {() => alert(`Congratulations! You have ${subsriber} Likes so far`)}>Subs</button>
                    <button onClick = {() => alert(`Congratulations! You have ${shares} Likes so far`)}>Shares</button>
                </div> 
            </div>
        </div>
    );
}

export default Card;
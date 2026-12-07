import React, { useState } from 'react';

const Country = ({country, handleCountry}) => {
    console.log(country);
    const [visited,setVisited]=useState(false);
    const handleVisited = ()=>{
        if(visited === true){
            setVisited(false);
        }
        else{
            setVisited(true);
        }
        handleCountry(country)
    }
    return (
        <div>
            <div className={`country ${visited && 'bg'}`}>
                <h2>Name : {country.name}</h2>
                <img className='img' src={country.flags.png} alt="" />
                <p>independent : {country.independent ? "Free" : "Not Free"}</p>
                <p>NativeName : {country.nativeName}</p>
                <p> Region : {country.region}</p>
                <button onClick={handleVisited}>{visited ? "Visited" : "No Visited"}</button>
            </div>
        </div>
    );
};

export default Country;
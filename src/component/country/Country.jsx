import React from 'react';

const Country = ({country}) => {
    console.log(country);
    return (
        <div>
            <div className='country'>
                <h2>Name : {country.name}</h2>
                <img className='img' src={country.flags.png} alt="" />
                <p>independent : {country.independent ? "Free" : "Not Free"}</p>
                <p>NativeName : {country.nativeName}</p>
                <p> Region : {country.region}</p>
                <button>Visited</button>
            </div>
        </div>
    );
};

export default Country;
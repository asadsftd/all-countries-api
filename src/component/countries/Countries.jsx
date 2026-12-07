import React, { use, useState } from 'react';
import Country from '../country/Country';
const Countries = ({countriesPromise}) => {
    const countries = use(countriesPromise);
    const [visitedCountry, setVisitedCountry]=useState([]);
    const handleCountry = (country)=>{
        console.log("Visited Country", country);
        const newCountry = [...visitedCountry, country];
        setVisitedCountry(newCountry);
    }
    return (
        <div>
            <div>
                <h1>Total Countries Length : {countries.length}</h1>
                <h2>Visited Country Counted : {visitedCountry.length}</h2>
               
            </div>
            <div className='countries'>
                {
                    countries.map(country=><Country
                        handleCountry={handleCountry}
                        key={country.name}
                        country={country}></Country>)
                }
            </div>
            
        </div>
    );
};

export default Countries;
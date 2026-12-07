import React, { use } from 'react';
import Country from '../country/Country';
const Countries = ({countriesPromise}) => {
    const countries = use(countriesPromise);
    return (
        <div>
            <div>
                <h1>Total Countries Length : {countries.length}</h1>
            </div>
            <div className='countries'>
                {
                    countries.map(country=><Country country={country}></Country>)
                }
            </div>
        </div>
    );
};

export default Countries;
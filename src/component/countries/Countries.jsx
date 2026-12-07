import React, { use } from 'react';

const Countries = ({countriesPromise}) => {
    const countries = use(countriesPromise);
    return (
        <div>
            <div>
                <h1>Total Countries Length : {countries.length}</h1>
            </div>
        </div>
    );
};

export default Countries;
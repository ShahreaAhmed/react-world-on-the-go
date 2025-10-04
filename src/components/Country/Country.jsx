import React, { useState } from 'react';
import './Country.css'

const Country = ({ country, handleVisitedCountries, handleVisitedFlag }) => {
    const [visited, setVisited] = useState(false);
    // console.log(country.area.area);

    const handleVisited = () => {
        // 1st system/basic system
        //    if(visited){
        //     setVisited(false)
        //    }
        //    else{
        //     setVisited(true)
        //    }
        // 2nd system
        // setVisited(visited ? false : true)
        //3rd system
        setVisited(!visited)
        handleVisitedCountries(country);
    }

    return (
        // <div className={`country ${visited ? 'country-visited' : 'country-not-visited'}`}>
        <div className={`country ${visited && 'country-visited'}`}>
            <img src={country?.flags?.flags?.png} alt={country.flags.flags.alt} />
            <h3>Name: {country.name.common}</h3>
            <p>Population: {country.population.population}</p>
            <p>Capital: {country.capital.
                capital[0]}</p>
            <p>Continents:  {country.continents.continents}</p>
            <p>Language: {Object.values(country.languages.languages).join(", ")}</p>
            <p>Area: {country.area.area} {country.area.area > 312679 ? 'Big Country' : 'Small Country'}</p>
            <button onClick={handleVisited}>{visited ? "visited" : "Not Visited"}</button>
            <button onClick={() =>{handleVisitedFlag(country?.flags?.flags?.png)}}>Add Visited Flag</button>
        </div>
    );
};

export default Country;
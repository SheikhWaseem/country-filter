
import React, { useState } from 'react'
import Country from './assets/Components/Country'
import Search from './assets/Components/Search'
import './App.css';
import { countries } from './assets/Components/Response';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredCountries, setFilteredCountries] = useState(countries);

  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);

    const filtered = countries.filter(country =>
      country.toLowerCase().includes(term)
    );
    setFilteredCountries(filtered);
  };

  return (
    <div className="App">
      <h1>Country Filter</h1>
      <Search onSearchChange={handleSearch} searchTerm={searchTerm} />
      <Country filteredCountries={filteredCountries} listHeight={300} itemSize={30} width={300} />
    </div>
  );
}

export default App;
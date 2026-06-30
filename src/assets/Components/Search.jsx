// import React from 'react'

// const Search = ({ onSearchChange, searchTerm }) => {
//   return (
//     <div className='search-bar'>
//       <input type="text" value={searchTerm} onChange={onSearchChange} placeholder="Search for a country..." />
//     </div>
//   )
// }

// export default Search

import React from 'react';

const Search = ({ onSearchChange, searchTerm }) => {
  return (
    <div className="search-bar">
    <input
      type="text"
      placeholder="Search for a country..."
      value={searchTerm}
      onChange={onSearchChange}
      className="search-input"
    />
    </div>
  );
};

export default Search;
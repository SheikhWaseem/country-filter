import React from 'react';
import { FixedSizeList } from "react-window";


const CountryList = ({ filteredCountries, listHeight = 300, itemSize = 30, listWidth = 300 }) => {
  const Item = ({ index, style }) => (
    <div
      style={style}
      className="country-item"
    >
      {filteredCountries[index]}
    </div>
  );

  return (
    <div className="country-list-container" style={{ height: listHeight }}> 
      {filteredCountries.length > 0 ? (
        <FixedSizeList
          height={listHeight}
          width={listWidth}
          itemCount={filteredCountries.length}
          itemSize={itemSize}
          itemData={filteredCountries} // Pass data to Item via context if needed, but here it's direct
        >
          {Item}
        </FixedSizeList>
      ) : (
        <p>No countries found.</p>
      )}
    </div>
  );
};

export default CountryList;
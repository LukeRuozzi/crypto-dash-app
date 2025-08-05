import React from 'react';

const SortSelector = ({sortBy, onSortChange}) => {
    return (
        <div className="controls">
            <label htmlFor="sort">Sort by:</label>
            <select 
                value={sortBy} 
                id="sort"
                onChange={(e) => onSortChange(e.target.value)}
            >
                <option value="market_cap_desc">Market Cap (High to low)</option>
                <option value="market_cap_asc">Market Cap (Low to high)</option>
                <option value="price_desc">Price (High to low)</option>
                <option value="price_asc">Price (Low to high)</option>
                <option value="change_desc">24h Change (High to low)</option>
                <option value="change_asc">24h Change (Low to high)</option>
            </select>
        </div>
    );
};

export default SortSelector;
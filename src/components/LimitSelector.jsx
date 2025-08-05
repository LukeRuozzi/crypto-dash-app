import React from 'react';

const LimitSelector = ({limit, onLimitChange}) => {
    return (
        <div className="controls">
            <label htmlFor="limit">Show:</label>
            <select
                value={limit}
                id="limit"
                onChange={(e) => onLimitChange(+e.target.value)}
            >
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="20">20</option>
            </select>
        </div>
    );
};

export default LimitSelector;
import type { SearchBarProps } from '../types/types.ts';
import type { Units } from '../../types/types.ts';
import type { SubmitEvent } from 'react';

export function SearchBar({
  searchValue,
  setSearchValue,
  unitsValue,
  setUnits,
  onSearch,
}: SearchBarProps) {
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedSearch = searchValue.trim();
    onSearch(trimmedSearch, unitsValue);
  }
  return (
    <form onSubmit={(event) => handleSubmit(event)}>
      <label htmlFor="citySearch">Enter city name</label>
      <input
        id="citySearch"
        placeholder="New-York"
        value={searchValue}
        onChange={(event) => setSearchValue(event.target.value)}
      />
      <button>Search</button>
      <label htmlFor="unitSelect">Choose temperature unit</label>
      <select
        id="unitSelect"
        value={unitsValue}
        onChange={(event) => setUnits(event.target.value as Units)}
      >
        <option value="metric">metric</option>
        <option value="imperial">imperial</option>
      </select>
    </form>
  );
}

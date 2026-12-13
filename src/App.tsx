/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
import { SearchBar } from './SearchBar/components/SearchBar.tsx';
import { useState } from 'react';
import type { Units } from './types/types.ts';

// export interface SavedLocation {
//     id: string;
//     name: string;
//     latitude: number;
//     longitude: number;
//     units: Units; // per-location, chosen at search time
//     weather?: { tempC: number; code: number; fetchedAt: number }; // cached result
//     status: Status; // per-item fetch lifecycle
//     error?: string;
// }

export function App() {
  const [city, setCity] = useState('');
  const [tempUnit, setTempUnit] = useState<Units>('metric');
  const handleSearch = (city: string, units: Units): void => {
    console.log(city, units);
  };
  return (
    <main>
      <h1>Weather Dashboard — start here</h1>
      <SearchBar
        searchValue={city}
        setSearchValue={setCity}
        unitsValue={tempUnit}
        setUnits={setTempUnit}
        onSearch={handleSearch}
      />
    </main>
  );
}

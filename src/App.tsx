/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
import { SearchBar } from './SearchBar/components/SearchBar.tsx';
import { useState, useEffect } from 'react';
import type { Units } from './types/types.ts';

export function App() {
  const [city, setCity] = useState('');
  const [sentCity, setSentCity] = useState('');
  const [tempUnit, setTempUnit] = useState<Units>('metric');
  const [sentTempUnit, setSentTempUnit] = useState<Units>('metric');
  const handleSearch = (search: string, units: Units): void => {
    setSentCity(search);
    setSentTempUnit(units);
  };
  useEffect(() => {
    if (sentCity.length === 0) return;
    console.log(sentCity, sentTempUnit);
  }, [sentCity, sentTempUnit]);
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

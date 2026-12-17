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
import type { SearchResult, Units, SearchResponse } from './types/types.ts';
import { WeatherCard } from './WeatherCard/components/WeatherCard.tsx';

export function App() {
  const [city, setCity] = useState('');
  const [sentCity, setSentCity] = useState('');
  const [tempUnit, setTempUnit] = useState<Units>('metric');
  const [sentTempUnit, setSentTempUnit] = useState<Units>('metric');
  const [searchResult, setSearchResult] = useState<SearchResult>({
    status: 'idle',
    units: 'metric',
  });
  const handleSearch = (search: string, units: Units): void => {
    setSentCity(search);
    setSentTempUnit(units);
  };

  useEffect(() => {
    if (sentCity.length === 0) return;
    const controller = new AbortController();

    async function loadCity() {
      setSearchResult({ status: 'loading', units: 'metric' });
      try {
        const response = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(sentCity)}&count=10`,
          { signal: controller.signal },
        );
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const data: SearchResponse = await response.json();
        if (!data.results || data.results?.length === 0) {
          setSearchResult({ status: 'error', units: 'metric', error: 'City not found' });
          return;
        }
        setSearchResult({ status: 'success', units: 'metric' });
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') {
          return;
        }
        setSearchResult({ status: 'error', error: 'Could not load the city', units: 'metric' });
      }
    }
    loadCity();

    return () => controller.abort();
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
      <WeatherCard cardInfo={searchResult} />
    </main>
  );
}

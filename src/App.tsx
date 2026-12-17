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
import type { SearchResult, Units, SearchResponse, ForecastResponse } from './types/types.ts';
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
      setSearchResult({ status: 'loading', units: sentTempUnit });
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
          setSearchResult({ status: 'error', units: sentTempUnit, error: 'City not found' });
          return;
        }
        let best = data.results[0];
        for (const cityResult of data.results) {
          if ((cityResult.population ?? 0) > (best.population ?? 0)) {
            best = cityResult;
          }
        }

        const weatherResponse = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${best.latitude}&longitude=${best.longitude}&current=temperature_2m,weather_code${sentTempUnit === 'imperial' ? '&temperature_unit=fahrenheit' : ''}`,
          { signal: controller.signal },
        );
        if (!weatherResponse.ok) {
          throw new Error(`HTTP ${weatherResponse.status}`);
        }
        const forecast: ForecastResponse = await weatherResponse.json();

        setSearchResult({
          status: 'success',
          units: sentTempUnit,
          name: best.name,
          latitude: best.latitude,
          longitude: best.longitude,
          weather: {
            tempC: forecast.current.temperature_2m,
            code: forecast.current.weather_code,
            fetchedAt: Date.now(),
          },
        });
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') {
          return;
        }
        setSearchResult({ status: 'error', error: 'Could not load the city', units: sentTempUnit });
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

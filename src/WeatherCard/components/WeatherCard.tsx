import type { WeatherCardProps } from '../types/types.ts';

export function WeatherCard({ cardInfo }: WeatherCardProps) {
  return (
    <section className="weather-card">
      {cardInfo.status === 'error' && <article role="alert">{cardInfo.error}</article>}
      {cardInfo.status === 'idle' && <article>Type name of city</article>}
      {cardInfo.status === 'loading' && <article>Loading…</article>}
      {cardInfo.status === 'success' && (
        <article>
          {cardInfo.name} {cardInfo.weather?.tempC} {cardInfo.units === 'metric' ? '°C' : '°F'}
        </article>
      )}
    </section>
  );
}

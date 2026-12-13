import type { Units } from '../../types/types.ts';

export interface SearchBarProps {
  searchValue: string;
  setSearchValue: (value: string) => void;
  unitsValue: Units;
  setUnits: (value: Units) => void;
  onSearch: (city: string, unit: Units) => void;
}

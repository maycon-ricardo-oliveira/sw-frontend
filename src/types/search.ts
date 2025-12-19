

export type SearchType = 'people' | 'movie';

export interface BaseResult {
  id: string;
  type: SearchType;
}

export interface PeopleResult extends BaseResult {
  type: 'people';
  name: string;
}

export interface MovieResult extends BaseResult {
  type: 'movie';
  title: string;
  release_date?: string;
}

export interface PeopleDetails {
  id: string;
  name: string;
  gender: string;
  birth_year: string;
}

export interface MovieDetails {
  id: string;
  title: string;
  release_date: string;
  director: string;
}

export type SearchResult = PeopleResult | MovieResult;

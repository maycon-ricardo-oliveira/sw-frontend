export interface Movie {
  id: string;
  title: string;
}

export interface People {
  id: string;
  name: string;
}

export interface RelatedMovie {
  id: string;
  title: string;
  url: string;
}

export interface RelatedPeople {
  id: string;
  name: string;
  url: string;
}

export interface MovieDetails {
  id: string;
  title: string;
  episodeId: number;
  director: string;
  producer: string;
  releaseDate: string;
  openingCrawl: string;
  characters: RelatedPeople[];
}

export interface PeopleDetails {
  id: string;
  name: string;
  gender: string;
  eyeColor: string;
  hairColor: string;
  height: string;
  mass: string;
  birthYear: string;
  movies: RelatedMovie[];
}

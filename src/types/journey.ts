export interface JourneyCity {
  name: string;
  description: string;
  date?: string;
  imageUrl?: string;
}

export interface JourneyMilestone {
  title: string;
  description: string;
  icon?: string;
}

export interface JourneyState {
  uf: string;
  stateName: string;
  summary: string;
  cities: JourneyCity[];
  milestones: JourneyMilestone[];
  mainImageUrl?: string;
}

export interface JourneyConfig {
  storiesCount: string;
  citiesVisited: string;
  statesVisited: string;
  travelerName: string;
  projectName: string;
  headline: string;
  subtitle: string;
  instagramUrl: string;
  supportPix?: string;
  currentStateUf?: string;
}
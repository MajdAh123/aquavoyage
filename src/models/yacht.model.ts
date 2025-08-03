
export interface YachtModel {
    id: number;
    name: string;
    slug: string;
    description: string;
    shore_desc: string;
    location: string;
    lat: number;
    lon: number;
    rate: number;
    crew:number;
    images: string[]; // List of image URLs
    size: number;
    max_guests: number;
    price_per_day: number;
    length: string;
    type_yacht: string[];
    attractions_yacht: string[];
    features_yacht: string[];
    recreation_yacht: string[];
  }
  
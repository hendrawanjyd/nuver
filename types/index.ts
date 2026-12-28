export interface NavItem {
  label: string;
  href: string;
}

export interface CarSpecs {
  segment: string;
  bodyType: string;
  transmission: string;
  topSpeed: string;
  power: string;
  seats: string;
}

export interface CarModel {
  id: string;
  name: string;
  brand: string;
  tagline: string;
  image: string;
  href: string;
  price?: string;
  specs?: CarSpecs;
}
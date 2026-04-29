export interface Painting {
    id: string;
    title: string;
    artist: string;
    year: number;
    imageURL: string;
    categories: Category[];
}

export interface Category {
    id: string;
    name: string;
    element?: Element[];
    subcategories?: Category[];
}

export interface Element {
    id: string;
    name: string;
}
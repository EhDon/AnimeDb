export interface Anime {
    mal_id: number;
    title: string;
    url: string;
    images: {
        jpg: {
            image_url: string;
        };
        webp: {
            image_url: string;
        };
    };
}
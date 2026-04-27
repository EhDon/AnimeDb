
interface AnimeImages {
    jpg?: {
        image_url?: string;
    };
    webp?: {
        image_url?: string;
    };
}

interface Anime {
    url: string;
    title: string;
    images?: AnimeImages;
}


function AnimeCard({ anime }: { anime: Anime }) {
    return (
        <article className="anime-card">
            <a href={anime.url} target="_blank" rel="noopener noreferrer">
                <figure>
                    <img
                        src={anime.images?.jpg?.image_url || anime.images?.webp?.image_url}
                        alt={anime.title}
                    />
                </figure>
                <h3>{anime.title}</h3>
            </a>
        </article>
    );
}

export default AnimeCard;

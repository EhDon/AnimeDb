
export type Anime = {
    mal_id: number;
    url: string;
    title: string;
};

interface SidebarProps {
    topAnime: Anime[];
}

export function Sidebar({ topAnime }: SidebarProps) {
    return (
        <div className="sidebar">
            <aside>
                <nav>
                    <h3>Top Anime</h3>
                    {topAnime.map((anime) => (
                        <a
                            href={anime.url}
                            key={anime.mal_id}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {anime.title}
                        </a>
                    ))}
                </nav>
            </aside>
        </div>
    );
}

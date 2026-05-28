import { ExternalLink, PlayCircle, Youtube } from "lucide-react";
import { featuredVideos, site } from "../data/site";

export function VideoShowcase() {
  return (
    <>
      <div className="featuredVideoGrid">
        {featuredVideos.map((video) => (
          <a
            className="videoCard"
            key={video.id}
            target="_blank"
            rel="noreferrer"
            href={`https://www.youtube.com/watch?v=${video.id}`}
          >
            <div className="thumbnail">
              <img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" loading="lazy" />
              <PlayCircle className="videoPlay" size={45} />
            </div>
            <div className="videoBody">
              <small>{video.meta}</small>
              <h3>{video.title}</h3>
            </div>
          </a>
        ))}
      </div>

      <section className="channelEmbed">
        <div>
          <span className="eyebrow">Channel archive</span>
          <h2>Watch all uploads</h2>
          <p>
            Explore the full video archive directly here, then visit the YouTube channel to subscribe
            and keep up with new releases.
          </p>
          <a className="primaryButton" href={site.youtube} target="_blank" rel="noreferrer">
            <Youtube size={18} /> Open YouTube <ExternalLink size={15} />
          </a>
        </div>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/videoseries?list=${site.uploadsPlaylist}`}
          title="SwaggyChris YouTube uploads"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
        />
      </section>
    </>
  );
}

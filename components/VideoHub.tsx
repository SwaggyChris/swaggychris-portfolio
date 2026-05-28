"use client";

import { Play, Youtube } from "lucide-react";
import { useMemo, useState } from "react";
import { site, videos, type VideoCategory } from "../data/site";

type Tab = "all" | VideoCategory;

const tabs: { value: Tab; label: string }[] = [
  { value: "all", label: "All videos" },
  { value: "recent", label: "Recent" },
  { value: "popular", label: "Popular" },
  { value: "favorites", label: "Favorites" },
];

export function VideoHub() {
  const [tab, setTab] = useState<Tab>("recent");

  const visibleVideos = useMemo(
    () => (tab === "all" ? videos : videos.filter((video) => video.categories.includes(tab))),
    [tab]
  );

  return (
    <section id="videos" className="section videoHub">
      <div className="sectionHeading">
        <div>
          <span className="eyebrow">Content library</span>
          <h2>Enter the Zone</h2>
        </div>
        <a className="textAction" href={site.youtube} target="_blank" rel="noreferrer">
          View channel <Youtube size={18} />
        </a>
      </div>

      <div className="tabBar" role="tablist" aria-label="Video categories">
        {tabs.map(({ value, label }) => (
          <button
            key={value}
            className={tab === value ? "tab active" : "tab"}
            role="tab"
            aria-selected={tab === value}
            onClick={() => setTab(value)}
            type="button"
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "all" ? (
        <div className="playlistPanel">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/videoseries?list=${site.uploadsPlaylist}`}
            title="SwaggyChris YouTube upload playlist"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
          />
          <div className="playlistCopy">
            <span className="eyebrow">Full archive</span>
            <h3>All channel uploads</h3>
            <p>
              Watch the complete uploads playlist directly from the portfolio or continue on YouTube for comments,
              playlists and live notifications.
            </p>
            <a className="primaryButton compact" href={site.youtube} target="_blank" rel="noreferrer">
              Open YouTube Channel
            </a>
          </div>
        </div>
      ) : (
        <div className="videoGrid">
          {visibleVideos.map((video) => (
            <a
              className="videoCard"
              href={`https://www.youtube.com/watch?v=${video.id}`}
              target="_blank"
              rel="noreferrer"
              key={video.id}
            >
              <div className="thumbnail">
                <img
                  src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                  alt=""
                  loading="lazy"
                />
                <span className="playIcon">
                  <Play size={17} fill="currentColor" />
                </span>
              </div>
              <div className="videoBody">
                <span>{video.type} · {video.year}</span>
                <h3>{video.title}</h3>
              </div>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}

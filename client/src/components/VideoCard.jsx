import { Link } from 'react-router-dom';

export default function VideoCard({ video, onLike }) {
  return (
    <article className="video-card">
      <Link to={`/video/${video._id}`} className="video-thumb">
        <div className="video-placeholder">{video.title}</div>
      </Link>
      <div className="video-info">
        <h3>{video.title}</h3>
        <p>{video.description}</p>
        <div className="video-meta">
          <span>{video.uploaderUsername}</span>
          <span>{video.viewCount} views</span>
          <button type="button" onClick={() => onLike(video._id)}>
            👍 {video.likeCount}
          </button>
        </div>
      </div>
    </article>
  );
}

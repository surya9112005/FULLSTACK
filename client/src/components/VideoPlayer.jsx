import { useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/api';

export default function VideoPlayer() {
  const { id } = useParams();
  const [video, setVideo] = useState(null);
  const [error, setError] = useState(null);
  const videoRef = useRef();

  useEffect(() => {
    const loadVideo = async () => {
      try {
        const { data } = await api.get(`/videos/${id}`);
        setVideo(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load video');
      }
    };
    loadVideo();
  }, [id]);

  useEffect(() => {
    if (!video || !videoRef.current) return;
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001/api';
    videoRef.current.src = `${apiBaseUrl}/videos/${video._id}/stream`;
  }, [video]);

  if (error) {
    return <div className="error">{error}</div>;
  }

  if (!video) {
    return <div>Loading video metadata…</div>;
  }

  return (
    <div className="video-player-page">
      <h1>{video.title}</h1>
      <video ref={videoRef} controls preload="metadata" className="video-player" />
      <div className="video-metadata">
        <p>{video.description}</p>
        <span>{video.uploaderUsername}</span>
        <span>{video.viewCount} views</span>
        <span>{video.likeCount} likes</span>
      </div>
    </div>
  );
}

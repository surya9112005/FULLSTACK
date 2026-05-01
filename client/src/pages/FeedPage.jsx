import { useEffect, useRef, useCallback, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchStart, fetchSuccess, fetchReset, likeOptimistic, setError } from '../store/videosSlice';
import { fetchFeed, likeVideo } from '../api/api';
import VideoCard from '../components/VideoCard';

export default function FeedPage() {
  const dispatch = useDispatch();
  const { items, page, total, loading } = useSelector((state) => state.videos);
  const [hasMore, setHasMore] = useState(true);
  const observerTarget = useRef();

  const loadPage = async (nextPage) => {
    dispatch(fetchStart());
    try {
      const { data } = await fetchFeed(nextPage, 12);
      if (nextPage === 1) {
        dispatch(fetchReset());
      }
      dispatch(fetchSuccess(data));
      setHasMore(data.videos.length > 0 && data.page * 12 < data.total);
    } catch (error) {
      dispatch(setError(error.response?.data?.message || 'Unable to load feed'));
    }
  };

  useEffect(() => {
    loadPage(1);
  }, []);

  const handleLike = async (id) => {
    dispatch(likeOptimistic({ id }));
    try {
      await likeVideo(id);
    } catch (err) {
      console.error('Like failed', err);
    }
  };

  const observer = useRef();
  const lastVideoRef = useCallback(
    (node) => {
      if (loading) return;
      if (observer.current) observer.current.disconnect();
      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          loadPage(page + 1);
        }
      });
      if (node) observer.current.observe(node);
    },
    [loading, hasMore, page]
  );

  return (
    <section className="feed-page">
      <h1>Video Feed</h1>
      <div className="video-grid">
        {items.map((video, index) => {
          const isLast = index === items.length - 1;
          return (
            <div key={video._id} ref={isLast ? lastVideoRef : null}>
              <VideoCard video={video} onLike={handleLike} />
            </div>
          );
        })}
      </div>
      {loading && <p>Loading more videos…</p>}
      {!hasMore && <p>No more videos to load.</p>}
      <div ref={observerTarget}></div>
    </section>
  );
}

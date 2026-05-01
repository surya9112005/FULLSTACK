import { useState } from 'react';
import { uploadVideo } from '../api/api';

export default function UploadPage() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState('');
  const [videoFile, setVideoFile] = useState(null);
  const [status, setStatus] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!videoFile) return setStatus('Select a video file first');

    const formData = new FormData();
    formData.append('video', videoFile);
    formData.append('title', title);
    formData.append('description', description);
    formData.append('tags', tags);

    setStatus('Uploading...');
    try {
      await uploadVideo(formData);
      setStatus('Upload successful. Refresh feed to view it.');
      setTitle('');
      setDescription('');
      setTags('');
      setVideoFile(null);
    } catch (error) {
      setStatus(error.response?.data?.message || 'Upload failed');
    }
  };

  return (
    <div className="upload-page">
      <h1>Upload new video</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Title
          <input value={title} onChange={(e) => setTitle(e.target.value)} />
        </label>
        <label>
          Description
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
        </label>
        <label>
          Tags (comma separated)
          <input value={tags} onChange={(e) => setTags(e.target.value)} />
        </label>
        <label>
          Video file
          <input type="file" accept="video/mp4,video/webm" onChange={(e) => setVideoFile(e.target.files[0])} />
        </label>
        <button type="submit">Upload</button>
      </form>
      {status && <p className="status-message">{status}</p>}
    </div>
  );
}

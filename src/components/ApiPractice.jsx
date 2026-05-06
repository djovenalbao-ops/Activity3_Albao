import { useState, useEffect } from 'react';
import axios from 'axios';

function ApiPractice() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [data, setData] = useState([]);
  const [postLoading, setPostLoading] = useState(false);
  const [postError, setPostError] = useState(null);
  const [postSuccess, setPostSuccess] = useState(false);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [editing, setEditing] = useState(false);
  const [currentPost, setCurrentPost] = useState(null);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [updateError, setUpdateError] = useState(null);
  const [updateSuccess, setUpdateSuccess] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(null); // id of deleting post
  const [deleteError, setDeleteError] = useState(null);
  const [deleteSuccess, setDeleteSuccess] = useState(false);

  useEffect(() => {
    document.title = 'API Functionality';
  }, []);

  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/posts')
      .then(response => {
        setData(response.data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editing) {
      handleUpdate();
    } else {
      handlePost();
    }
  };

  const handlePost = () => {
    setPostLoading(true);
    setPostError(null);
    setPostSuccess(false);
    axios.post('https://jsonplaceholder.typicode.com/posts', { title, body })
      .then(response => {
        setData([response.data, ...data]);
        setPostSuccess(true);
        setPostLoading(false);
        setTitle('');
        setBody('');
      })
      .catch(err => {
        setPostError(err.message);
        setPostLoading(false);
      });
  };

  const handleEdit = (post) => {
    setEditing(true);
    setCurrentPost(post);
    setTitle(post.title);
    setBody(post.body);
    setPostError(null);
    setPostSuccess(false);
  };

  const handleUpdate = () => {
    setUpdateLoading(true);
    setUpdateError(null);
    setUpdateSuccess(false);
    axios.put(`https://jsonplaceholder.typicode.com/posts/${currentPost.id}`, { title, body })
      .then(response => {
        setData(data.map(p => p.id === currentPost.id ? response.data : p));
        setUpdateSuccess(true);
        setUpdateLoading(false);
        setEditing(false);
        setCurrentPost(null);
        setTitle('');
        setBody('');
      })
      .catch(err => {
        setUpdateError(err.message);
        setUpdateLoading(false);
      });
  };

  const handleDelete = (id) => {
    setDeleteLoading(id);
    setDeleteError(null);
    setDeleteSuccess(false);
    axios.delete(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then(() => {
        setData(data.filter(p => p.id !== id));
        setDeleteSuccess(true);
        setDeleteLoading(null);
      })
      .catch(err => {
        setDeleteError(err.message);
        setDeleteLoading(null);
      });
  };

  const handleCancelEdit = () => {
    setEditing(false);
    setCurrentPost(null);
    setTitle('');
    setBody('');
    setPostError(null);
    setPostSuccess(false);
  };

  return (
    <div>
      <h1>API Practice</h1>
      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      {!loading && !error && (
        <div>
          <h2>GET Method - Fetched Posts</h2>
          <table border="1">
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Body</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.slice(0, 10).map(post => (
                <tr key={post.id}>
                  <td>{post.id}</td>
                  <td>{post.title}</td>
                  <td>{post.body}</td>
                  <td>
                    <button onClick={() => handleEdit(post)} disabled={editing || updateLoading || deleteLoading}>Edit</button>
                    <button onClick={() => handleDelete(post.id)} disabled={deleteLoading === post.id}>Delete</button>
                    {deleteLoading === post.id && <span> Deleting...</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {deleteError && <p>Delete Error: {deleteError}</p>}
          {deleteSuccess && <p>Delete Successful!</p>}
        </div>
      )}
      <h2>{editing ? 'PUT Method - Update Post' : 'POST Method'}</h2>
      <form onSubmit={handleSubmit}>
        <label>Title: <input type="text" value={title} onChange={e => setTitle(e.target.value)} required /></label><br/>
        <label>Body: <textarea value={body} onChange={e => setBody(e.target.value)} required></textarea></label><br/>
        <button type="submit" disabled={postLoading || updateLoading}>{editing ? 'Update' : 'Submit'}</button>
        {editing && <button type="button" onClick={handleCancelEdit}>Cancel</button>}
      </form>
      {postLoading && <p>Submitting...</p>}
      {postError && <p>Submit Error: {postError}</p>}
      {postSuccess && <p>Submit Successful!</p>}
      {updateLoading && <p>Updating...</p>}
      {updateError && <p>Update Error: {updateError}</p>}
      {updateSuccess && <p>Update Successful!</p>}
    </div>
  );
}

export default ApiPractice;
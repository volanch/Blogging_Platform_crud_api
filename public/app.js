const API_URL = 'http://localhost:3000/api/blogs';
let isEditing = false;

async function getBlogs() {
    const res = await fetch(API_URL);
    const data = await res.json();
    const list = document.getElementById('blog-list');

    list.innerHTML = data.data.map(blog => `
        <div class="blog-post">
            <div class="blog-header">
                <h3 class="blog-title">${blog.title}</h3>
            </div>
            <div class="blog-meta">
                <span>By <strong>${blog.author}</strong></span>
                <span> • ${new Date(blog.createdAt).toLocaleDateString()}</span>
            </div>
            <div class="blog-body">${blog.body}</div>
            <div class="actions">
                <button class="btn btn-warning" onclick="editBlog('${blog._id}')">Edit</button>
                <button class="btn btn-danger" onclick="deleteBlog('${blog._id}')">Delete</button>
            </div>
        </div>
    `).join('');
}

document.getElementById('blog-form').addEventListener('submit', async (e) => {
    e.preventDefault();

    const id = document.getElementById('blog-id').value;
    const blogData = {
        title: document.getElementById('title').value,
        author: document.getElementById('author').value.trim() || 'Anonymous',
        body: document.getElementById('body').value
    };

    const method = isEditing ? 'PUT' : 'POST';
    const url = isEditing ? `${API_URL}/${id}` : API_URL;

    await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(blogData)
    });

    resetForm();
    getBlogs();
});

async function deleteBlog(id) {
    if (confirm('Delete this post?')) {
        await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        getBlogs();
    }
}

async function editBlog(id) {
    const res = await fetch(`${API_URL}/${id}`);
    const data = await res.json();
    const blog = data.data;

    isEditing = true;
    document.getElementById('blog-id').value = blog._id;
    document.getElementById('title').value = blog.title;
    document.getElementById('author').value = blog.author;
    document.getElementById('body').value = blog.body;

    document.getElementById('submit-btn').textContent = 'Update Blog';
    document.getElementById('cancel-btn').classList.remove('hidden');

    window.scrollTo(0,0);
}

function resetForm() {
    isEditing = false;
    document.getElementById('blog-form').reset();
    document.getElementById('blog-id').value = '';
    document.getElementById('submit-btn').textContent = 'Publish Blog';
    document.getElementById('cancel-btn').classList.add('hidden');
}
document.getElementById('cancel-btn').addEventListener('click', resetForm);

getBlogs();
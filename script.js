// POST Requests Discovery Challenge - JavaScript
// Explore HTTP methods beyond GET: CREATE, UPDATE, DELETE operations

// API Configuration - JSONPlaceholder provides a full REST API for testing
const API_BASE = 'https://jsonplaceholder.typicode.com';

// Initialize the application when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    initializeTabs();
    initializeForms();
});

// Tab Management
function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active class to clicked button and corresponding content
            button.classList.add('active');
            const tabId = button.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });
}

// Form Initialization
function initializeForms() {
    // Initialize form event listeners
    document.getElementById('postForm').addEventListener('submit', handleCreatePost);
    document.getElementById('userForm').addEventListener('submit', handleCreateUser);
    document.getElementById('commentForm').addEventListener('submit', handleCreateComment);
    document.getElementById('updateForm').addEventListener('submit', handleUpdatePost);
    document.getElementById('deleteForm').addEventListener('submit', deletePost);

    // Initialize example buttons
    document.querySelectorAll('.example-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            fillExample(btn.dataset.example);
        });
    });

    // Initialize clear button
    document.getElementById('clearResults').addEventListener('click', clearResults);
}

// DISCOVERY CHALLENGE 1: POST Request Implementation
// Research Question: How do you send data TO an API instead of just getting data?
// Goal: Master HTTP POST requests and data creation

// Create Post Function
async function createPost(postData) {
    try {
        const response = await fetch(`${API_BASE}/posts`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(postData)
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error('Error creating post:', error);
        throw error;
    }
}

async function handleCreatePost(event) {
    event.preventDefault();

    const button = event.target.querySelector('button[type="submit"]');
    setLoadingState(button, true);

    const postData = {
        title: document.getElementById('postTitle').value,
        body: document.getElementById('postBody').value,
        userId: parseInt(document.getElementById('postUserId').value) || 1
    };

    try {
        logMessage(`🚀 Creating new post: "${postData.title}"`, 'request');

        const response = await fetch(`${API_BASE}/posts`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(postData)
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        logMessage(`✅ Post created successfully (ID: ${result.id})`, 'response');
        displayResult('POST', '/posts', result, 'Post created successfully!');
        
        // Clear form after successful submission
        document.getElementById('postForm').reset();
        
    } catch (error) {
        console.error('Error:', error);
        logMessage(`❌ Error creating post: ${error.message}`, 'error');
        displayResult('POST', '/posts', { error: error.message }, 'Failed to create post');
    } finally {
        setLoadingState(button, false);
    }
}

// Create User Handler
async function handleCreateUser(event) {
    event.preventDefault();

    const button = event.target.querySelector('button[type="submit"]');
    setLoadingState(button, true);

    const userData = {
        name: document.getElementById('userName').value,
        username: document.getElementById('userUsername').value,
        email: document.getElementById('userEmail').value
    };

    try {
        logMessage(`👤 Creating new user: "${userData.name}"`, 'request');

        const response = await fetch(`${API_BASE}/users`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData)
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        logMessage(`✅ User created successfully (ID: ${result.id})`, 'response');
        displayResult('POST', '/users', result, 'User created successfully!');
        
        // Clear form after successful submission
        document.getElementById('userForm').reset();
        
    } catch (error) {
        console.error('Error:', error);
        logMessage(`❌ Error creating user: ${error.message}`, 'error');
        displayResult('POST', '/users', { error: error.message }, 'Failed to create user');
    } finally {
        setLoadingState(button, false);
    }
}

// Create Comment Handler
async function handleCreateComment(event) {
    event.preventDefault();

    const button = event.target.querySelector('button[type="submit"]');
    setLoadingState(button, true);

    const commentData = {
        postId: parseInt(document.getElementById('commentPostId').value),
        name: document.getElementById('commentName').value,
        email: document.getElementById('commentEmail').value,
        body: document.getElementById('commentBody').value
    };

    try {
        logMessage(`💬 Adding comment to post ${commentData.postId}`, 'request');

        const response = await fetch(`${API_BASE}/comments`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(commentData)
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        logMessage(`✅ Comment added successfully (ID: ${result.id})`, 'response');
        displayResult('POST', '/comments', result, 'Comment added successfully!');
        
        // Clear form after successful submission
        document.getElementById('commentForm').reset();
        
    } catch (error) {
        console.error('Error:', error);
        logMessage(`❌ Error adding comment: ${error.message}`, 'error');
        displayResult('POST', '/comments', { error: error.message }, 'Failed to add comment');
    } finally {
        setLoadingState(button, false);
    }
}

// Load Post for Update
async function loadPostForUpdate() {
    const postId = document.getElementById('updateId').value;
    if (!postId) return;

    try {
        const response = await fetch(`${API_BASE}/posts/${postId}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const post = await response.json();
        document.getElementById('updateTitle').value = post.title;
        document.getElementById('updateBody').value = post.body;
        logMessage(`📝 Loaded post #${postId} for editing`, 'info');
    } catch (error) {
        logMessage(`❌ Error loading post: ${error.message}`, 'error');
        alert(`Could not load post ${postId}: ${error.message}`);
    }
}

// Update Post Handler
async function handleUpdatePost(event) {
    event.preventDefault();

    const button = event.target.querySelector('button[type="submit"]');
    setLoadingState(button, true);

    const postId = document.getElementById('updateId').value;
    const updateData = {
        id: parseInt(postId),
        title: document.getElementById('updateTitle').value,
        body: document.getElementById('updateBody').value,
        userId: 1 // JSONPlaceholder requirement
    };

    try {
        logMessage(`✏️ Updating post ${postId}`, 'request');

        const response = await fetch(`${API_BASE}/posts/${postId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updateData)
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        logMessage(`✅ Post updated successfully (ID: ${result.id})`, 'response');
        displayResult('PUT', `/posts/${postId}`, result, 'Post updated successfully!');
        
        // Clear form after successful update
        document.getElementById('updateForm').reset();
        
    } catch (error) {
        console.error('Error:', error);
        logMessage(`❌ Error updating post: ${error.message}`, 'error');
        displayResult('PUT', `/posts/${postId}`, { error: error.message }, 'Failed to update post');
    } finally {
        setLoadingState(button, false);
    }
}

// Delete Post
async function deletePost(event) {
    event.preventDefault();

    const button = event.target.querySelector('button[type="submit"]');
    setLoadingState(button, true);

    const postId = document.getElementById('deleteId').value;

    try {
        logMessage(`🗑️ Deleting post ${postId}`, 'request');

        const response = await fetch(`${API_BASE}/posts/${postId}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        logMessage(`✅ Post ${postId} deleted successfully`, 'response');
        displayResult('DELETE', `/posts/${postId}`, {}, `Post ${postId} deleted successfully`);
        
        // Clear form after successful deletion
        document.getElementById('deleteForm').reset();
        
    } catch (error) {
        console.error('Error:', error);
        logMessage(`❌ Error deleting post: ${error.message}`, 'error');
        displayResult('DELETE', `/posts/${postId}`, { error: error.message }, `Failed to delete post ${postId}`);
    } finally {
        setLoadingState(button, false);
    }
}

// Example Data Functions
function fillExample(type) {
    const examples = {
        post: {
            title: "My First Blog Post",
            body: "This is the content of my first blog post. I'm excited to share my thoughts with the world!",
            userId: 1
        },
        user: {
            name: "John Doe",
            username: "johndoe",
            email: "john@example.com"
        },
        comment: {
            postId: 1,
            name: "Jane Smith",
            email: "jane@example.com",
            body: "Great post! I really enjoyed reading it."
        }
    };

    const example = examples[type];
    if (!example) return;

    // Find all form fields and fill them with example data
    const form = document.forms[`${type}Form`];
    if (form) {
        Object.entries(example).forEach(([key, value]) => {
            const input = form.querySelector(`[name="${key}"]`) || 
                         form.querySelector(`[id*="${key}"]`) ||
                         form.querySelector(`[id*="${key.charAt(0).toUpperCase() + key.slice(1)}"]`);
            if (input) {
                input.value = value;
            }
        });
    }
}

// UI Helper Functions
function setLoadingState(button, loading) {
    const textSpan = button.querySelector('span:not(.loader)');
    const loaderSpan = button.querySelector('.loader');

    if (loading) {
        button.disabled = true;
        button.classList.add('loading');
        textSpan.style.display = 'none';
        loaderSpan.style.display = 'inline-block';
    } else {
        textSpan.style.display = 'inline';
        loaderSpan.style.display = 'none';
        button.disabled = false;
        button.classList.remove('loading');
    }
}

function displayResult(method, endpoint, data, message) {
    const resultsDiv = document.getElementById('results');
    const placeholder = resultsDiv.querySelector('.placeholder');

    if (placeholder) {
        placeholder.remove();
    }

    const timestamp = new Date().toLocaleTimeString();
    const isError = !!data.error;
    const statusClass = isError ? 'error' : 'success';
    const methodClass = `method-${method.toLowerCase()}`;
    
    // Format the post data if it's a successful post
    const isPost = method === 'POST' && !isError && data.title;
    let postHTML = '';

    if (isPost) {
        // Generate random engagement metrics
        const likes = Math.floor(Math.random() * 1000);
        const comments = Math.floor(Math.random() * 100);
        const shares = Math.floor(Math.random() * 50);
        const isVerified = Math.random() > 0.5;

        postHTML = `
            <div class="post-card ${statusClass}">
                <div class="post-header">
                    <div class="post-author">
                        <span class="author-avatar">👤</span>
                        <div>
                            <div class="author-name">
                                User #${data.userId || 1}
                                ${isVerified ? '<span class="verified-badge">✓</span>' : ''}
                            </div>
                            <div class="post-time">Just now</div>
                        </div>
                    </div>
                    <div class="method-badge ${methodClass}">${method}</div>
                </div>
                <div class="post-content">
                    <h3 class="post-title">${data.title}</h3>
                    <p class="post-text">${data.body}</p>
                </div>
                <div class="post-stats">
                    <span class="stat">❤️ ${likes} likes</span>
                    <span class="stat">💬 ${comments} comments</span>
                    <span class="stat">🔄 ${shares} shares</span>
                </div>
                <div class="post-actions">
                    <button class="action-btn">👍 Like</button>
                    <button class="action-btn">💬 Comment</button>
                    <button class="action-btn">🔄 Share</button>
                </div>
            </div>
        `;
    } else {
        // Fallback to JSON display for non-post data or errors
        postHTML = `
            <div class="result-card ${statusClass}">
                <div class="result-header">
                    <div class="method-badge ${methodClass}">${method}</div>
                    <div class="result-message">${message}</div>
                    <div class="result-time">${timestamp}</div>
                </div>
                <div class="result-content">
                    <pre>${JSON.stringify(data, null, 2)}</pre>
                </div>
                ${endpoint ? `
                <div class="result-endpoint">
                    <span class="endpoint-icon">🔗</span> ${endpoint}
                </div>` : ''}
            </div>
        `;
    }

    const resultItem = document.createElement('div');
    resultItem.innerHTML = postHTML;
    resultsDiv.insertBefore(resultItem, resultsDiv.firstChild);

    // Keep only last 10 results
    const results = resultsDiv.querySelectorAll('.result-card, .post-card');
    if (results.length > 10) {
        results[results.length - 1].remove();
    }
}

function logMessage(message, type = 'info') {
    const logDiv = document.getElementById('networkLog');
    const placeholder = logDiv.querySelector('.placeholder');

    if (placeholder) {
        placeholder.remove();
    }

    const logEntry = document.createElement('div');
    logEntry.className = `log-entry ${type}`;
    logEntry.innerHTML = `
        <span class="log-time">[${new Date().toLocaleTimeString()}]</span>
        <span class="log-message">${message}</span>
    `;

    logDiv.insertBefore(logEntry, logDiv.firstChild);

    // Keep only last 20 log entries
    const entries = logDiv.querySelectorAll('.log-entry');
    if (entries.length > 20) {
        entries[entries.length - 1].remove();
    }
}

function clearResults() {
    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = '<div class="placeholder">Results will appear here</div>';
    
    const logDiv = document.getElementById('networkLog');
    logDiv.innerHTML = '<div class="placeholder">Network activity will appear here</div>';
}

// Utility function for testing multiple operations
async function testAllOperations() {
    try {
        // Test POST
        const postData = {
            title: "Test Post",
            body: "This is a test post created by the test function.",
            userId: 1
        };
        logMessage('🧪 Starting test sequence...', 'info');
        
        // Create post
        logMessage('Testing POST /posts...', 'info');
        const postResponse = await fetch(`${API_BASE}/posts`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(postData)
        });
        const post = await postResponse.json();
        displayResult('POST', '/posts', post, 'Test post created');
        
        // Update post
        logMessage('Testing PUT /posts/1...', 'info');
        const updateResponse = await fetch(`${API_BASE}/posts/1`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...postData, id: 1 })
        });
        const updatedPost = await updateResponse.json();
        displayResult('PUT', '/posts/1', updatedPost, 'Test post updated');
        
        // Delete post
        logMessage('Testing DELETE /posts/1...', 'info');
        await fetch(`${API_BASE}/posts/1`, { method: 'DELETE' });
        displayResult('DELETE', '/posts/1', {}, 'Test post deleted');
        
        logMessage('✅ All tests completed successfully!', 'success');
    } catch (error) {
        logMessage(`❌ Test failed: ${error.message}`, 'error');
        console.error('Test error:', error);
    }
}

// Export for testing (uncomment if needed)
// window.testAllOperations = testAllOperations;
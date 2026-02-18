
        // Sample video data
        const videosData = [
            {
                id: 1,
                username: 'Sarah_Creates',
                avatar: 'SC',
                description: 'Exploring the beautiful sunset at the beach 🌅 #nature #sunset #peaceful',
                music: 'Chill Vibes - Artist',
                likes: 15420,
                comments: 248,
                shares: 1203,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                following: false,
                liked: false,
                saved: false
            },
            {
                id: 2,
                username: 'TechGuru_Mike',
                avatar: 'TM',
                description: 'Latest tech gadget review! This is game changing 🔥 #tech #gadgets #review',
                music: 'Electronic Beat - DJ Mix',
                likes: 23891,
                comments: 567,
                shares: 2145,
                background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                following: false,
                liked: false,
                saved: false
            },
            {
                id: 3,
                username: 'FoodieHeaven',
                avatar: 'FH',
                description: 'Making the perfect carbonara pasta 🍝 Recipe in bio! #cooking #pasta #foodie',
                music: 'Italian Vibes - Acoustic',
                likes: 18765,
                comments: 432,
                shares: 987,
                background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                following: false,
                liked: false,
                saved: false
            },
            {
                id: 4,
                username: 'FitnessJourney',
                avatar: 'FJ',
                description: 'Morning workout routine 💪 Stay consistent! #fitness #workout #motivation',
                music: 'Pump Up - Energy Mix',
                likes: 31245,
                comments: 891,
                shares: 3421,
                background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
                following: false,
                liked: false,
                saved: false
            },
            {
                id: 5,
                username: 'TravelWithEmma',
                avatar: 'TE',
                description: 'Hidden gem in Bali 🏝️ Paradise found! #travel #bali #explore',
                music: 'Tropical Dreams',
                likes: 27653,
                comments: 678,
                shares: 2567,
                background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
                following: false,
                liked: false,
                saved: false
            }
        ];

        // Sample comments data
        const commentsData = {
            1: [
                { username: 'John_Doe', avatar: 'JD', text: 'Absolutely stunning! 😍', likes: 23, time: '2h ago' },
                { username: 'Emma_Wilson', avatar: 'EW', text: 'Where is this place? I need to visit!', likes: 15, time: '1h ago' },
                { username: 'Mike_Photo', avatar: 'MP', text: 'Great shot! What camera did you use?', likes: 8, time: '45m ago' },
                { username: 'Lisa_Travel', avatar: 'LT', text: 'Added to my bucket list! 🌟', likes: 12, time: '30m ago' }
            ],
            2: [
                { username: 'TechFan99', avatar: 'TF', text: 'This looks incredible! Where can I buy it?', likes: 45, time: '3h ago' },
                { username: 'GadgetReviewer', avatar: 'GR', text: 'Great review! Very detailed.', likes: 32, time: '2h ago' }
            ],
            3: [
                { username: 'FoodLover23', avatar: 'FL', text: 'Yum! Trying this tonight! 🍝', likes: 28, time: '1h ago' },
                { username: 'ChefMario', avatar: 'CM', text: 'Perfect technique!', likes: 19, time: '45m ago' }
            ],
            4: [
                { username: 'GymBro', avatar: 'GB', text: 'Awesome routine! 💪', likes: 67, time: '4h ago' },
                { username: 'FitnessFan', avatar: 'FF', text: 'How many reps?', likes: 34, time: '3h ago' }
            ],
            5: [
                { username: 'Wanderlust', avatar: 'WL', text: 'Adding this to my travel list!', likes: 41, time: '2h ago' },
                { username: 'BaliLover', avatar: 'BL', text: 'Been there! It\'s amazing!', likes: 29, time: '1h ago' }
            ]
        };

        // Messages data
        const messagesData = [
            { username: 'Sarah_Creates', avatar: 'SC', message: 'Thanks for following! 🙏', time: '2m ago', unread: true },
            { username: 'TechGuru_Mike', avatar: 'TM', message: 'Check out my latest video!', time: '1h ago', unread: false },
            { username: 'FoodieHeaven', avatar: 'FH', message: 'Recipe link in bio!', time: '3h ago', unread: false },
            { username: 'FitnessJourney', avatar: 'FJ', message: 'Keep pushing! 💪', time: '5h ago', unread: false },
            { username: 'TravelWithEmma', avatar: 'TE', message: 'Where should I travel next?', time: '1d ago', unread: false }
        ];

        // State management
        let currentVideoIndex = 0;
        let currentVideo = null;

        // Initialize the app
        function init() {
            renderVideos();
            setupEventListeners();
            setupScrollDetection();
            renderMessages();
            renderTrendingVideos();
        }

        // Render videos
        function renderVideos() {
            const container = document.getElementById('videosContainer');
            
            videosData.forEach((video, index) => {
                const videoElement = createVideoElement(video, index);
                container.appendChild(videoElement);
            });
        }

        // Create video element
        function createVideoElement(video, index) {
            const div = document.createElement('div');
            div.className = 'video-item';
            div.dataset.index = index;
            div.dataset.videoId = video.id;
            
            div.innerHTML = `
                <div class="video-background" style="background: ${video.background}"></div>
                <div class="video-gradient"></div>
                
                <div class="video-info">
                    <div class="username">
                        <div class="avatar">${video.avatar}</div>
                        <span class="username-text">${video.username}</span>
                        <button class="follow-btn ${video.following ? 'following' : ''}" data-video-id="${video.id}">
                            ${video.following ? 'Following' : 'Follow'}
                        </button>
                    </div>
                    <div class="description">${video.description}</div>
                    <div class="music-info">
                        <span class="music-icon">🎵</span>
                        <span>${video.music}</span>
                    </div>
                </div>

                <div class="actions">
                    <button class="action-btn like-btn ${video.liked ? 'liked' : ''}" data-video-id="${video.id}">
                        <div class="action-icon">❤️</div>
                        <span class="action-label like-count">${formatNumber(video.likes)}</span>
                    </button>
                    <button class="action-btn comment-btn" data-video-id="${video.id}">
                        <div class="action-icon">💬</div>
                        <span class="action-label comment-count">${formatNumber(video.comments)}</span>
                    </button>
                    <button class="action-btn share-btn" data-video-id="${video.id}">
                        <div class="action-icon">📤</div>
                        <span class="action-label">${formatNumber(video.shares)}</span>
                    </button>
                    <button class="action-btn save-btn ${video.saved ? 'liked' : ''}" data-video-id="${video.id}">
                        <div class="action-icon">${video.saved ? '🔖' : '🔖'}</div>
                        <span class="action-label">${video.saved ? 'Saved' : 'Save'}</span>
                    </button>
                </div>
            `;
            
            return div;
        }

        // Format numbers
        function formatNumber(num) {
            if (num >= 1000000) {
                return (num / 1000000).toFixed(1) + 'M';
            } else if (num >= 1000) {
                return (num / 1000).toFixed(1) + 'K';
            }
            return num.toString();
        }

        // Show toast notification
        function showToast(message) {
            const toast = document.getElementById('toast');
            toast.textContent = message;
            toast.classList.add('show');
            setTimeout(() => {
                toast.classList.remove('show');
            }, 2000);
        }

        // Setup event listeners
        function setupEventListeners() {
            // Like buttons
            document.addEventListener('click', (e) => {
                if (e.target.closest('.like-btn')) {
                    handleLike(e.target.closest('.like-btn'));
                }
            });

            // Save buttons
            document.addEventListener('click', (e) => {
                if (e.target.closest('.save-btn')) {
                    handleSave(e.target.closest('.save-btn'));
                }
            });

            // Double tap to like
            let lastTap = 0;
            document.addEventListener('touchend', (e) => {
                const currentTime = new Date().getTime();
                const tapLength = currentTime - lastTap;
                
                if (tapLength < 300 && tapLength > 0) {
                    const videoItem = e.target.closest('.video-item');
                    if (videoItem && !e.target.closest('.actions') && !e.target.closest('.follow-btn') && !e.target.closest('.video-info')) {
                        doubleTapLike(videoItem);
                    }
                }
                lastTap = currentTime;
            });

            // Comment buttons
            document.addEventListener('click', (e) => {
                if (e.target.closest('.comment-btn')) {
                    openComments(e.target.closest('.comment-btn'));
                }
            });

            // Share buttons
            document.addEventListener('click', (e) => {
                if (e.target.closest('.share-btn')) {
                    const videoId = e.target.closest('.share-btn').dataset.videoId;
                    currentVideo = videosData.find(v => v.id == videoId);
                    openShare();
                }
            });

            // Follow buttons
            document.addEventListener('click', (e) => {
                if (e.target.closest('.follow-btn')) {
                    handleFollow(e.target.closest('.follow-btn'));
                }
            });

            // Close modals
            document.getElementById('closeComments').addEventListener('click', closeComments);
            document.getElementById('closeShare').addEventListener('click', closeShare);
            document.getElementById('closeProfile').addEventListener('click', closeProfile);
            document.getElementById('closeCreate').addEventListener('click', closeCreate);
            document.getElementById('closeMessages').addEventListener('click', closeMessages);
            document.getElementById('modalOverlay').addEventListener('click', closeAllModals);

            // Send comment
            document.getElementById('sendComment').addEventListener('click', sendComment);
            document.getElementById('commentInput').addEventListener('keypress', (e) => {
                if (e.key === 'Enter') sendComment();
            });

            // Share options
            document.querySelectorAll('.share-option').forEach(option => {
                option.addEventListener('click', () => {
                    const platform = option.dataset.platform;
                    handleShare(platform);
                });
            });

            // Bottom navigation
            document.querySelectorAll('.nav-item').forEach((item, index) => {
                item.addEventListener('click', (e) => {
                    e.preventDefault();
                    document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
                    item.classList.add('active');
                    
                    // Handle navigation
                    if (index === 0) { // Home
                        closeAllModals();
                    } else if (index === 1) { // Discover
                        closeAllModals();
                        openDiscover();
                    } else if (index === 2) { // Create
                        closeAllModals();
                        openCreate();
                    } else if (index === 3) { // Messages
                        closeAllModals();
                        openMessages();
                    } else if (index === 4) { // Profile
                        closeAllModals();
                        openProfile();
                    }
                });
            });

            // Create options
            document.getElementById('recordVideoBtn').addEventListener('click', openRecording);
            document.getElementById('uploadVideoBtn').addEventListener('click', openUpload);
            document.getElementById('goLiveBtn').addEventListener('click', openLiveSetup);
            document.getElementById('useTemplateBtn').addEventListener('click', openTemplateSelection);

            // Recording controls
            document.getElementById('closeRecording').addEventListener('click', closeRecording);
            document.getElementById('startRecording').addEventListener('click', toggleRecording);
            document.getElementById('flipCamera').addEventListener('click', flipCamera);

            // Upload controls
            document.getElementById('videoFileInput').addEventListener('change', handleVideoUpload);
            document.getElementById('cancelUpload').addEventListener('click', cancelUpload);

            // Live stream controls
            document.getElementById('closeLive').addEventListener('click', closeLiveSetup);
            document.getElementById('startLive').addEventListener('click', startLiveStream);

            // Template controls
            document.getElementById('closeTemplate').addEventListener('click', closeTemplateSelection);
        }

        // Handle like with proper add/remove
        function handleLike(btn) {
            const videoId = btn.dataset.videoId;
            const video = videosData.find(v => v.id == videoId);
            const countElement = btn.querySelector('.like-count');
            
            if (video.liked) {
                // Unlike
                video.liked = false;
                video.likes--;
                btn.classList.remove('liked');
                showToast('Removed from liked videos');
            } else {
                // Like
                video.liked = true;
                video.likes++;
                btn.classList.add('liked');
                createHeartAnimation(btn);
                showToast('Added to liked videos ❤️');
            }
            
            countElement.textContent = formatNumber(video.likes);
        }

        // Handle save
        function handleSave(btn) {
            const videoId = btn.dataset.videoId;
            const video = videosData.find(v => v.id == videoId);
            const labelElement = btn.querySelector('.action-label');
            
            video.saved = !video.saved;
            btn.classList.toggle('liked', video.saved);
            labelElement.textContent = video.saved ? 'Saved' : 'Save';
            
            showToast(video.saved ? 'Video saved to collection 🔖' : 'Removed from saved videos');
        }

        // Double tap like animation
        function doubleTapLike(videoItem) {
            const videoId = videoItem.dataset.videoId;
            const likeBtn = videoItem.querySelector('.like-btn');
            const video = videosData.find(v => v.id == videoId);
            
            if (!video.liked) {
                video.liked = true;
                video.likes++;
                likeBtn.classList.add('liked');
                likeBtn.querySelector('.like-count').textContent = formatNumber(video.likes);
            }
            
            // Create heart animation at center
            const heart = document.createElement('div');
            heart.className = 'heart-animation';
            heart.textContent = '❤️';
            heart.style.left = '50%';
            heart.style.top = '50%';
            heart.style.position = 'fixed';
            document.body.appendChild(heart);
            
            setTimeout(() => heart.remove(), 800);
        }

        // Create heart animation
        function createHeartAnimation(btn) {
            const rect = btn.getBoundingClientRect();
            const heart = document.createElement('div');
            heart.className = 'heart-animation';
            heart.textContent = '❤️';
            heart.style.left = rect.left + rect.width / 2 + 'px';
            heart.style.top = rect.top + rect.height / 2 + 'px';
            heart.style.fontSize = '50px';
            heart.style.position = 'fixed';
            document.body.appendChild(heart);
            
            setTimeout(() => heart.remove(), 800);
        }

        // Handle follow
        function handleFollow(btn) {
            const videoId = btn.dataset.videoId;
            const video = videosData.find(v => v.id == videoId);
            video.following = !video.following;
            
            btn.textContent = video.following ? 'Following' : 'Follow';
            btn.classList.toggle('following', video.following);
            
            showToast(video.following ? `Following ${video.username} ✓` : `Unfollowed ${video.username}`);
        }

        // Open comments
        function openComments(btn) {
            const videoId = btn.dataset.videoId;
            currentVideo = videosData.find(v => v.id == videoId);
            
            document.getElementById('commentCount').textContent = currentVideo.comments;
            renderComments(videoId);
            
            document.getElementById('commentsModal').classList.add('active');
            document.getElementById('modalOverlay').classList.add('active');
        }

        // Render comments
        function renderComments(videoId) {
            const commentsList = document.getElementById('commentsList');
            const comments = commentsData[videoId] || [];
            
            if (comments.length === 0) {
                commentsList.innerHTML = '<div style="text-align: center; padding: 40px; color: #888;">No comments yet. Be the first to comment!</div>';
                return;
            }
            
            commentsList.innerHTML = comments.map(comment => `
                <div class="comment">
                    <div class="comment-avatar">${comment.avatar}</div>
                    <div class="comment-content">
                        <div class="comment-username">${comment.username}</div>
                        <div class="comment-text">${comment.text}</div>
                        <div class="comment-actions">
                            <span>${comment.time}</span>
                            <span>${comment.likes} likes</span>
                            <span style="cursor: pointer;">Reply</span>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        // Send comment
        function sendComment() {
            const input = document.getElementById('commentInput');
            const text = input.value.trim();
            
            if (text && currentVideo) {
                const newComment = {
                    username: 'You',
                    avatar: 'YU',
                    text: text,
                    likes: 0,
                    time: 'Just now'
                };
                
                if (!commentsData[currentVideo.id]) {
                    commentsData[currentVideo.id] = [];
                }
                commentsData[currentVideo.id].unshift(newComment);
                currentVideo.comments++;
                
                // Update UI
                renderComments(currentVideo.id);
                input.value = '';
                
                // Update comment count in video item
                const videoItem = document.querySelector(`.video-item[data-video-id="${currentVideo.id}"]`);
                const commentCount = videoItem.querySelector('.comment-count');
                if (commentCount) {
                    commentCount.textContent = formatNumber(currentVideo.comments);
                }
                
                document.getElementById('commentCount').textContent = currentVideo.comments;
                showToast('Comment posted! 💬');
            }
        }

        // Close comments
        function closeComments() {
            document.getElementById('commentsModal').classList.remove('active');
            document.getElementById('modalOverlay').classList.remove('active');
        }

        // Open share
        function openShare() {
            document.getElementById('shareModal').classList.add('active');
            document.getElementById('modalOverlay').classList.add('active');
        }

        // Close share
        function closeShare() {
            document.getElementById('shareModal').classList.remove('active');
            document.getElementById('modalOverlay').classList.remove('active');
        }

        // Open profile
        function openProfile() {
            document.getElementById('profileModal').classList.add('active');
            document.getElementById('modalOverlay').classList.add('active');
        }

        // Close profile
        function closeProfile() {
            document.getElementById('profileModal').classList.remove('active');
            document.getElementById('modalOverlay').classList.remove('active');
        }

        // Open discover
        function openDiscover() {
            document.getElementById('discoverModal').classList.add('active');
            document.getElementById('modalOverlay').classList.add('active');
        }

        // Close discover
        function closeDiscover() {
            document.getElementById('discoverModal').classList.remove('active');
            document.getElementById('modalOverlay').classList.remove('active');
        }

        // Open create
        function openCreate() {
            document.getElementById('createModal').classList.add('active');
            document.getElementById('modalOverlay').classList.add('active');
        }

        // Close create
        function closeCreate() {
            document.getElementById('createModal').classList.remove('active');
            document.getElementById('modalOverlay').classList.remove('active');
        }

        // Open messages
        function openMessages() {
            document.getElementById('messagesModal').classList.add('active');
            document.getElementById('modalOverlay').classList.add('active');
        }

        // Close messages
        function closeMessages() {
            document.getElementById('messagesModal').classList.remove('active');
            document.getElementById('modalOverlay').classList.remove('active');
        }

        // Close all modals
        function closeAllModals() {
            closeComments();
            closeShare();
            closeProfile();
            closeDiscover();
            closeCreate();
            closeMessages();
        }

        // Handle share
        function handleShare(platform) {
            const video = currentVideo;
            const shareUrl = `https://loop.app/video/${video.id}`;
            const shareText = `Check out this amazing video by ${video.username} on Loop!`;
            const shareTextEncoded = encodeURIComponent(shareText);
            const shareUrlEncoded = encodeURIComponent(shareUrl);
            
            let targetUrl = '';
            
            switch(platform) {
                case 'whatsapp':
                    targetUrl = `https://wa.me/?text=${shareTextEncoded}%20${shareUrlEncoded}`;
                    break;
                case 'facebook':
                    targetUrl = `https://www.facebook.com/sharer/sharer.php?u=${shareUrlEncoded}`;
                    break;
                case 'twitter':
                    targetUrl = `https://twitter.com/intent/tweet?text=${shareTextEncoded}&url=${shareUrlEncoded}`;
                    break;
                case 'instagram':
                    // Instagram doesn't support direct sharing via URL
                    showToast('Open Instagram app to share! 📷');
                    navigator.clipboard?.writeText(shareUrl);
                    closeShare();
                    return;
                case 'messenger':
                    targetUrl = `fb-messenger://share/?link=${shareUrlEncoded}`;
                    break;
                case 'email':
                    targetUrl = `mailto:?subject=${encodeURIComponent('Check out this video on Loop!')}&body=${shareTextEncoded}%20${shareUrlEncoded}`;
                    break;
                case 'copy':
                    if (navigator.clipboard) {
                        navigator.clipboard.writeText(shareUrl).then(() => {
                            showToast('Link copied to clipboard! 🔗');
                        }).catch(() => {
                            showToast(`Link: ${shareUrl}`);
                        });
                    } else {
                        showToast(`Link: ${shareUrl}`);
                    }
                    // Update share count
                    video.shares++;
                    const videoItem = document.querySelector(`.video-item[data-video-id="${video.id}"]`);
                    const shareBtn = videoItem.querySelector('.share-btn .action-label');
                    if (shareBtn) {
                        shareBtn.textContent = formatNumber(video.shares);
                    }
                    closeShare();
                    return;
                case 'more':
                    // Use Web Share API if available
                    if (navigator.share) {
                        navigator.share({
                            title: 'Loop Video',
                            text: shareText,
                            url: shareUrl
                        }).then(() => {
                            showToast('Thanks for sharing! 📤');
                        }).catch(() => {
                            showToast('Share cancelled');
                        });
                    } else {
                        showToast('Web Share not supported on this browser');
                    }
                    closeShare();
                    return;
            }
            
            // Open share URL in new window
            if (targetUrl) {
                window.open(targetUrl, '_blank', 'width=600,height=400');
                
                // Update share count
                video.shares++;
                const videoItem = document.querySelector(`.video-item[data-video-id="${video.id}"]`);
                const shareBtn = videoItem.querySelector('.share-btn .action-label');
                if (shareBtn) {
                    shareBtn.textContent = formatNumber(video.shares);
                }
                
                showToast(`Shared to ${platform}! 📤`);
            }
            
            closeShare();
        }

        // Render messages
        function renderMessages() {
            const messagesList = document.getElementById('messagesList');
            
            messagesList.innerHTML = messagesData.map(msg => `
                <div class="message-item">
                    <div class="message-avatar">${msg.avatar}</div>
                    <div class="message-content">
                        <div class="message-header">
                            <span class="message-username">${msg.username}</span>
                            <span class="message-time">${msg.time}</span>
                        </div>
                        <div class="message-preview">${msg.message}</div>
                    </div>
                    ${msg.unread ? '<div class="unread-badge"></div>' : ''}
                </div>
            `).join('');
        }

        // Render trending videos
        function renderTrendingVideos() {
            const trendingGrid = document.getElementById('trendingGrid');
            const forYouGrid = document.getElementById('forYouGrid');
            
            // Generate trending items
            const trendingItems = videosData.slice(0, 6).map((video, index) => `
                <div class="trending-item">
                    <div class="trending-bg" style="background: ${video.background}"></div>
                    <div class="trending-info">
                        <div class="trending-views">👁 ${formatNumber((index + 1) * 125000)} views</div>
                    </div>
                </div>
            `).join('');
            
            trendingGrid.innerHTML = trendingItems;
            forYouGrid.innerHTML = trendingItems;
        }

        // Setup scroll detection
        function setupScrollDetection() {
            const container = document.getElementById('videosContainer');
            let isScrolling = false;
            
            container.addEventListener('scroll', () => {
                if (!isScrolling) {
                    isScrolling = true;
                    
                    setTimeout(() => {
                        const scrollPosition = container.scrollTop;
                        const videoHeight = window.innerHeight;
                        currentVideoIndex = Math.round(scrollPosition / videoHeight);
                        isScrolling = false;
                    }, 100);
                }
            });
        }

        // ========== CREATE FEATURES ==========

        // Recording variables
        let mediaRecorder = null;
        let recordedChunks = [];
        let recordingTimer = null;
        let recordingSeconds = 0;
        let cameraStream = null;
        let currentFacingMode = 'user';

        // Open recording
        async function openRecording() {
            closeCreate();
            document.getElementById('recordingModal').classList.add('active');
            document.getElementById('modalOverlay').classList.add('active');
            
            try {
                const constraints = {
                    video: { facingMode: currentFacingMode },
                    audio: true
                };
                
                cameraStream = await navigator.mediaDevices.getUserMedia(constraints);
                const preview = document.getElementById('cameraPreview');
                preview.srcObject = cameraStream;
                
                showToast('Camera ready! Tap to record 📹');
            } catch (error) {
                showToast('Camera access denied. Please enable camera permissions.');
                console.error('Camera error:', error);
                closeRecording();
            }
        }

        // Close recording
        function closeRecording() {
            if (cameraStream) {
                cameraStream.getTracks().forEach(track => track.stop());
                cameraStream = null;
            }
            if (recordingTimer) {
                clearInterval(recordingTimer);
                recordingTimer = null;
            }
            recordingSeconds = 0;
            document.querySelector('.recording-timer').textContent = '0:00';
            document.getElementById('recordingModal').classList.remove('active');
            document.getElementById('modalOverlay').classList.remove('active');
        }

        // Toggle recording
        function toggleRecording() {
            const btn = document.getElementById('startRecording');
            
            if (mediaRecorder && mediaRecorder.state === 'recording') {
                // Stop recording
                mediaRecorder.stop();
                btn.classList.remove('recording');
                document.querySelector('.recording-status').textContent = 'Processing video...';
                
                if (recordingTimer) {
                    clearInterval(recordingTimer);
                    recordingTimer = null;
                }
                
                showToast('Video recorded! Processing... 🎬');
            } else {
                // Start recording
                try {
                    recordedChunks = [];
                    mediaRecorder = new MediaRecorder(cameraStream, {
                        mimeType: 'video/webm;codecs=vp9'
                    });
                    
                    mediaRecorder.ondataavailable = (event) => {
                        if (event.data.size > 0) {
                            recordedChunks.push(event.data);
                        }
                    };
                    
                    mediaRecorder.onstop = () => {
                        const blob = new Blob(recordedChunks, { type: 'video/webm' });
                        simulateVideoProcessing(blob);
                    };
                    
                    mediaRecorder.start();
                    btn.classList.add('recording');
                    document.querySelector('.recording-status').textContent = 'Recording...';
                    
                    // Start timer
                    recordingSeconds = 0;
                    recordingTimer = setInterval(() => {
                        recordingSeconds++;
                        const minutes = Math.floor(recordingSeconds / 60);
                        const seconds = recordingSeconds % 60;
                        document.querySelector('.recording-timer').textContent = 
                            `${minutes}:${seconds.toString().padStart(2, '0')}`;
                    }, 1000);
                    
                    showToast('Recording started! 🔴');
                } catch (error) {
                    showToast('Recording failed. Please try again.');
                    console.error('Recording error:', error);
                }
            }
        }

        // Flip camera
        async function flipCamera() {
            currentFacingMode = currentFacingMode === 'user' ? 'environment' : 'user';
            
            if (cameraStream) {
                cameraStream.getTracks().forEach(track => track.stop());
            }
            
            try {
                const constraints = {
                    video: { facingMode: currentFacingMode },
                    audio: true
                };
                
                cameraStream = await navigator.mediaDevices.getUserMedia(constraints);
                const preview = document.getElementById('cameraPreview');
                preview.srcObject = cameraStream;
                
                showToast('Camera flipped! 🔄');
            } catch (error) {
                showToast('Could not flip camera');
                console.error('Flip camera error:', error);
            }
        }

        // Open upload
        function openUpload() {
            closeCreate();
            document.getElementById('videoFileInput').click();
        }

        // Handle video upload
        function handleVideoUpload(event) {
            const file = event.target.files[0];
            if (file && file.type.startsWith('video/')) {
                showUploadProgress(file);
            } else {
                showToast('Please select a valid video file');
            }
        }

        // Show upload progress
        function showUploadProgress(file) {
            document.getElementById('uploadModal').classList.add('active');
            document.getElementById('modalOverlay').classList.add('active');
            
            const fileName = file.name;
            document.getElementById('uploadStatus').textContent = `Uploading ${fileName}...`;
            
            // Simulate upload progress
            let progress = 0;
            const progressCircle = document.getElementById('progressCircle');
            const circumference = 339.292; // 2 * π * r (r = 54)
            
            const uploadInterval = setInterval(() => {
                progress += Math.random() * 15 + 5;
                if (progress >= 100) {
                    progress = 100;
                    clearInterval(uploadInterval);
                    
                    setTimeout(() => {
                        document.getElementById('uploadModal').classList.remove('active');
                        document.getElementById('modalOverlay').classList.remove('active');
                        showToast('Video uploaded successfully! 🎉');
                        document.getElementById('videoFileInput').value = '';
                    }, 1000);
                }
                
                document.getElementById('uploadPercentage').textContent = Math.round(progress) + '%';
                const offset = circumference - (progress / 100) * circumference;
                progressCircle.style.strokeDashoffset = offset;
            }, 300);
        }

        // Cancel upload
        function cancelUpload() {
            document.getElementById('uploadModal').classList.remove('active');
            document.getElementById('modalOverlay').classList.remove('active');
            document.getElementById('videoFileInput').value = '';
            showToast('Upload cancelled');
        }

        // Simulate video processing
        function simulateVideoProcessing(blob) {
            setTimeout(() => {
                closeRecording();
                showToast('Video ready! Upload to your profile? 🎬');
                // Here you would typically save or upload the blob
            }, 2000);
        }

        // Open live setup
        async function openLiveSetup() {
            closeCreate();
            document.getElementById('liveModal').classList.add('active');
            document.getElementById('modalOverlay').classList.add('active');
            
            try {
                const constraints = {
                    video: { facingMode: 'user' },
                    audio: true
                };
                
                const stream = await navigator.mediaDevices.getUserMedia(constraints);
                const preview = document.getElementById('livePreview');
                preview.srcObject = stream;
                
                showToast('Setup your live stream 🔴');
            } catch (error) {
                showToast('Camera access denied. Please enable camera permissions.');
                console.error('Live camera error:', error);
                closeLiveSetup();
            }
        }

        // Close live setup
        function closeLiveSetup() {
            const preview = document.getElementById('livePreview');
            if (preview.srcObject) {
                preview.srcObject.getTracks().forEach(track => track.stop());
                preview.srcObject = null;
            }
            document.getElementById('liveModal').classList.remove('active');
            document.getElementById('modalOverlay').classList.remove('active');
            document.getElementById('liveTitle').value = '';
        }

        // Start live stream
        function startLiveStream() {
            const title = document.getElementById('liveTitle').value.trim();
            
            if (!title) {
                showToast('Please enter a title for your live stream');
                return;
            }
            
            // Simulate starting live stream
            showToast('Going live in 3... 2... 1... 🔴');
            
            setTimeout(() => {
                closeLiveSetup();
                showToast('You are now LIVE! 🎥');
                // Here you would actually start the live stream
            }, 3000);
        }

        // Open template selection
        function openTemplateSelection() {
            closeCreate();
            document.getElementById('templateModal').classList.add('active');
            document.getElementById('modalOverlay').classList.add('active');
            renderTemplates();
        }

        // Close template selection
        function closeTemplateSelection() {
            document.getElementById('templateModal').classList.remove('active');
            document.getElementById('modalOverlay').classList.remove('active');
        }

        // Render templates
        function renderTemplates() {
            const templateGrid = document.getElementById('templateGrid');
            const templates = [
                { name: 'Transition', uses: '2.3M', gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
                { name: 'Dance', uses: '5.1M', gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
                { name: 'Tutorial', uses: '1.8M', gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
                { name: 'Comedy', uses: '3.7M', gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' },
                { name: 'Food', uses: '2.9M', gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' },
                { name: 'Travel', uses: '4.2M', gradient: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)' },
                { name: 'Fashion', uses: '3.5M', gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)' },
                { name: 'Fitness', uses: '2.1M', gradient: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)' }
            ];
            
            templateGrid.innerHTML = templates.map(template => `
                <div class="template-item" style="background: ${template.gradient}" onclick="selectTemplate('${template.name}')">
                    <div class="template-overlay">
                        <div class="template-name">${template.name}</div>
                        <div class="template-uses">${template.uses} uses</div>
                    </div>
                </div>
            `).join('');
        }

        // Select template
        function selectTemplate(templateName) {
            closeTemplateSelection();
            showToast(`${templateName} template selected! Start recording 🎬`);
            // Here you would open the camera with the selected template
            setTimeout(() => {
                openRecording();
            }, 500);
        }

        // Initialize app when DOM is ready
        document.addEventListener('DOMContentLoaded', init);

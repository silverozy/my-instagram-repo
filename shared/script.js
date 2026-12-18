<script>
  function openMutualsModal() {
    document.getElementById('mutualsModal').style.display = 'flex';
  }

  function closeMutualsModal() {
    document.getElementById('mutualsModal').style.display = 'none';
  }

  // Optional: Close modal if user clicks outside the white box
  window.onclick = function(event) {
    let modal = document.getElementById('mutualsModal');
    if (event.target === modal) {
      modal.style.display = 'none';
    }
  }
</script>
  <script>
  const highlightsData = {
    travel: [
      {
        image: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=600&h=900&fit=crop",
        time: "2h",
        repostUser: "vy_wxyz",
        repostAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50&h=50&fit=crop",
        repostUrl: "https://tumblr.com",
        music: null,
        liked: true // Starts with the orange heart active like the screenshot
      },
      {
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=900&fit=crop",
        time: "14w",
        repostUser: null,
        repostAvatar: null,
        repostUrl: null,
        music: "Ozzy Osbourne · No More Tears",
        liked: false
      }
    ],
    music: [
      {
        image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&h=900&fit=crop",
        time: "6w",
        repostUser: "vinyl.club",
        repostAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop",
        repostUrl: "https://tumblr.com",
        music: "Deftones · Sextape",
        liked: false
      }
    ],
    coffee: [
      {
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=900&fit=crop",
        time: "3d",
        repostUser: null,
        repostAvatar: null,
        repostUrl: null,
        music: "Laufey · From The Start",
        liked: false
      }
    ]
  };

  let activeSlides = [];
  let currentSlide = 0;
  let slideTimer = null;
  const SLIDE_DURATION = 4500;
  let slideStartTime = 0;
  let remainingTime = SLIDE_DURATION;
  let isPaused = false;

  function openHighlightModal(highlightKey = 'travel') {
    activeSlides = highlightsData[highlightKey] || highlightsData.travel;
    currentSlide = 0;
    isPaused = false;

    const barsContainer = document.getElementById('storyProgressBars');
    barsContainer.innerHTML = '';
    activeSlides.forEach((_, idx) => {
      const bar = document.createElement('div');
      bar.className = 'progress-bar';
      bar.innerHTML = `<div class="progress-fill" id="fill-${idx}"></div>`;
      barsContainer.appendChild(bar);
    });

    document.getElementById('highlightModal').style.display = 'flex';
    renderSlide(SLIDE_DURATION);
  }

  function closeHighlightModal() {
    document.getElementById('highlightModal').style.display = 'none';
    clearTimeout(slideTimer);
  }

  function renderSlide(duration) {
    clearTimeout(slideTimer);

    if (currentSlide < 0) currentSlide = 0;
    if (currentSlide >= activeSlides.length) {
      closeHighlightModal();
      return;
    }

    const slide = activeSlides[currentSlide];
    remainingTime = duration;
    slideStartTime = Date.now();

    // Image & Timestamp
    document.getElementById('activeStoryImage').src = slide.image;
    document.getElementById('storyTimeLabel').textContent = slide.time;

    // Repost Line (Arrows + Mini Avatar + Username)
    const repostTag = document.getElementById('storyRepostTag');
    if (slide.repostUser) {
      document.getElementById('storyRepostUser').textContent = slide.repostUser;
      document.getElementById('storyRepostAvatar').src = slide.repostAvatar || '';
      repostTag.href = slide.repostUrl || '#';
      repostTag.style.display = 'inline-flex';
    } else {
      repostTag.style.display = 'none';
    }

    // Music Cue
    const musicBox = document.getElementById('storyMusicBox');
    if (slide.music) {
      document.getElementById('storyMusicText').textContent = slide.music;
      musicBox.style.display = 'flex';
    } else {
      musicBox.style.display = 'none';
    }

    // Heart Button State
    const likeBtn = document.getElementById('storyLikeBtn');
    if (slide.liked) {
      likeBtn.classList.add('liked');
    } else {
      likeBtn.classList.remove('liked');
    }

    // Progress Bars
    activeSlides.forEach((_, i) => {
      const fill = document.getElementById(`fill-${i}`);
      if (!fill) return;
      fill.style.transition = 'none';

      if (i < currentSlide) {
        fill.style.width = '100%';
      } else if (i === currentSlide) {
        if (duration === SLIDE_DURATION) fill.style.width = '0%';
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            fill.style.transition = `width ${duration}ms linear`;
            fill.style.width = '100%';
          });
        });
      } else {
        fill.style.width = '0%';
      }
    });

    if (!isPaused) {
      slideTimer = setTimeout(() => {
        currentSlide++;
        renderSlide(SLIDE_DURATION);
      }, duration);
    }
  }

  function toggleStoryLike() {
    const slide = activeSlides[currentSlide];
    if (!slide) return;
    slide.liked = !slide.liked;
    document.getElementById('storyLikeBtn').classList.toggle('liked', slide.liked);
  }

  function pauseStory() {
    if (isPaused || document.getElementById('highlightModal').style.display === 'none') return;
    isPaused = true;
    clearTimeout(slideTimer);

    const elapsed = Date.now() - slideStartTime;
    remainingTime = Math.max(0, remainingTime - elapsed);

    const fill = document.getElementById(`fill-${currentSlide}`);
    if (fill) {
      const computedWidth = window.getComputedStyle(fill).width;
      fill.style.transition = 'none';
      fill.style.width = computedWidth;
    }
  }

  function resumeStory() {
    if (!isPaused || document.getElementById('highlightModal').style.display === 'none') return;
    if (document.activeElement === document.getElementById('storyReplyInput')) return;

    isPaused = false;
    renderSlide(remainingTime);
  }

  function nextSlide() {
    isPaused = false;
    currentSlide++;
    renderSlide(SLIDE_DURATION);
  }

  function prevSlide() {
    isPaused = false;
    currentSlide = Math.max(0, currentSlide - 1);
    renderSlide(SLIDE_DURATION);
  }

  function sendStoryMessage() {
    const input = document.getElementById('storyReplyInput');
    if (!input.value.trim()) return;
    input.value = '';
    input.placeholder = 'Sent!';
    setTimeout(() => {
      input.placeholder = 'Send message';
      resumeStory();
    }, 1200);
  }

  window.addEventListener('click', function(event) {
    const storyModal = document.getElementById('highlightModal');
    if (event.target === storyModal) {
      closeHighlightModal();
    }
  });
</script>
  <script>
  // Editing the single posts
  const postsDatabase = {
    post1: {
      images: [
        "https://silverozy.github.io/the-instagram-pages/daphne/37.jpg.png.jpg?w=800&h=800&fit=crop",
        "https://silverozy.github.io/the-instagram-pages/daphne/38.jpg.png.png?w=800&h=800&fit=crop",
        "https://silverozy.github.io/the-instagram-pages/daphne/39.jpg.png.png?w=800&h=800&fit=crop",
        "https://silverozy.github.io/the-instagram-pages/daphne/40.jpg.png.png?w=800&h=800&fit=crop",
        "https://silverozy.github.io/the-instagram-pages/daphne/41.jpg.png.jpg?w=800&h=800&fit=crop",
        "https://silverozy.github.io/the-instagram-pages/daphne/42.jpg.png.png?w=800&h=800&fit=crop"
      ],
      // Tagged people coordinates per slide (x and y percentages from top-left)
      imageTags: [
  [
    {
      "name": "k_th",
      "x": 92,
      "y": 97
    }
  ],
  [
    {
      "name": "k_th",
      "x": 88,
      "y": 96
    }
  ],
  [],
  [
    {
      "name": "vera.ig.handle",
      "x": 87,
      "y": 96
    },
    {
      "name": "chantel.ig.handle",
      "x": 11,
      "y": 91
    }
  ],
  [
    {
      "name": "k_th",
      "x": 86,
      "y": 92
    }
  ]
],
      caption: "back home <:",
      time: "4 DAYS AGO",
      likes: "648 likes",
      liked: false,
      comments: [
        { user: "chantel.ig.handle", pic: "https://silverozy.github.io/the-instagram-pages/daphne/1027454102483035447.jpg?w=50&h=50&fit=crop", text: "ugh, we look so good", time: "4d" },
        { user: "vera.ig.handle", pic: "https://silverozy.github.io/the-instagram-pages/daphne/1133570168725141139.jpg?w=50&h=50&fit=crop", text: "prettyyy!", time: "4d" }
      ]
    },
    post2: {
      images: [
        "https://silverozy.github.io/the-instagram-pages/daphne/36.jpg.png.jpg?w=800&h=800&fit=crop",
        "https://silverozy.github.io/the-instagram-pages/daphne/candle as cigarette.jpg?w=800&h=800&fit=crop",
        "https://silverozy.github.io/the-instagram-pages/daphne/Cinnamon Roll cake (1).jpg?w=800&h=800&fit=crop",
        "https://silverozy.github.io/the-instagram-pages/daphne/trio photo on lift.jpg?w=800&h=800&fit=crop",
        "https://silverozy.github.io/the-instagram-pages/daphne/belle plagne.jpg?w=800&h=800&fit=crop",
        "https://silverozy.github.io/the-instagram-pages/daphne/snow in hair.jpg?w=800&h=800&fit=crop",
        "https://silverozy.github.io/the-instagram-pages/daphne/love love love.jpg?w=800&h=800&fit=crop",
        "https://silverozy.github.io/the-instagram-pages/daphne/san francisco's lullabies.jpg?w=800&h=800&fit=crop"
      ],
      imageTags: [
  [],
  [],
  [],
  [
    {
      "name": "k_th",
      "x": 15,
      "y": 45
    },
    {
      "name": "pjm",
      "x": 65,
      "y": 55
    }
  ],
  [],
  [],
  [
    {
      "name": "k_th",
      "x": 50,
      "y": 45
    }
  ],
  [
    {
      "name": "vera.ig.handle",
      "x": 25,
      "y": 78
    },
    {
      "name": "asher.hemsley",
      "x": 76,
      "y": 61
    },
    {
      "name": "its_nate_",
      "x": 73,
      "y": 97
    },
    {
      "name": "chantel.ig.handle",
      "x": 52,
      "y": 82
    },
    {
      "name": "k_th",
      "x": 48,
      "y": 57
    },
    {
      "name": "pjm",
      "x": 33,
      "y": 60
    }
  ]
],
      caption: "d-3 (happy birthday to me)",
      time: "5 DAYS AGO",
      likes: "892 likes",
      liked: true,
      comments: []
    },
    post3: {
      images: [
        "https://silverozy.github.io/the-instagram-pages/daphne/35.jpg.png.png?w=800&h=800&fit=crop",
        "https://silverozy.github.io/the-instagram-pages/daphne/1002050985861936705.jpg?w=800&h=800&fit=crop",
        "https://silverozy.github.io/the-instagram-pages/daphne/1145673592708572856.jpg?w=800&h=800&fit=crop",
        "https://silverozy.github.io/the-instagram-pages/daphne/646477721568171112.jpg?w=800&h=800&fit=crop",
        "https://silverozy.github.io/the-instagram-pages/daphne/842102830369877615.jpg?w=800&h=800&fit=crop",
        "https://silverozy.github.io/the-instagram-pages/daphne/friends aesthetic.jpg?w=800&h=800&fit=crop",
        "https://silverozy.github.io/the-instagram-pages/daphne/willow hale.jpg?w=800&h=800&fit=crop"
      ],
      imageTags: [
  [
    {
      "name": "velvet.nights",
      "x": 50,
      "y": 45
    }
  ],
  [
    {
      "name": "its_nate_",
      "x": 25,
      "y": 99
    },
    {
      "name": "asher.hemsley",
      "x": 67,
      "y": 97
    }
  ],
  null,
  null,
  null,
  null,
  [
    {
      "name": "k_th",
      "x": 68,
      "y": 98
    }
  ]
],
      caption: "d-2",
      time: "6 DAYS AGO",
      likes: "502 likes",
      liked: true,
      comments: []
    },
    post4: {
      images: [
        "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&h=800&fit=crop"
      ],
      imageTags: [
        [ { name: "velvet.nights", x: 50, y: 45 } ]
      ],
      caption: "Late night records and ambient soundscapes. 🎧✨",
      time: "5 DAYS AGO",
      likes: "892 likes",
      liked: true,
      comments: [
        { user: "vinyl.club", pic: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop", text: "what track is playing??", time: "3d" }
      ]
    },
    post5: {
      images: [
        "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&h=800&fit=crop"
      ],
      imageTags: [
        [ { name: "velvet.nights", x: 50, y: 45 } ]
      ],
      caption: "Late night records and ambient soundscapes. 🎧✨",
      time: "5 DAYS AGO",
      likes: "892 likes",
      liked: true,
      comments: [
        { user: "vinyl.club", pic: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop", text: "what track is playing??", time: "3d" }
      ]
    },
    post6: {
      images: [
        "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&h=800&fit=crop"
      ],
      imageTags: [
        [ { name: "velvet.nights", x: 50, y: 45 } ]
      ],
      caption: "Late night records and ambient soundscapes. 🎧✨",
      time: "5 DAYS AGO",
      likes: "892 likes",
      liked: true,
      comments: [
        { user: "vinyl.club", pic: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop", text: "what track is playing??", time: "3d" }
      ]
    },
    post7: {
      images: [
        "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&h=800&fit=crop"
      ],
      imageTags: [
        [ { name: "velvet.nights", x: 50, y: 45 } ]
      ],
      caption: "Late night records and ambient soundscapes. 🎧✨",
      time: "5 DAYS AGO",
      likes: "892 likes",
      liked: true,
      comments: [
        { user: "vinyl.club", pic: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop", text: "what track is playing??", time: "3d" }
      ]
    },
    post8: {
      images: [
        "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&h=800&fit=crop"
      ],
      imageTags: [
        [ { name: "velvet.nights", x: 50, y: 45 } ]
      ],
      caption: "Late night records and ambient soundscapes. 🎧✨",
      time: "5 DAYS AGO",
      likes: "892 likes",
      liked: true,
      comments: [
        { user: "vinyl.club", pic: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop", text: "what track is playing??", time: "3d" }
      ]
    },
    post9: {
      images: [
        "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&h=800&fit=crop"
      ],
      imageTags: [
        [ { name: "velvet.nights", x: 50, y: 45 } ]
      ],
      caption: "Late night records and ambient soundscapes. 🎧✨",
      time: "5 DAYS AGO",
      likes: "892 likes",
      liked: true,
      comments: [
        { user: "vinyl.club", pic: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop", text: "what track is playing??", time: "3d" }
      ]
    },
    post10: {
      images: [
        "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&h=800&fit=crop"
      ],
      imageTags: [
        [ { name: "velvet.nights", x: 50, y: 45 } ]
      ],
      caption: "Late night records and ambient soundscapes. 🎧✨",
      time: "5 DAYS AGO",
      likes: "892 likes",
      liked: true,
      comments: [
        { user: "vinyl.club", pic: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop", text: "what track is playing??", time: "3d" }
      ]
    },
    post11: {
      images: [
        "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&h=800&fit=crop"
      ],
      imageTags: [
        [ { name: "velvet.nights", x: 50, y: 45 } ]
      ],
      caption: "Late night records and ambient soundscapes. 🎧✨",
      time: "5 DAYS AGO",
      likes: "892 likes",
      liked: true,
      comments: [
        { user: "vinyl.club", pic: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop", text: "what track is playing??", time: "3d" }
      ]
    },
    post12: {
      images: [
        "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&h=800&fit=crop"
      ],
      imageTags: [
        [ { name: "velvet.nights", x: 50, y: 45 } ]
      ],
      caption: "Late night records and ambient soundscapes. 🎧✨",
      time: "5 DAYS AGO",
      likes: "892 likes",
      liked: true,
      comments: [
        { user: "vinyl.club", pic: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop", text: "what track is playing??", time: "3d" }
      ]
    },
    post13: {
      images: [
        "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&h=800&fit=crop"
      ],
      imageTags: [
        [ { name: "velvet.nights", x: 50, y: 45 } ]
      ],
      caption: "Late night records and ambient soundscapes. 🎧✨",
      time: "5 DAYS AGO",
      likes: "892 likes",
      liked: true,
      comments: [
        { user: "vinyl.club", pic: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop", text: "what track is playing??", time: "3d" }
      ]
    },
    post14: {
      images: [
        "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&h=800&fit=crop"
      ],
      imageTags: [
        [ { name: "velvet.nights", x: 50, y: 45 } ]
      ],
      caption: "Late night records and ambient soundscapes. 🎧✨",
      time: "5 DAYS AGO",
      likes: "892 likes",
      liked: true,
      comments: [
        { user: "vinyl.club", pic: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop", text: "what track is playing??", time: "3d" }
      ]
    }
  };

  let activePostId = null;
  let activeModalSlide = 0;
  let areTagsVisible = false;

  function openPostModal(postId) {
    activePostId = postId;
    activeModalSlide = 0;
    areTagsVisible = false;
    const post = postsDatabase[postId];
    if (!post) return;

    // Populate caption & metadata
    document.getElementById('modalCaptionContent').textContent = post.caption;
    document.getElementById('modalPostTime').textContent = post.time;
    document.getElementById('modalLikesCount').textContent = post.likes;

    // Like button state
    const likeBtn = document.querySelector('.action-icon-btn');
    if (post.liked) likeBtn.classList.add('liked');
    else likeBtn.classList.remove('liked');

    // Populate comment hints
    const commentsList = document.getElementById('modalCommentsList');
    commentsList.innerHTML = '';
    post.comments.forEach(c => {
      const row = document.createElement('div');
      row.className = 'modal-comment-row';
      row.innerHTML = `
        <img src="${c.pic}" alt="${c.user}" class="comment-user-pic">
        <div class="comment-content">
          <strong>${c.user}</strong> <span>${c.text}</span>
          <span class="comment-time">${c.time}</span>
        </div>
      `;
      commentsList.appendChild(row);
    });

    renderModalSlide();
    document.getElementById('postModal').style.display = 'flex';
  }

  function closePostModal() {
    document.getElementById('postModal').style.display = 'none';
  }

  function renderModalSlide() {
    const post = postsDatabase[activePostId];
    if (!post) return;

    document.getElementById('modalActiveImage').src = post.images[activeModalSlide];

    // Reset tag overlay state when changing slides
    areTagsVisible = false;
    const tagsContainer = document.getElementById('modalTagsContainer');
    if (tagsContainer) tagsContainer.classList.remove('active');
    
    const tagToggleBtn = document.querySelector('.tag-toggle-btn');
    if (tagToggleBtn) {
      tagToggleBtn.style.background = 'rgba(0, 0, 0, 0.7)';
      tagToggleBtn.style.color = '#fff';
    }

// Populate tags for current slide
const img = document.getElementById('modalActiveImage');

img.onload = renderImageTags;

if (img.complete && img.naturalWidth) {
  renderImageTags();
}
    isTagEditMode = false;
document.querySelector('.tag-edit-btn').textContent = 'Edit tags';

    // Show/hide carousel arrows based on image count
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    if (post.images.length > 1) {
      prevBtn.style.display = activeModalSlide > 0 ? 'flex' : 'none';
      nextBtn.style.display = activeModalSlide < post.images.length - 1 ? 'flex' : 'none';
    } else {
      prevBtn.style.display = 'none';
      nextBtn.style.display = 'none';
    }

    // Render dots
    const dotsContainer = document.getElementById('modalDotsContainer');
    dotsContainer.innerHTML = '';
    if (post.images.length > 1) {
      post.images.forEach((_, idx) => {
        const dot = document.createElement('div');
        dot.className = `modal-dot ${idx === activeModalSlide ? 'active' : ''}`;
        dotsContainer.appendChild(dot);
      });
    }
  }

  function toggleImageTags() {
    areTagsVisible = !areTagsVisible;
    const overlay = document.getElementById('modalTagsContainer');
    if (overlay) overlay.classList.toggle('active', areTagsVisible);
    
    const btn = document.querySelector('.tag-toggle-btn');
    if (btn) {
      btn.style.background = areTagsVisible ? 'rgba(255, 255, 255, 0.9)' : 'rgba(0, 0, 0, 0.7)';
      btn.style.color = areTagsVisible ? '#000' : '#fff';
    }
  }

  function nextModalSlide() {
    const post = postsDatabase[activePostId];
    if (activeModalSlide < post.images.length - 1) {
      activeModalSlide++;
      renderModalSlide();
    }
  }

  function prevModalSlide() {
    if (activeModalSlide > 0) {
      activeModalSlide--;
      renderModalSlide();
    }
  }

  function toggleModalLike() {
    const post = postsDatabase[activePostId];
    if (!post) return;
    post.liked = !post.liked;
    const likeBtn = document.querySelector('.action-icon-btn');
    likeBtn.classList.toggle('liked', post.liked);
  }

  function openFullCommentsModal() {
    alert("Opening full comments drawer / popup view!");
  }

  // Close modal on outside background click
  window.addEventListener('click', function(event) {
    const overlay = document.getElementById('postModal');
    if (event.target === overlay) {
      closePostModal();
    }
  });
</script>
  <script>
  function toggleBioMusic() {
    const audio = document.getElementById('bioAudioPlayer');
    const svg = document.getElementById('bioMusicSvg');
    const pill = document.getElementById('bioMusicPill');

    if (audio.paused) {
      audio.play().then(() => {
        // Switch to Pause icon
        svg.innerHTML = '<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>';
        pill.classList.add('playing');
      }).catch(err => {
        console.log("Audio playback blocked or failed:", err);
      });
    } else {
      audio.pause();
      // Switch back to Play icon
      svg.innerHTML = '<polygon points="5 3 19 12 5 21 5 3"></polygon>';
      pill.classList.remove('playing');
    }
  }

  // Automatically reset icon when the audio track ends
  document.getElementById('bioAudioPlayer').addEventListener('ended', function() {
    const svg = document.getElementById('bioMusicSvg');
    const pill = document.getElementById('bioMusicPill');
    svg.innerHTML = '<polygon points="5 3 19 12 5 21 5 3"></polygon>';
    pill.classList.remove('playing');
  });
</script>
        <script>
  function openThemeModal() {
    document.getElementById('themeModal').style.display = 'flex';
    
    // Check current active mode for radio button state
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    document.getElementById('lightRadio').checked = (currentTheme === 'light');
    document.getElementById('darkRadio').checked = (currentTheme === 'dark');
  }

  function closeThemeModal() {
    document.getElementById('themeModal').style.display = 'none';
  }

  function setTheme(mode) {
    if (mode === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('ig_theme', 'dark');
      document.getElementById('darkRadio').checked = true;
    } else {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('ig_theme', 'light');
      document.getElementById('lightRadio').checked = true;
    }
    // Automatically close popup once a choice is made
    closeThemeModal();
  }

  // On page load: Check if user has already chosen a theme before
  window.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('ig_theme');
    
    if (savedTheme) {
      // If they already chose previously, keep modal hidden and apply preference
      document.getElementById('themeModal').style.display = 'none';
      if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
      }
    } else {
      // If it's their very first time visiting, keep the modal visible (popup banner)
      document.getElementById('themeModal').style.display = 'flex';
      document.getElementById('lightRadio').checked = true;
    }
  });

  // Close popup when clicking the blurred background outside the card
  window.addEventListener('click', function(event) {
    const overlay = document.getElementById('themeModal');
    if (event.target === overlay) {
      closeThemeModal();
    }
  });
</script>
<script>
function switchTab(gridId, event) {
    // Hide all grids
    document.getElementById('postsGrid').style.display = 'none';
    document.getElementById('taggedGrid').style.display = 'none';

    // Show the selected grid
    document.getElementById(gridId).style.display = 'grid';

    // Remove active class from all tabs
    let tabs = document.querySelectorAll('.ig-tab');
    tabs.forEach(tab => tab.classList.remove('active'));

    // Add active class to the clicked tab
    event.currentTarget.classList.add('active');
  }
  let isTagEditMode = false;

// Calculate the actual visible photograph dimensions
function getDisplayedImageBounds() {
  const img = document.getElementById('modalActiveImage');
  const pane = document.querySelector('.ig-modal-media-pane');

  if (!img || !pane || !img.naturalWidth) return null;

  const imgRect = img.getBoundingClientRect();
  const paneRect = pane.getBoundingClientRect();

  const imageRatio = img.naturalWidth / img.naturalHeight;
  const containerRatio = imgRect.width / imgRect.height;

  let width, height;

  if (imageRatio > containerRatio) {
    width = imgRect.width;
    height = width / imageRatio;
  } else {
    height = imgRect.height;
    width = height * imageRatio;
  }

  return {
    left: imgRect.left - paneRect.left + (imgRect.width - width) / 2,
    top: imgRect.top - paneRect.top + (imgRect.height - height) / 2,
    width,
    height
  };
}

// Activate or deactivate editing
function toggleTagEditMode() {
  isTagEditMode = !isTagEditMode;

  const img = document.getElementById('modalActiveImage');
  const btn = document.querySelector('.tag-edit-btn');
  const overlay = document.getElementById('modalTagsContainer');

  img.classList.toggle('tag-editing', isTagEditMode);

  btn.textContent = isTagEditMode ? 'Done editing' : 'Edit tags';

  if (overlay) {
    overlay.classList.toggle('active', isTagEditMode || areTagsVisible);
  }
}

// Click on the photograph to add a tag
function addImageTag(event) {
  if (!isTagEditMode) return;

  const bounds = getDisplayedImageBounds();
  if (!bounds) return;

  const pane = document.querySelector('.ig-modal-media-pane');
  const paneRect = pane.getBoundingClientRect();

  const clickX = event.clientX - paneRect.left;
  const clickY = event.clientY - paneRect.top;

  // Ignore clicks outside the actual photograph
  if (
    clickX < bounds.left ||
    clickX > bounds.left + bounds.width ||
    clickY < bounds.top ||
    clickY > bounds.top + bounds.height
  ) return;

  const username = prompt("Enter the username you want to tag:");

  if (!username || !username.trim()) return;

  const post = postsDatabase[activePostId];

  if (!post.imageTags) {
    post.imageTags = [];
  }

  if (!post.imageTags[activeModalSlide]) {
    post.imageTags[activeModalSlide] = [];
  }

  // Automatically calculate the percentages
  const x = Math.round(((clickX - bounds.left) / bounds.width) * 100);
  const y = Math.round(((clickY - bounds.top) / bounds.height) * 100);

  post.imageTags[activeModalSlide].push({
    name: username.trim().replace(/^@/, ''),
    x,
    y
  });

  areTagsVisible = true;

  renderImageTags();

  console.log(`Tag added: @${username} at x:${x}, y:${y}`);
}

// Display the tags in their correct positions
function renderImageTags() {
  const post = postsDatabase[activePostId];
  const overlay = document.getElementById('modalTagsContainer');

  if (!post || !overlay) return;

  const bounds = getDisplayedImageBounds();
  if (!bounds) return;

  overlay.innerHTML = '';

  const currentTags = post.imageTags?.[activeModalSlide] || [];

  currentTags.forEach(tag => {
    const pill = document.createElement('div');

    pill.className = 'image-tag-pill';
    pill.textContent = '@' + tag.name;

    pill.style.left =
      `${bounds.left + bounds.width * tag.x / 100}px`;

    pill.style.top =
      `${bounds.top + bounds.height * tag.y / 100}px`;

    pill.onclick = (e) => {
      e.stopPropagation();
      if (!isTagEditMode) {
        alert(`Visiting profile: @${tag.name}`);
      }
    };

    overlay.appendChild(pill);
  });

  overlay.classList.toggle(
    'active',
    areTagsVisible || isTagEditMode
  );
}

// Copy all tag coordinates for the current post
async function copyAllPostTags() {
  const post = postsDatabase[activePostId];

  if (!post) return;

  const tagCode = JSON.stringify(post.imageTags, null, 2);

  try {
    await navigator.clipboard.writeText(tagCode);
    alert("Tag coordinates copied! You can now paste them into your postsDatabase.");
  } catch (error) {
    prompt("Copy your tag coordinates:", tagCode);
  }
}
</script>

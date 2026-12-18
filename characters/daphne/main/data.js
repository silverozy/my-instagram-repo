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

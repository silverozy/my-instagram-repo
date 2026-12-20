const highlightsData = {
    theflower: [
      {
        image: "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/highlights/highlight-1/1-1.jpg?w=600&h=900&fit=crop",
        time: "23 June 20##",
        music: null,
        liked: true // Starts with the orange heart active like the screenshot
      },
        {
        image: "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/highlights/highlight-1/1-2.jpg?w=600&h=900&fit=crop",
        time: "13 July 20##",
        music: "Ana Mena, Guè · Acquamarina",
        liked: true // Starts with the orange heart active like the screenshot
      },
        {
        image: "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/highlights/highlight-1/1-3.jpg?w=600&h=900&fit=crop",
        time: "16 August 20##",
        music: null,
        liked: true // Starts with the orange heart active like the screenshot
      },
        {
        image: "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/highlights/highlight-1/1-4.jpg?w=600&h=900&fit=crop",
        time: "9 September 20##",
        music: null,
        liked: true // Starts with the orange heart active like the screenshot
      },
        {
        image: "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/highlights/highlight-1/1-5.jpg?w=600&h=900&fit=crop",
        time: "12 September 20##",
        music: "Pink Floyd · Shine On You Crazy Diamond",
        liked: false
      },
        {
        image: "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/highlights/highlight-1/1-1.jpg?w=600&h=900&fit=crop",
        time: "15 September 20##",
        music: null,
        liked: false 
      },
        {
        image: "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/highlights/highlight-1/1-1.jpg?w=600&h=900&fit=crop",
        time: "04 March 20##",
        music: "Bruce Springsteen · Sad Eyes",
        liked: true // Starts with the orange heart active like the screenshot
      },
        {
        image: "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/highlights/highlight-1/1-1.jpg?w=600&h=900&fit=crop",
        time: "25 April 20##",
        music: null,
        liked: true // Starts with the orange heart active like the screenshot
      },
        {
        image: "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/highlights/highlight-1/1-1.jpg?w=600&h=900&fit=crop",
        time: "3 May 20##",
        music: "R.E.M. · Shiny Happy People",
        liked: true // Starts with the orange heart active like the screenshot
      },
        {
        image: "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/highlights/highlight-1/1-1.jpg?w=600&h=900&fit=crop",
        time: "8 October 20##",
        music: null,
        liked: true // Starts with the orange heart active like the screenshot
      },
        {
        image: "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/highlights/highlight-1/1-1.jpg?w=600&h=900&fit=crop",
        time: "29 October 20##",
        music: null,
        liked: true // Starts with the orange heart active like the screenshot
      },
        {
        image: "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/highlights/highlight-1/1-1.jpg?w=600&h=900&fit=crop",
        time: "23 November 20##",
        music: "Amelia Moore · see through",
        liked: true // Starts with the orange heart active like the screenshot
      },
        {
        image: "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/highlights/highlight-1/1-1.jpg?w=600&h=900&fit=crop",
        time: "31 December 20##",
        music: "Sheryl Crow · Run, Baby, Run",
        liked: true // Starts with the orange heart active like the screenshot
      },
        {
        image: "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/highlights/highlight-1/1-1.jpg?w=600&h=900&fit=crop",
        time: "03 January 20##",
        music: null,
        liked: true // Starts with the orange heart active like the screenshot
      }
    ],
    flowerbed: [
      {
        image: "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/highlights/highlight-1/1-1.jpg?w=600&h=900&fit=crop",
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
        image: "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/highlights/highlight-1/1-1.jpg?w=600&h=900&fit=crop",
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
        "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-14-1.jpg?w=800&h=800&fit=crop",
        "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-14-2.png?w=800&h=800&fit=crop",
        "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-14-3.png?w=800&h=800&fit=crop",
        "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-14-4.png?w=800&h=800&fit=crop",
        "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-14-5.jpg?w=800&h=800&fit=crop",
        "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-14-6.png?w=800&h=800&fit=crop"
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
        "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-13-1.jpg?w=800&h=800&fit=crop",
        "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-13-2.jpg?w=800&h=800&fit=crop",
        "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-13-3.jpg?w=800&h=800&fit=crop",
        "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-13-4.jpg?w=800&h=800&fit=crop",
        "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-13-5.jpg?w=800&h=800&fit=crop",
        "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-13-6.jpg?w=800&h=800&fit=crop",
        "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-13-7.jpg?w=800&h=800&fit=crop",
        "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-13-8.jpg?w=800&h=800&fit=crop"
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
        "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-12-1.png?w=800&h=800&fit=crop",
        "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-12-2.jpg?w=800&h=800&fit=crop",
        "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-12-3.jpg?w=800&h=800&fit=crop",
        "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-12-4.jpg?w=800&h=800&fit=crop",
        "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-12-5.jpg?w=800&h=800&fit=crop",
        "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-12-6.jpg?w=800&h=800&fit=crop",
        "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-12-7.jpg?w=800&h=800&fit=crop"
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
        "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-11-1.png?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-11-2.jpg?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-11-3.jpg?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-11-4.jpg?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-11-5.jpg?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-11-6.jpg?w=800&h=800&fit=crop"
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
        "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-10-1.jpg?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-10-2.png?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-10-3.png?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-10-4.jpg?w=800&h=800&fit=crop"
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
        "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-9-1.png?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-9-2.png?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-9-3.jpeg?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-9-4.jpeg?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-9-5.jpeg?w=800&h=800&fit=crop"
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
        "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-8-1.png?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-8-2.png?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-8-3.jpg?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-8-4.jpg?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-8-5.jpg?w=800&h=800&fit=crop"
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
        "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-7-1.jpg?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-7-2.png?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-7-3.png?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-7-4.png?w=800&h=800&fit=crop"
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
        "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-6-1.png?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-6-2.jpg?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-6-3.png?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-6-4.jpg?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-6-5.jpg?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-6-6.jpg?w=800&h=800&fit=crop"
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
        "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-5-1.png?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-5-2.png?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-5-3.png?w=800&h=800&fit=crop"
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
        "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-4.png?w=800&h=800&fit=crop"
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
        "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-3-1.png?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-3-2.jpg?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-3-3.jpg?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-3-4.jpg?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-3-5.jpg?w=800&h=800&fit=crop"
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
        "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-2-1.png?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-2-2.png?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-2-3.png?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-2-4.png?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-2-5.png?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-2-6.png?w=800&h=800&fit=crop"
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
        "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-1-1.png?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-1-2.png?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-1-3.jpg?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-1-4.jpg?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-1-5.jpg?w=800&h=800&fit=crop",
          "https://silverozy.github.io/my-instagram-repo/characters/daphne/main/images/post-1-6.jpg?w=800&h=800&fit=crop"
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

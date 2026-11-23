'use strict';
// Issue 03 / December 2026. Studio sources accompany every question.
const seenQuizQuestions=[
  {
    "mode": "all",
    "q": "Who directed Home Alone (1990)?",
    "options": [
      "Jon Favreau",
      "Chris Columbus",
      "Frank Capra",
      "Henry Selick"
    ],
    "answer": 1,
    "note": "Home Alone (1990) was directed by Chris Columbus.",
    "source": "https://family.20thcenturystudios.com/movies/home-alone",
    "edition": "issue03-december-2026"
  },
  {
    "mode": "all",
    "q": "Who directed Elf (2003)?",
    "options": [
      "Frank Capra",
      "Henry Selick",
      "Robert Zemeckis",
      "Jon Favreau"
    ],
    "answer": 3,
    "note": "Elf (2003) was directed by Jon Favreau.",
    "source": "https://www.warnerbros.com/movies/elf",
    "edition": "issue03-december-2026"
  },
  {
    "mode": "all",
    "q": "Who directed It’s a Wonderful Life (1946)?",
    "options": [
      "Frank Capra",
      "Henry Selick",
      "Robert Zemeckis",
      "Tommy Wirkola"
    ],
    "answer": 0,
    "note": "It’s a Wonderful Life (1946) was directed by Frank Capra.",
    "source": "https://www.swank.com/business/details/14771-its-a-wonderful-life",
    "edition": "issue03-december-2026"
  },
  {
    "mode": "all",
    "q": "Who directed The Nightmare Before Christmas (1993)?",
    "options": [
      "Robert Zemeckis",
      "Tommy Wirkola",
      "Henry Selick",
      "Tony Gilroy"
    ],
    "answer": 2,
    "note": "The Nightmare Before Christmas (1993) was directed by Henry Selick.",
    "source": "https://movies.disney.com/the-nightmare-before-christmas",
    "edition": "issue03-december-2026"
  },
  {
    "mode": "all",
    "q": "Who directed Disney’s A Christmas Carol (2009)?",
    "options": [
      "Robert Zemeckis",
      "Tommy Wirkola",
      "Tony Gilroy",
      "Anthony & Joe Russo"
    ],
    "answer": 0,
    "note": "Disney’s A Christmas Carol (2009) was directed by Robert Zemeckis.",
    "source": "https://movies.disney.com/a-christmas-carol",
    "edition": "issue03-december-2026"
  },
  {
    "mode": "all",
    "q": "Who directed Violent Night 2?",
    "options": [
      "Tony Gilroy",
      "Anthony & Joe Russo",
      "Denis Villeneuve",
      "Tommy Wirkola"
    ],
    "answer": 3,
    "note": "Violent Night 2 was directed by Tommy Wirkola.",
    "source": "https://www.violentnightmovie.com/",
    "edition": "issue03-december-2026"
  },
  {
    "mode": "all",
    "q": "Who directed Behemoth!?",
    "options": [
      "Chris Columbus",
      "Tony Gilroy",
      "Jon Favreau",
      "Frank Capra"
    ],
    "answer": 1,
    "note": "Behemoth! was directed by Tony Gilroy.",
    "source": "https://www.searchlightpictures.com/behemoth",
    "edition": "issue03-december-2026"
  },
  {
    "mode": "all",
    "q": "Who directed Avengers: Doomsday?",
    "options": [
      "Jon Favreau",
      "Frank Capra",
      "Anthony & Joe Russo",
      "Henry Selick"
    ],
    "answer": 2,
    "note": "Avengers: Doomsday was directed by Anthony & Joe Russo.",
    "source": "https://movies.disney.com/avengers-doomsday",
    "edition": "issue03-december-2026"
  },
  {
    "mode": "all",
    "q": "Who directed Dune: Part Three?",
    "options": [
      "Denis Villeneuve",
      "Frank Capra",
      "Henry Selick",
      "Robert Zemeckis"
    ],
    "answer": 0,
    "note": "Dune: Part Three was directed by Denis Villeneuve.",
    "source": "https://www.dunemovie.com/home/",
    "edition": "issue03-december-2026"
  },
  {
    "mode": "all",
    "q": "Who directed Jumanji: Open World?",
    "options": [
      "Henry Selick",
      "Robert Zemeckis",
      "Tommy Wirkola",
      "Jake Kasdan"
    ],
    "answer": 3,
    "note": "Jumanji: Open World was directed by Jake Kasdan.",
    "source": "https://jumanji.movie/",
    "edition": "issue03-december-2026"
  },
  {
    "mode": "eyes",
    "q": "Whose eyes are these?",
    "options": [
      "Will Ferrell",
      "Macaulay Culkin",
      "David Harbour",
      "Pedro Pascal"
    ],
    "answer": 1,
    "note": "Macaulay Culkin appears in Home Alone. Image: 20th Century Studios.",
    "source": "https://family.20thcenturystudios.com/movies/home-alone",
    "edition": "issue03-december-2026",
    "kind": "eyes",
    "image": "home-alone",
    "imageExt": "jpg",
    "imageSize": [
      1800,
      776
    ],
    "crop": [
      390,
      259,
      220,
      83
    ]
  },
  {
    "mode": "eyes",
    "q": "Which December or Christmas-film actor is this?",
    "options": [
      "David Harbour",
      "Pedro Pascal",
      "Will Ferrell",
      "Olivia Wilde"
    ],
    "answer": 2,
    "note": "Will Ferrell appears in Elf. Image: Warner Bros. Pictures.",
    "source": "https://www.warnerbros.com/movies/elf",
    "edition": "issue03-december-2026",
    "kind": "eyes",
    "image": "quiz-elf-buddy",
    "imageExt": "jpg",
    "imageSize": [
      297,
      450
    ],
    "crop": [
      88,
      153,
      78,
      33
    ]
  },
  {
    "mode": "eyes",
    "q": "Whose eyes are these?",
    "options": [
      "Pedro Pascal",
      "David Harbour",
      "Olivia Wilde",
      "Dwayne Johnson"
    ],
    "answer": 1,
    "note": "David Harbour appears in Violent Night 2. Image: Universal Pictures.",
    "source": "https://www.violentnightmovie.com/",
    "edition": "issue03-december-2026",
    "kind": "eyes",
    "image": "violent-night-poster",
    "imageExt": "webp",
    "imageSize": [
      1050,
      1551
    ],
    "crop": [
      410,
      269,
      240,
      70
    ]
  },
  {
    "mode": "eyes",
    "q": "Which December or Christmas-film actor is this?",
    "options": [
      "Olivia Wilde",
      "Dwayne Johnson",
      "Pedro Pascal",
      "Karen Gillan"
    ],
    "answer": 2,
    "note": "Pedro Pascal appears in Behemoth!. Image: Searchlight Pictures.",
    "source": "https://www.searchlightpictures.com/behemoth",
    "edition": "issue03-december-2026",
    "kind": "eyes",
    "image": "behemoth-poster",
    "imageExt": "jpg",
    "imageSize": [
      800,
      1185
    ],
    "crop": [
      320,
      354,
      125,
      57
    ]
  },
  {
    "mode": "eyes",
    "q": "Whose eyes are these?",
    "options": [
      "Dwayne Johnson",
      "Karen Gillan",
      "Jack Black",
      "Olivia Wilde"
    ],
    "answer": 3,
    "note": "Olivia Wilde appears in Behemoth!. Image: Searchlight Pictures.",
    "source": "https://www.searchlightpictures.com/behemoth",
    "edition": "issue03-december-2026",
    "kind": "eyes",
    "image": "behemoth-poster",
    "imageExt": "jpg",
    "imageSize": [
      800,
      1185
    ],
    "crop": [
      376,
      112,
      88,
      42
    ]
  },
  {
    "mode": "eyes",
    "q": "Which December or Christmas-film actor is this?",
    "options": [
      "Karen Gillan",
      "Dwayne Johnson",
      "Jack Black",
      "Kevin Hart"
    ],
    "answer": 1,
    "note": "Dwayne Johnson appears in Jumanji: Open World. Image: Columbia Pictures.",
    "source": "https://jumanji.movie/",
    "edition": "issue03-december-2026",
    "kind": "eyes",
    "image": "jumanji-poster",
    "imageExt": "jpg",
    "imageSize": [
      1400,
      2100
    ],
    "crop": [
      627,
      190,
      157,
      63
    ]
  },
  {
    "mode": "eyes",
    "q": "Whose eyes are these?",
    "options": [
      "Karen Gillan",
      "Macaulay Culkin",
      "Will Ferrell",
      "David Harbour"
    ],
    "answer": 0,
    "note": "Karen Gillan appears in Jumanji: Open World. Image: Columbia Pictures.",
    "source": "https://jumanji.movie/",
    "edition": "issue03-december-2026",
    "kind": "eyes",
    "image": "jumanji-poster",
    "imageExt": "jpg",
    "imageSize": [
      1400,
      2100
    ],
    "crop": [
      625,
      485,
      160,
      65
    ]
  },
  {
    "mode": "eyes",
    "q": "Which December or Christmas-film actor is this?",
    "options": [
      "Will Ferrell",
      "David Harbour",
      "Pedro Pascal",
      "Jack Black"
    ],
    "answer": 3,
    "note": "Jack Black appears in Jumanji: Open World. Image: Columbia Pictures.",
    "source": "https://jumanji.movie/",
    "edition": "issue03-december-2026",
    "kind": "eyes",
    "image": "jumanji-poster",
    "imageExt": "jpg",
    "imageSize": [
      1400,
      2100
    ],
    "crop": [
      615,
      760,
      183,
      85
    ]
  },
  {
    "mode": "eyes",
    "q": "Whose eyes are these?",
    "options": [
      "David Harbour",
      "Pedro Pascal",
      "Kevin Hart",
      "Olivia Wilde"
    ],
    "answer": 2,
    "note": "Kevin Hart appears in Jumanji: Open World. Image: Columbia Pictures.",
    "source": "https://jumanji.movie/",
    "edition": "issue03-december-2026",
    "kind": "eyes",
    "image": "jumanji-poster",
    "imageExt": "jpg",
    "imageSize": [
      1400,
      2100
    ],
    "crop": [
      615,
      1149,
      180,
      74
    ]
  },
  {
    "mode": "eyes",
    "q": "Which December or Christmas-film actor is this?",
    "options": [
      "Pedro Pascal",
      "James Stewart",
      "Olivia Wilde",
      "Dwayne Johnson"
    ],
    "answer": 1,
    "note": "James Stewart appears in It’s a Wonderful Life. Image: Paramount Pictures / Swank Motion Pictures.",
    "source": "https://www.swank.com/business/details/14771-its-a-wonderful-life",
    "edition": "issue03-december-2026",
    "kind": "eyes",
    "image": "wonderful-life",
    "imageExt": "jpg",
    "imageSize": [
      1607,
      1000
    ],
    "crop": [
      911,
      409,
      149,
      63
    ]
  },
  {
    "mode": "films",
    "q": "Which film in this issue opens in US theaters on Christmas Day 2026?",
    "options": [
      "Jumanji: Open World",
      "Behemoth!",
      "Dune: Part Three",
      "Violent Night 2"
    ],
    "answer": 0,
    "note": "Sony lists Jumanji: Open World for December 25, 2026 in the US.",
    "source": "https://jumanji.movie/",
    "edition": "issue03-december-2026"
  },
  {
    "mode": "films",
    "q": "Which December sequel brings David Harbour back as Santa?",
    "options": [
      "Avengers: Doomsday",
      "Violent Night 2",
      "Behemoth!",
      "Jumanji: Open World"
    ],
    "answer": 1,
    "note": "David Harbour returns as Santa Claus in Violent Night 2.",
    "source": "https://www.violentnightmovie.com/",
    "edition": "issue03-december-2026"
  },
  {
    "mode": "films",
    "q": "What instrument does Alex Serian play in Behemoth!?",
    "options": [
      "Piano",
      "Trumpet",
      "Cello",
      "Guitar"
    ],
    "answer": 2,
    "note": "Pedro Pascal plays a cellist returning to Los Angeles in Behemoth!.",
    "source": "https://www.searchlightpictures.com/behemoth",
    "edition": "issue03-december-2026"
  },
  {
    "mode": "films",
    "q": "Who plays Doctor Doom in Avengers: Doomsday?",
    "options": [
      "David Harbour",
      "Robert Downey Jr.",
      "Jack Black",
      "James Stewart"
    ],
    "answer": 1,
    "note": "Robert Downey Jr. plays Doctor Doom in Avengers: Doomsday.",
    "source": "https://movies.disney.com/avengers-doomsday",
    "edition": "issue03-december-2026"
  },
  {
    "mode": "films",
    "q": "Which desert world is central to Dune: Part Three?",
    "options": [
      "Pandora",
      "Narnia",
      "Jumanji",
      "Arrakis"
    ],
    "answer": 3,
    "note": "Dune: Part Three returns to the desert world of Arrakis.",
    "source": "https://www.dunemovie.com/home/",
    "edition": "issue03-december-2026"
  },
  {
    "mode": "films",
    "q": "Where is Kevin’s family traveling when he is left Home Alone?",
    "options": [
      "France",
      "Italy",
      "Canada",
      "Japan"
    ],
    "answer": 0,
    "note": "Kevin is left in suburban Chicago while his family travels to France.",
    "source": "https://family.20thcenturystudios.com/movies/home-alone",
    "edition": "issue03-december-2026"
  },
  {
    "mode": "films",
    "q": "Where does Buddy go to find his father in Elf?",
    "options": [
      "Los Angeles",
      "Chicago",
      "New York City",
      "London"
    ],
    "answer": 2,
    "note": "Buddy travels from the North Pole to New York City in Elf.",
    "source": "https://www.warnerbros.com/movies/elf",
    "edition": "issue03-december-2026"
  },
  {
    "mode": "films",
    "q": "Who is the central character of It’s a Wonderful Life?",
    "options": [
      "Kevin McCallister",
      "Buddy",
      "Alex Serian",
      "George Bailey"
    ],
    "answer": 3,
    "note": "James Stewart plays George Bailey in It’s a Wonderful Life.",
    "source": "https://www.swank.com/business/details/14771-its-a-wonderful-life",
    "edition": "issue03-december-2026"
  },
  {
    "mode": "films",
    "q": "Who is the Pumpkin King in The Nightmare Before Christmas?",
    "options": [
      "Ebenezer Scrooge",
      "Jack Skellington",
      "George Bailey",
      "Kevin McCallister"
    ],
    "answer": 1,
    "note": "Jack Skellington is the Pumpkin King who discovers Christmas.",
    "source": "https://movies.disney.com/the-nightmare-before-christmas",
    "edition": "issue03-december-2026"
  },
  {
    "mode": "films",
    "q": "Which character is visited by Christmas spirits in A Christmas Carol?",
    "options": [
      "Ebenezer Scrooge",
      "Buddy",
      "Paul Atreides",
      "George Bailey"
    ],
    "answer": 0,
    "note": "Ebenezer Scrooge is at the center of Charles Dickens’s A Christmas Carol.",
    "source": "https://movies.disney.com/a-christmas-carol",
    "edition": "issue03-december-2026"
  }
];

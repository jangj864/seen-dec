'use strict';
// One release list feeds the cinema posters, magazine cards and local ballot.
const SeenFilmCatalog=(()=>{
 const upcoming=[
  {
    "id": "violent-night",
    "title": "Violent Night 2",
    "short": "VIOLENT NIGHT 2",
    "date": "4 December 2026",
    "stamp": "04 DEC",
    "director": "Tommy Wirkola",
    "studio": "Universal Pictures",
    "image": "violent-night-poster",
    "synopsis": "Santa faces a gangster threatening the merchants of Silver Bell Mall. With his magic fading, he must recover his faith in people and turn to Mrs. Claus for help. David Harbour returns, with Tommy Wirkola directing.",
    "question": "Does a Christmas film need to be comforting?",
    "url": "https://www.violentnightmovie.com/",
    "magazine": {
      "title": "Violent Night 2",
      "director": "Tommy Wirkola / 2026",
      "note": "Santa faces a gangster threatening the merchants of Silver Bell Mall. With his magic fading, he must recover his faith in people and turn to Mrs. Claus for help. David Harbour returns, with Tommy Wirkola directing.",
      "source": "Official film & trailer"
    },
    "korean": {
      "title": "바이올런트 나이트 2",
      "synopsis": "실버 벨 쇼핑몰 상인들을 위협하는 갱스터에 맞서는 산타. 마법의 힘을 잃어가는 그는 사람들에 대한 믿음을 되찾고 산타 부인의 도움을 받아야 한다. 데이비드 하버가 돌아오며 토미 비르콜라가 다시 연출한다.",
      "titleStatus": "transliterated",
      "source": "https://www.violentnightmovie.com/",
      "question": "크리스마스 영화는 반드시 따뜻해야 할까요?"
    },
    "ext": "webp",
    "cast": [
      "David Harbour",
      "Kristen Bell",
      "Jared Harris"
    ],
    "verifiedAt": "2026-11-15",
    "releaseTerritory": "US"
  },
  {
    "id": "behemoth",
    "title": "Behemoth!",
    "short": "BEHEMOTH!",
    "date": "4 December 2026",
    "stamp": "04 DEC",
    "director": "Tony Gilroy",
    "studio": "Searchlight Pictures",
    "image": "behemoth-poster",
    "synopsis": "After two decades of touring, cellist Alex Serian comes home to Los Angeles. Tony Gilroy follows a musician whose return unsettles the life he knows, with Pedro Pascal and Olivia Wilde leading the cast.",
    "question": "Which film score would you hear live?",
    "url": "https://www.searchlightpictures.com/behemoth",
    "magazine": {
      "title": "Behemoth!",
      "director": "Tony Gilroy / 2026",
      "note": "After two decades of touring, cellist Alex Serian comes home to Los Angeles. Tony Gilroy follows a musician whose return unsettles the life he knows, with Pedro Pascal and Olivia Wilde leading the cast.",
      "source": "Official film & trailer"
    },
    "korean": {
      "title": "베헤모스!",
      "synopsis": "20년간 순회공연을 이어온 첼리스트 알렉스 세리언이 로스앤젤레스로 돌아온다. 토니 길로이가 익숙했던 삶이 흔들리는 음악가의 귀향을 그리며, 페드로 파스칼과 올리비아 와일드가 출연한다.",
      "titleStatus": "transliterated",
      "source": "https://www.searchlightpictures.com/behemoth",
      "question": "공연장에서 듣고 싶은 영화 음악은 무엇인가요?"
    },
    "ext": "jpg",
    "cast": [
      "Pedro Pascal",
      "Olivia Wilde",
      "Eva Victor"
    ],
    "verifiedAt": "2026-11-15",
    "releaseTerritory": "US"
  },
  {
    "id": "doomsday",
    "title": "Avengers: Doomsday",
    "short": "AVENGERS: DOOMSDAY",
    "date": "18 December 2026",
    "stamp": "18 DEC",
    "director": "Anthony Russo & Joe Russo",
    "studio": "Marvel Studios",
    "image": "doomsday-poster",
    "synopsis": "Heroes from three universes meet as a new threat puts their worlds at risk. Anthony and Joe Russo direct an ensemble led by Robert Downey Jr. as Doctor Doom, alongside returning Avengers, Fantastic Four and X-Men performers.",
    "question": "Which earlier Marvel film would you revisit first?",
    "url": "https://movies.disney.com/avengers-doomsday",
    "magazine": {
      "title": "Avengers: Doomsday",
      "director": "Anthony Russo & Joe Russo / 2026",
      "note": "Heroes from three universes meet as a new threat puts their worlds at risk. Anthony and Joe Russo direct an ensemble led by Robert Downey Jr. as Doctor Doom, alongside returning Avengers, Fantastic Four and X-Men performers.",
      "source": "Official film & trailer"
    },
    "korean": {
      "title": "어벤져스: 둠스데이",
      "synopsis": "세 세계의 영웅들이 각자의 세계를 위협하는 새로운 적 앞에서 만난다. 앤서니·조 루소가 연출하고 로버트 다우니 주니어가 닥터 둠으로 출연한다. 어벤져스, 판타스틱 포, 엑스맨 배우들이 함께한다.",
      "titleStatus": "transliterated",
      "source": "https://movies.disney.com/avengers-doomsday",
      "question": "먼저 다시 보고 싶은 마블 영화는 무엇인가요?"
    },
    "ext": "jpg",
    "cast": [
      "Robert Downey Jr.",
      "Chris Hemsworth",
      "Pedro Pascal",
      "Vanessa Kirby"
    ],
    "verifiedAt": "2026-11-15",
    "releaseTerritory": "US"
  },
  {
    "id": "dune-three",
    "title": "Dune: Part Three",
    "short": "DUNE: PART THREE",
    "date": "18 December 2026",
    "stamp": "18 DEC",
    "director": "Denis Villeneuve",
    "studio": "Warner Bros. Pictures / Legendary",
    "image": "dune-three-poster",
    "synopsis": "Nearly twenty years into Paul Atreides’s rule, an imperial conspiracy brings old alliances and personal loyalties into conflict. Denis Villeneuve concludes his trilogy with Timothée Chalamet, Zendaya and Robert Pattinson.",
    "question": "Would you revisit the first two Dune films before this one?",
    "url": "https://www.dunemovie.com/home/",
    "magazine": {
      "title": "Dune: Part Three",
      "director": "Denis Villeneuve / 2026",
      "note": "Nearly twenty years into Paul Atreides’s rule, an imperial conspiracy brings old alliances and personal loyalties into conflict. Denis Villeneuve concludes his trilogy with Timothée Chalamet, Zendaya and Robert Pattinson.",
      "source": "Official film & trailer"
    },
    "korean": {
      "title": "듄: 파트 3",
      "synopsis": "폴 아트레이데스가 권력을 잡은 지 거의 20년, 제국을 둘러싼 음모 속에서 오래된 동맹과 개인의 충성심이 충돌한다. 드니 빌뇌브의 3부작 마지막 편으로 티모테 샬라메, 젠데이아, 로버트 패틴슨이 출연한다.",
      "titleStatus": "transliterated",
      "source": "https://www.dunemovie.com/home/",
      "question": "이번 작품을 보기 전에 듄의 앞선 두 편을 다시 볼 건가요?"
    },
    "ext": "jpg",
    "cast": [
      "Timothée Chalamet",
      "Zendaya",
      "Robert Pattinson",
      "Florence Pugh"
    ],
    "verifiedAt": "2026-11-15",
    "releaseTerritory": "US"
  },
  {
    "id": "jumanji",
    "title": "Jumanji: Open World",
    "short": "JUMANJI: OPEN WORLD",
    "date": "25 December 2026",
    "stamp": "25 DEC",
    "director": "Jake Kasdan",
    "studio": "Columbia Pictures",
    "image": "jumanji-poster",
    "synopsis": "The game escapes its console and brings Jumanji’s dangers into the real world. Dwayne Johnson, Jack Black, Kevin Hart and Karen Gillan reunite for Jake Kasdan’s final chapter in their adventure trilogy.",
    "question": "Who would join your four-person Jumanji team?",
    "url": "https://jumanji.movie/",
    "magazine": {
      "title": "Jumanji: Open World",
      "director": "Jake Kasdan / 2026",
      "note": "The game escapes its console and brings Jumanji’s dangers into the real world. Dwayne Johnson, Jack Black, Kevin Hart and Karen Gillan reunite for Jake Kasdan’s final chapter in their adventure trilogy.",
      "source": "Official film & trailer"
    },
    "korean": {
      "title": "쥬만지: 오픈 월드",
      "synopsis": "쥬만지가 콘솔 밖으로 빠져나와 현실 세계에 위험을 풀어놓는다. 드웨인 존슨, 잭 블랙, 케빈 하트, 카렌 길런이 다시 모이는 제이크 캐스던 감독의 모험 3부작 마지막 편이다.",
      "titleStatus": "transliterated",
      "source": "https://jumanji.movie/",
      "question": "나와 함께 쥬만지에 들어갈 네 명의 팀을 만든다면?"
    },
    "ext": "jpg",
    "cast": [
      "Dwayne Johnson",
      "Jack Black",
      "Kevin Hart",
      "Karen Gillan"
    ],
    "verifiedAt": "2026-11-15",
    "releaseTerritory": "US"
  }
];
 const revisit=[
  {
    "id": "ladybird",
    "type": "revisit",
    "date": "REVISIT",
    "title": "Home Alone",
    "director": "Chris Columbus / 1990",
    "image": "home-alone-poster",
    "note": "Kevin’s perfect day alone is funny because it cannot last. Home Alone lets freedom turn into a wish for somebody to come back.",
    "prompt": "Who would you watch this Christmas classic with?",
    "link": "https://www.20thcenturystudios.com/movies/home-alone",
    "source": "Film information",
    "korean": {
      "title": "나 홀로 집에",
      "synopsis": "케빈의 완벽한 하루가 웃긴 것은 그 시간이 영원할 수 없기 때문이다. 자유는 어느새 누군가 돌아오기를 바라는 마음으로 바뀐다.",
      "titleStatus": "official",
      "source": "https://www.20thcenturystudios.com/movies/home-alone",
      "question": "이 크리스마스 영화를 누구와 함께 보고 싶나요?"
    },
    "ext": "jpg"
  },
  {
    "id": "yang",
    "type": "revisit",
    "date": "REVISIT",
    "title": "Elf",
    "director": "Jon Favreau / 2003",
    "image": "elf-poster",
    "note": "Buddy arrives in New York dressed for another world. His greatest disruption is taking other people seriously.",
    "prompt": "Who would you watch this Christmas classic with?",
    "link": "https://www.warnerbros.com/movies/elf",
    "source": "Film information",
    "korean": {
      "title": "엘프",
      "synopsis": "다른 세계의 옷을 입고 뉴욕에 도착한 버디. 그가 일으키는 가장 큰 소동은 타인을 진지하게 대하는 태도다.",
      "titleStatus": "official",
      "source": "https://www.warnerbros.com/movies/elf",
      "question": "이 크리스마스 영화를 누구와 함께 보고 싶나요?"
    },
    "ext": "jpg"
  },
  {
    "id": "minari",
    "type": "revisit",
    "date": "REVISIT",
    "title": "It’s a Wonderful Life",
    "director": "Frank Capra / 1946",
    "image": "wonderful-life-poster",
    "note": "George Bailey counts the places he never reached. His neighbours offer another way to measure a life.",
    "prompt": "Who would you watch this Christmas classic with?",
    "link": "https://www.paramountmovies.com/movies/its-a-wonderful-life",
    "source": "Film information",
    "korean": {
      "title": "멋진 인생",
      "synopsis": "조지 베일리는 가보지 못한 곳으로 자신의 삶을 센다. 이웃들은 삶을 헤아리는 또 다른 방법을 보여준다.",
      "titleStatus": "official",
      "source": "https://www.paramountmovies.com/movies/its-a-wonderful-life",
      "question": "이 크리스마스 영화를 누구와 함께 보고 싶나요?"
    },
    "ext": "jpg"
  }
];
 for(const film of upcoming){Object.freeze(film.magazine);Object.freeze(film.korean);Object.freeze(film)}
 for(const film of revisit){Object.freeze(film.korean);Object.freeze(film)}
 const magazine=upcoming.map(film=>Object.freeze({
  id:film.id,type:'new',date:film.stamp,title:film.magazine.title,
  director:film.magazine.director,image:film.image,ext:film.ext||'jpg',
  note:film.magazine.note,prompt:film.question,link:film.url,source:film.magazine.source,korean:film.korean
 })).concat(revisit);
 return Object.freeze({
  upcoming:Object.freeze(upcoming),
  magazine:Object.freeze(magazine),
  // Canvas scenes attach their own DOM buttons without changing shared records.
  createUpcoming:()=>upcoming.map(film=>({...film}))
 });
})();

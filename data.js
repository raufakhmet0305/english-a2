const topics = [
  {
    id: 1,
    title: "Word order in questions",
    notes: `
      <h3>Порядок слов в вопросах</h3>
      <p>В английском языке порядок слов в вопросе жёсткий. Основная схема:</p>
      <div class="example"><strong>Вопросительное слово + вспомогательный глагол + подлежащее + основной глагол</strong></div>
      <p><strong>Yes/No вопросы</strong> (без вопросительного слова):</p>
      <ul>
        <li>Do you live here? — Ты здесь живёшь?</li>
        <li>Does she work? — Она работает?</li>
        <li>Did they go? — Они ходили?</li>
        <li>Are you happy? — Ты счастлив?</li>
        <li>Can you swim? — Ты умеешь плавать?</li>
      </ul>
      <p><strong>Wh- вопросы</strong> (What, Where, When, Why, How, Who...):</p>
      <ul>
        <li>Where do you live?</li>
        <li>What does she do?</li>
        <li>When did they arrive?</li>
        <li>How are you?</li>
        <li>Who is that man?</li>
      </ul>
      <div class="tip"><strong>Важно:</strong> После do/does/did основной глагол стоит в начальной форме (без -s, -ed).</div>
      <p>Неправильно: <em>Where you live?</em> или <em>What she does?</em><br>
      Правильно: <em>Where do you live?</em> / <em>What does she do?</em></p>
    `,
    videos: [
      { title: "Word order in questions (Smooth Talkers)", url: "https://www.youtube.com/watch?v=q7FzQFeOT4Q" },
      { title: "Question forms — British Council", url: "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/question-forms" },
      { title: "Word Order in English Questions", url: "https://www.youtube.com/watch?v=Q_4Wj0rfdXY" }
    ],
    quiz: [
      {
        q: "Выберите правильный вопрос:",
        options: ["Where you live?", "Where do you live?", "Where does you live?", "Where live you?"],
        answer: 1
      },
      {
        q: "What ___ she do?",
        options: ["do", "does", "is", "did"],
        answer: 1
      },
      {
        q: "___ you like coffee?",
        options: ["Do", "Does", "Are", "Is"],
        answer: 0
      },
      {
        q: "When ___ they arrive yesterday?",
        options: ["do", "does", "did", "are"],
        answer: 2
      },
      {
        q: "How ___ you?",
        options: ["do", "are", "is", "does"],
        answer: 1
      }
    ]
  },
  {
    id: 2,
    title: "Present Simple",
    notes: `
      <h3>Present Simple — Настоящее простое</h3>
      <p>Используем для:</p>
      <ul>
        <li>привычек и рутины (every day, usually, always)</li>
        <li>фактов и общих истин</li>
        <li>расписаний</li>
      </ul>
      <table>
        <tr><th></th><th>Утверждение</th><th>Отрицание</th><th>Вопрос</th></tr>
        <tr><td>I / you / we / they</td><td>work</td><td>don't work</td><td>Do you work?</td></tr>
        <tr><td>he / she / it</td><td>works</td><td>doesn't work</td><td>Does she work?</td></tr>
      </table>
      <div class="example">I <strong>go</strong> to work by bus every day.<br>
      She <strong>lives</strong> in Moscow.<br>
      The train <strong>leaves</strong> at 6 o'clock.</div>
      <p>Слова-сигналы: always, usually, often, sometimes, never, every day/week, on Mondays.</p>
      <div class="tip">В 3-м лице единственного числа (he/she/it) добавляем <strong>-s / -es</strong>.</div>
    `,
    videos: [
      { title: "Present Simple — JenniferESL", url: "https://www.youtube.com/watch?v=bkA8dFYMAZc" },
      { title: "Present Simple vs Continuous (BBC style)", url: "https://www.youtube.com/watch?v=nIw-o4bENcI" },
      { title: "British Council — Present Simple", url: "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/present-simple" }
    ],
    quiz: [
      {
        q: "She ___ to school every day.",
        options: ["go", "goes", "going", "is go"],
        answer: 1
      },
      {
        q: "___ you speak English?",
        options: ["Does", "Do", "Are", "Is"],
        answer: 1
      },
      {
        q: "He ___ like coffee.",
        options: ["don't", "doesn't", "isn't", "not"],
        answer: 1
      },
      {
        q: "The shop ___ at 9 a.m.",
        options: ["open", "opens", "is open", "opening"],
        answer: 1
      },
      {
        q: "I usually ___ breakfast at 8.",
        options: ["have", "has", "am having", "having"],
        answer: 0
      }
    ]
  },
  {
    id: 3,
    title: "Present Continuous",
    notes: `
      <h3>Present Continuous — Настоящее длительное</h3>
      <p>Используем для действий, которые происходят <strong>сейчас</strong> или <strong>временных</strong> ситуаций.</p>
      <p>Форма: <strong>am / is / are + глагол-ing</strong></p>
      <div class="example">I <strong>am working</strong> now.<br>
      She <strong>is studying</strong> English this month.<br>
      They <strong>are watching</strong> TV at the moment.</div>
      <p>Слова-сигналы: now, at the moment, today, this week, Look!, Listen!</p>
      <h3>Present Simple vs Present Continuous</h3>
      <ul>
        <li>Present Simple — привычки, постоянное: <em>I work in an office.</em></li>
        <li>Present Continuous — сейчас / временно: <em>I’m working from home this week.</em></li>
      </ul>
      <div class="tip">Глаголы состояния (like, love, want, know, understand, need) обычно <strong>не</strong> используют в Continuous.</div>
    `,
    videos: [
      { title: "Present Continuous — JenniferESL", url: "https://www.youtube.com/watch?v=p1NbkB77QYY" },
      { title: "Present Simple vs Continuous", url: "https://www.youtube.com/watch?v=nIw-o4bENcI" },
      { title: "British Council — Present Continuous", url: "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/present-continuous" }
    ],
    quiz: [
      {
        q: "Look! It ___ outside.",
        options: ["rains", "is raining", "rain", "raining"],
        answer: 1
      },
      {
        q: "She ___ to music now.",
        options: ["listens", "is listening", "listen", "listening"],
        answer: 1
      },
      {
        q: "We ___ a film at the moment.",
        options: ["watch", "are watching", "watches", "watching"],
        answer: 1
      },
      {
        q: "I ___ this book this week.",
        options: ["read", "am reading", "reads", "reading"],
        answer: 1
      },
      {
        q: "He ___ usually work on Sundays, but today he ___ .",
        options: ["doesn't / is working", "isn't / works", "don't / working", "isn't / is working"],
        answer: 0
      }
    ]
  },
  {
    id: 4,
    title: "Past Simple: regular and irregular verbs",
    notes: `
      <h3>Past Simple — Прошедшее простое</h3>
      <p>Используем для законченных действий в прошлом.</p>
      <p><strong>Правильные глаголы:</strong> + -ed (worked, played, studied, stopped)</p>
      <p><strong>Неправильные:</strong> нужно учить (go → went, see → saw, have → had, do → did, be → was/were)</p>
      <table>
        <tr><th></th><th>Утверждение</th><th>Отрицание</th><th>Вопрос</th></tr>
        <tr><td>Все лица</td><td>worked / went</td><td>didn't work / didn't go</td><td>Did you work? / Did you go?</td></tr>
      </table>
      <div class="example">I <strong>visited</strong> London last year.<br>
      She <strong>went</strong> to the cinema yesterday.<br>
      We <strong>didn't see</strong> him.<br>
      <strong>Did</strong> you <strong>have</strong> a good time?</div>
      <p>Слова-сигналы: yesterday, last week/month/year, ago, in 2020, when I was a child.</p>
      <div class="tip">После <strong>did</strong> глагол всегда в начальной форме: Did you go? (не Did you went?)</div>
    `,
    videos: [
      { title: "Past Simple — JenniferESL (Part 1)", url: "https://www.youtube.com/watch?v=ivV25mL-Vhk" },
      { title: "Past Simple regular & irregular", url: "https://www.youtube.com/watch?v=xWTEPu2fZDg" },
      { title: "British Council — Past Simple", url: "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/past-simple-regular-verbs" }
    ],
    quiz: [
      {
        q: "I ___ to Paris last summer.",
        options: ["go", "went", "goed", "was go"],
        answer: 1
      },
      {
        q: "She ___ her homework yesterday.",
        options: ["do", "did", "done", "does"],
        answer: 1
      },
      {
        q: "___ you see the film?",
        options: ["Do", "Did", "Are", "Was"],
        answer: 1
      },
      {
        q: "They ___ not come to the party.",
        options: ["do", "did", "are", "was"],
        answer: 1
      },
      {
        q: "He ___ born in 1995.",
        options: ["is", "was", "were", "did"],
        answer: 1
      }
    ]
  },
  {
    id: 5,
    title: "Past Continuous",
    notes: `
      <h3>Past Continuous — Прошедшее длительное</h3>
      <p>Форма: <strong>was / were + глагол-ing</strong></p>
      <p>Используем для:</p>
      <ul>
        <li>действий, которые происходили в определённый момент в прошлом</li>
        <li>фона для другого действия (часто с Past Simple)</li>
      </ul>
      <div class="example">At 8 o'clock I <strong>was watching</strong> TV.<br>
      She <strong>was cooking</strong> when the phone rang.<br>
      They <strong>were playing</strong> football while it was raining.</div>
      <p>Схема: <em>When</em> + Past Simple, Past Continuous<br>
      или Past Continuous + <em>while</em> + Past Continuous</p>
      <div class="tip">was — для I/he/she/it<br>were — для you/we/they</div>
    `,
    videos: [
      { title: "Past Continuous — Easy Grammar", url: "https://www.youtube.com/watch?v=AYGDxiVul_w" },
      { title: "Past Simple & Continuous (BBC Live)", url: "https://www.youtube.com/watch?v=bQ_WfLPK32Y" },
      { title: "JenniferESL — Past Progressive", url: "https://www.youtube.com/watch?v=ivV25mL-Vhk" }
    ],
    quiz: [
      {
        q: "At 7 p.m. I ___ dinner.",
        options: ["had", "was having", "have", "am having"],
        answer: 1
      },
      {
        q: "She ___ when I called.",
        options: ["slept", "was sleeping", "sleep", "is sleeping"],
        answer: 1
      },
      {
        q: "What ___ you doing at 10 o'clock yesterday?",
        options: ["was", "were", "did", "are"],
        answer: 1
      },
      {
        q: "They ___ playing football when it started to rain.",
        options: ["was", "were", "are", "did"],
        answer: 1
      },
      {
        q: "I ___ reading a book while she ___ cooking.",
        options: ["was / was", "were / were", "was / were", "were / was"],
        answer: 0
      }
    ]
  },
  {
    id: 6,
    title: "Time sequencers and connectors",
    notes: `
      <h3>Слова-связки времени и союзы</h3>
      <p><strong>Time sequencers</strong> (порядок событий):</p>
      <ul>
        <li>First / Firstly — сначала</li>
        <li>Then / Next / After that — затем</li>
        <li>Finally / In the end — наконец</li>
        <li>After / Before — после / до</li>
        <li>When / While — когда / пока</li>
      </ul>
      <p><strong>Connectors</strong> (союзы):</p>
      <ul>
        <li><strong>and</strong> — и</li>
        <li><strong>but</strong> — но</li>
        <li><strong>because</strong> — потому что</li>
        <li><strong>so</strong> — поэтому</li>
        <li><strong>although / though</strong> — хотя</li>
      </ul>
      <div class="example">First I got up. Then I had breakfast. After that I went to work. Finally I came home.<br>
      I was tired <strong>because</strong> I worked late. <strong>So</strong> I went to bed early.<br>
      <strong>Although</strong> it was raining, we went for a walk.</div>
    `,
    videos: [
      { title: "Linking Words — Easy Grammar", url: "https://www.youtube.com/watch?v=YQTYZKAlT8c" },
      { title: "Connectors in English", url: "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/and-but-or-so-because" }
    ],
    quiz: [
      {
        q: "I was hungry, ___ I made a sandwich.",
        options: ["because", "so", "but", "although"],
        answer: 1
      },
      {
        q: "___ it was cold, we went outside.",
        options: ["Because", "So", "Although", "And"],
        answer: 2
      },
      {
        q: "First I studied. ___ I watched TV.",
        options: ["Finally", "Then", "Although", "Because"],
        answer: 1
      },
      {
        q: "She stayed at home ___ she was ill.",
        options: ["so", "but", "because", "although"],
        answer: 2
      },
      {
        q: "I wanted to go, ___ I was too tired.",
        options: ["so", "but", "because", "and"],
        answer: 1
      }
    ]
  },
  {
    id: 7,
    title: "be going to",
    notes: `
      <h3>be going to — Планы и прогнозы</h3>
      <p>Форма: <strong>am / is / are + going to + глагол</strong></p>
      <p>Используем для:</p>
      <ul>
        <li><strong>планов и намерений</strong> (уже решили)</li>
        <li><strong>прогнозов</strong> на основе того, что видим сейчас</li>
      </ul>
      <div class="example">I’m <strong>going to</strong> study medicine. (план)<br>
      Look at those clouds! It’s <strong>going to</strong> rain. (прогноз)<br>
      She’s <strong>going to</strong> buy a new car.</div>
      <p>Отрицание: I’m not going to... / He isn’t going to...<br>
      Вопрос: Are you going to...? / Is she going to...?</p>
    `,
    videos: [
      { title: "Going to — plans and predictions", url: "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/going" },
      { title: "be going to (future)", url: "https://www.youtube.com/watch?v=FGQPFqqduec" }
    ],
    quiz: [
      {
        q: "I ___ visit my grandparents next weekend.",
        options: ["am going to", "go to", "will going", "going"],
        answer: 0
      },
      {
        q: "Look! The sky is dark. It ___ rain.",
        options: ["is going to", "goes to", "will to", "going"],
        answer: 0
      },
      {
        q: "___ you ___ buy a new phone?",
        options: ["Are / going to", "Do / going to", "Is / going", "Are / go"],
        answer: 0
      },
      {
        q: "She ___ not ___ come to the party.",
        options: ["is / going to", "are / going to", "is / go", "does / going"],
        answer: 0
      },
      {
        q: "We ___ have a picnic tomorrow.",
        options: ["are going to", "is going to", "going to", "will going to"],
        answer: 0
      }
    ]
  },
  {
    id: 8,
    title: "Present Continuous (future arrangements)",
    notes: `
      <h3>Present Continuous для будущих договорённостей</h3>
      <p>Когда у нас уже есть <strong>конкретная договорённость</strong> (билеты, встреча, запись), используем Present Continuous.</p>
      <div class="example">I’m <strong>meeting</strong> Sarah at 6 o’clock. (мы договорились)<br>
      We’re <strong>flying</strong> to Spain next Monday. (билеты куплены)<br>
      She’s <strong>having</strong> a party on Saturday.</div>
      <p><strong>be going to</strong> — план / намерение<br>
      <strong>Present Continuous</strong> — уже организованная договорённость</p>
      <div class="tip">Часто используются слова: tomorrow, next week, on Monday, at 5 o’clock.</div>
    `,
    videos: [
      { title: "Present Continuous for future", url: "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/present-continuous-future-arrangements" },
      { title: "Tenses tour (includes this)", url: "https://www.youtube.com/watch?v=FGQPFqqduec" }
    ],
    quiz: [
      {
        q: "I ___ my dentist tomorrow at 3 p.m.",
        options: ["see", "am seeing", "will see", "seeing"],
        answer: 1
      },
      {
        q: "We ___ to London next Friday. We have tickets.",
        options: ["fly", "are flying", "will fly", "flying"],
        answer: 1
      },
      {
        q: "What ___ you ___ this weekend?",
        options: ["do / do", "are / doing", "will / do", "are / do"],
        answer: 1
      },
      {
        q: "She ___ a meeting at 10 o’clock.",
        options: ["has", "is having", "will have", "having"],
        answer: 1
      },
      {
        q: "They ___ dinner with us on Sunday.",
        options: ["have", "are having", "will having", "having"],
        answer: 1
      }
    ]
  },
  {
    id: 9,
    title: "Defining relative clauses",
    notes: `
      <h3>Определительные придаточные (who / which / that)</h3>
      <p>Используем, чтобы определить, о ком или о чём идёт речь.</p>
      <ul>
        <li><strong>who</strong> — для людей</li>
        <li><strong>which</strong> — для вещей и животных</li>
        <li><strong>that</strong> — можно вместо who и which</li>
      </ul>
      <div class="example">The man <strong>who</strong> lives next door is a doctor.<br>
      The book <strong>which / that</strong> I bought is interesting.<br>
      She’s the girl <strong>who</strong> won the competition.</div>
      <p>В определительных придаточных запятые <strong>не</strong> ставятся.</p>
      <div class="tip">Можно опустить who/which/that, если это объект: The book (that) I bought is good.</div>
    `,
    videos: [
      { title: "Relative clauses — British Council", url: "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/relative-clauses-defining" }
    ],
    quiz: [
      {
        q: "The woman ___ lives next door is a teacher.",
        options: ["which", "who", "where", "what"],
        answer: 1
      },
      {
        q: "This is the book ___ I told you about.",
        options: ["who", "which", "where", "what"],
        answer: 1
      },
      {
        q: "The film ___ we watched was boring.",
        options: ["who", "that", "where", "what"],
        answer: 1
      },
      {
        q: "She’s the person ___ helped me.",
        options: ["which", "who", "where", "what"],
        answer: 1
      },
      {
        q: "I like the car ___ he bought.",
        options: ["who", "which", "where", "what"],
        answer: 1
      }
    ]
  },
  {
    id: 10,
    title: "Present Perfect + yet, just, already",
    notes: `
      <h3>Present Perfect + yet / just / already</h3>
      <p>Форма: <strong>have / has + Past Participle</strong> (V3)</p>
      <ul>
        <li><strong>just</strong> — только что (I’ve just finished)</li>
        <li><strong>already</strong> — уже (I’ve already done it)</li>
        <li><strong>yet</strong> — ещё / уже? (в вопросах и отрицаниях: Have you finished yet? I haven’t finished yet.)</li>
      </ul>
      <div class="example">I’ve <strong>just</strong> had lunch.<br>
      She’s <strong>already</strong> left.<br>
      Have you done your homework <strong>yet</strong>?<br>
      I haven’t seen the film <strong>yet</strong>.</div>
      <p>just и already обычно стоят <strong>перед</strong> причастием, yet — <strong>в конце</strong>.</p>
    `,
    videos: [
      { title: "Present Perfect with just, already, yet", url: "https://www.youtube.com/watch?v=rIn4wSczSmw" },
      { title: "BBC — just, already, yet", url: "https://www.youtube.com/watch?v=QFH_1QRRGzM" },
      { title: "British Council — Present Perfect", url: "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/present-perfect" }
    ],
    quiz: [
      {
        q: "I ___ just ___ my keys.",
        options: ["have / found", "has / found", "have / find", "am / finding"],
        answer: 0
      },
      {
        q: "She has ___ finished her work.",
        options: ["yet", "already", "just yet", "ever"],
        answer: 1
      },
      {
        q: "Have you eaten ___ ?",
        options: ["already", "just", "yet", "ever"],
        answer: 2
      },
      {
        q: "We haven’t decided ___ .",
        options: ["already", "just", "yet", "ever"],
        answer: 2
      },
      {
        q: "He has ___ arrived. He’s still in the taxi.",
        options: ["already", "yet", "just", "never"],
        answer: 2
      }
    ]
  },
  {
    id: 11,
    title: "Present Perfect or Past Simple?",
    notes: `
      <h3>Present Perfect или Past Simple?</h3>
      <p><strong>Past Simple</strong> — законченное время в прошлом (есть конкретное время):</p>
      <div class="example">I saw him <strong>yesterday</strong>.<br>
      She went to Paris <strong>in 2019</strong>.<br>
      We lived there <strong>for 5 years</strong> (и уже не живём).</div>
      <p><strong>Present Perfect</strong> — связь с настоящим, нет конкретного времени, или опыт:</p>
      <div class="example">I’ve seen that film. (когда-то, неважно когда)<br>
      She’s lived here <strong>for 5 years</strong> (и до сих пор живёт).<br>
      Have you ever been to Italy?</div>
      <div class="tip">Если есть yesterday / last week / ago / in 2010 → обычно Past Simple.<br>
      Если ever / never / just / already / yet / for / since → Present Perfect.</div>
    `,
    videos: [
      { title: "Present Perfect vs Past Simple", url: "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/present-perfect-past-simple" },
      { title: "JenniferESL — Present Perfect", url: "https://www.youtube.com/watch?v=s1-XMTx5fik" }
    ],
    quiz: [
      {
        q: "I ___ to London last year.",
        options: ["have been", "went", "have gone", "was go"],
        answer: 1
      },
      {
        q: "___ you ever ___ sushi?",
        options: ["Did / eat", "Have / eaten", "Do / eat", "Are / eating"],
        answer: 1
      },
      {
        q: "She ___ her keys yesterday.",
        options: ["has lost", "lost", "have lost", "is losing"],
        answer: 1
      },
      {
        q: "We ___ here since 2020.",
        options: ["lived", "have lived", "live", "are living"],
        answer: 1
      },
      {
        q: "He ___ the book. He finished it an hour ago.",
        options: ["has read", "read", "reads", "is reading"],
        answer: 1
      }
    ]
  },
  {
    id: 12,
    title: "something, anything, nothing, etc.",
    notes: `
      <h3>something / anything / nothing / somebody / anybody...</h3>
      <ul>
        <li><strong>some-</strong> — в утверждениях и предложениях (something, somebody, somewhere)</li>
        <li><strong>any-</strong> — в вопросах и отрицаниях (anything, anybody, anywhere)</li>
        <li><strong>no-</strong> / <strong>nothing</strong> — отрицание (nothing, nobody, nowhere)</li>
      </ul>
      <div class="example">There’s <strong>something</strong> in the box.<br>
      Is there <strong>anything</strong> interesting?<br>
      There isn’t <strong>anything</strong> / There’s <strong>nothing</strong> here.<br>
      I didn’t see <strong>anybody</strong>. / I saw <strong>nobody</strong>.</div>
      <div class="tip">После nothing / nobody / nowhere глагол в утвердительной форме: Nobody knows. (не Nobody doesn’t know)</div>
    `,
    videos: [
      { title: "something / anything / nothing — British Council", url: "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/somebody-anybody-nobody-something-anything-nothing" }
    ],
    quiz: [
      {
        q: "There’s ___ in the fridge.",
        options: ["anything", "something", "nothing", "everything"],
        answer: 1
      },
      {
        q: "I can’t find my keys ___.",
        options: ["somewhere", "anywhere", "nowhere", "everywhere"],
        answer: 1
      },
      {
        q: "___ called you while you were out.",
        options: ["Anybody", "Somebody", "Nobody", "Everybody"],
        answer: 1
      },
      {
        q: "There is ___ to do. I’m bored.",
        options: ["something", "anything", "nothing", "everything"],
        answer: 2
      },
      {
        q: "Did you meet ___ interesting at the party?",
        options: ["somebody", "anybody", "nobody", "everybody"],
        answer: 1
      }
    ]
  },
  {
    id: 13,
    title: "Comparative adjectives and adverbs, as...as",
    notes: `
      <h3>Сравнительная степень + as...as</h3>
      <p><strong>Короткие прилагательные:</strong> + -er (taller, bigger, happier)</p>
      <p><strong>Длинные:</strong> more + adjective (more interesting, more expensive)</p>
      <p><strong>Наречия:</strong> often + -er или more (faster, more carefully)</p>
      <p><strong>as...as</strong> — такой же ... как</p>
      <div class="example">She is <strong>taller than</strong> me.<br>
      This book is <strong>more interesting than</strong> that one.<br>
      He drives <strong>as carefully as</strong> his father.<br>
      I’m not <strong>as tall as</strong> my brother.</div>
      <p>Неправильные: good → better, bad → worse, far → further/farther</p>
    `,
    videos: [
      { title: "Comparatives — British Council", url: "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/comparative-adjectives" }
    ],
    quiz: [
      {
        q: "My brother is ___ than me.",
        options: ["tall", "taller", "more tall", "tallest"],
        answer: 1
      },
      {
        q: "This film is ___ interesting than the book.",
        options: ["more", "most", "as", "very"],
        answer: 0
      },
      {
        q: "She isn’t ___ old ___ her sister.",
        options: ["as / as", "so / so", "more / than", "as / than"],
        answer: 0
      },
      {
        q: "He runs ___ than me.",
        options: ["fast", "faster", "more fast", "fastest"],
        answer: 1
      },
      {
        q: "Today is ___ than yesterday.",
        options: ["bad", "worse", "worst", "more bad"],
        answer: 1
      }
    ]
  },
  {
    id: 14,
    title: "Superlatives",
    notes: `
      <h3>Превосходная степень</h3>
      <p><strong>Короткие:</strong> the + -est (the tallest, the biggest)</p>
      <p><strong>Длинные:</strong> the most + adjective (the most interesting)</p>
      <div class="example">She is <strong>the tallest</strong> in the class.<br>
      This is <strong>the most expensive</strong> restaurant in town.<br>
      It’s <strong>the best</strong> film I’ve ever seen.</div>
      <p>Неправильные: good → the best, bad → the worst, far → the furthest</p>
      <div class="tip">Всегда используем <strong>the</strong> перед превосходной степенью.</div>
    `,
    videos: [
      { title: "Superlatives — British Council", url: "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/superlative-adjectives" }
    ],
    quiz: [
      {
        q: "This is ___ building in the city.",
        options: ["the taller", "the tallest", "taller", "most tall"],
        answer: 1
      },
      {
        q: "She is ___ student in the class.",
        options: ["the better", "the best", "better", "best"],
        answer: 1
      },
      {
        q: "It’s ___ interesting book I’ve read.",
        options: ["the more", "the most", "most", "more"],
        answer: 1
      },
      {
        q: "Yesterday was ___ day of the year.",
        options: ["the colder", "the coldest", "colder", "coldest"],
        answer: 1
      },
      {
        q: "This is ___ expensive hotel.",
        options: ["the more", "the most", "most", "more"],
        answer: 1
      }
    ]
  },
  {
    id: 15,
    title: "Quantifiers, too, (not) enough",
    notes: `
      <h3>Quantifiers + too / enough</h3>
      <p><strong>much / many / a lot of / a few / a little</strong></p>
      <ul>
        <li>many / a few — исчисляемые (many books, a few friends)</li>
        <li>much / a little — неисчисляемые (much water, a little time)</li>
        <li>a lot of — и то, и другое</li>
      </ul>
      <p><strong>too</strong> = слишком (too big, too much)</p>
      <p><strong>enough</strong> = достаточно (big enough, enough time)</p>
      <div class="example">There are <strong>too many</strong> people.<br>
      The coffee is <strong>too hot</strong>.<br>
      He isn’t old <strong>enough</strong> to drive.<br>
      We don’t have <strong>enough</strong> money.</div>
    `,
    videos: [
      { title: "Quantifiers — British Council", url: "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/quantifiers-much-many-a-lot-of" },
      { title: "too / enough", url: "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/too-enough" }
    ],
    quiz: [
      {
        q: "There is ___ traffic today.",
        options: ["many", "much", "a few", "few"],
        answer: 1
      },
      {
        q: "The bag is ___ heavy for me.",
        options: ["too", "enough", "very too", "so"],
        answer: 0
      },
      {
        q: "She isn’t tall ___ to reach the shelf.",
        options: ["too", "enough", "very", "so"],
        answer: 1
      },
      {
        q: "We have ___ time. Don’t worry.",
        options: ["too", "enough", "much too", "many"],
        answer: 1
      },
      {
        q: "There are ___ people in the room. It’s crowded.",
        options: ["too much", "too many", "enough", "a little"],
        answer: 1
      }
    ]
  },
  {
    id: 16,
    title: "will / won’t (predictions)",
    notes: `
      <h3>will / won’t — Прогнозы</h3>
      <p>Используем <strong>will</strong> для прогнозов о будущем (часто с I think, probably, maybe).</p>
      <div class="example">I think it <strong>will</strong> rain tomorrow.<br>
      She <strong>won’t</strong> pass the exam. She didn’t study.<br>
      You’ll <strong>love</strong> this film!</div>
      <p>Отрицание: will not = won’t</p>
      <p>Вопрос: Will you...? / Will it rain?</p>
      <div class="tip">will — спонтанные решения и прогнозы.<br>
      going to — планы и прогнозы на основе видимых признаков.</div>
    `,
    videos: [
      { title: "will for predictions — British Council", url: "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/will" }
    ],
    quiz: [
      {
        q: "I think she ___ win the competition.",
        options: ["will", "is going", "goes", "is"],
        answer: 0
      },
      {
        q: "It ___ be cold tomorrow.",
        options: ["will", "won’t", "is", "goes"],
        answer: 0
      },
      {
        q: "Don’t worry. Everything ___ be fine.",
        options: ["will", "is", "goes", "going to"],
        answer: 0
      },
      {
        q: "He ___ come. He’s very busy.",
        options: ["will", "won’t", "isn’t", "doesn’t"],
        answer: 1
      },
      {
        q: "___ you help me, please?",
        options: ["Do", "Will", "Are", "Did"],
        answer: 1
      }
    ]
  },
  {
    id: 17,
    title: "will / won’t / shall (other uses)",
    notes: `
      <h3>will / won’t / shall — Другие употребления</h3>
      <ul>
        <li><strong>will</strong> — спонтанные решения: I’ll help you!</li>
        <li><strong>will</strong> — обещания: I’ll call you later.</li>
        <li><strong>won’t</strong> — отказ: The door won’t open.</li>
        <li><strong>shall</strong> — предложения (в основном I/we): Shall we go? / Shall I open the window?</li>
      </ul>
      <div class="example">A: It’s hot in here.<br>
      B: <strong>I’ll</strong> open the window.<br>
      <strong>Shall</strong> we order a pizza?<br>
      I promise I <strong>won’t</strong> be late.</div>
    `,
    videos: [
      { title: "will / shall — other uses", url: "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/will" }
    ],
    quiz: [
      {
        q: "It’s dark. ___ I turn on the light?",
        options: ["Will", "Shall", "Do", "Am"],
        answer: 1
      },
      {
        q: "A: The phone is ringing. B: ___ answer it.",
        options: ["I", "I’ll", "I’m", "I going to"],
        answer: 1
      },
      {
        q: "___ we go to the cinema tonight?",
        options: ["Will", "Shall", "Do", "Are"],
        answer: 1
      },
      {
        q: "I promise I ___ tell anyone.",
        options: ["will", "won’t", "don’t", "am not"],
        answer: 1
      },
      {
        q: "The car ___ start. There’s a problem.",
        options: ["will", "won’t", "doesn’t", "isn’t"],
        answer: 1
      }
    ]
  },
  {
    id: 18,
    title: "Review of verb forms",
    notes: `
      <h3>Обзор форм глаголов</h3>
      <p>Важно помнить основные времена A2:</p>
      <ul>
        <li>Present Simple / Continuous</li>
        <li>Past Simple / Continuous</li>
        <li>Present Perfect</li>
        <li>be going to / will / Present Continuous (future)</li>
      </ul>
      <p>Повторите формы утверждения, отрицания и вопроса для каждого времени. Обращайте внимание на вспомогательные глаголы (do/does/did, am/is/are, have/has, will).</p>
      <div class="tip">Составьте свою таблицу времён и примеры — это лучший способ закрепить.</div>
    `,
    videos: [
      { title: "Tenses tour — BBC 6 Minute Grammar", url: "https://www.youtube.com/watch?v=FGQPFqqduec" }
    ],
    quiz: [
      {
        q: "She ___ to work every day by bus.",
        options: ["go", "goes", "is going", "went"],
        answer: 1
      },
      {
        q: "Look! They ___ football in the park.",
        options: ["play", "are playing", "played", "have played"],
        answer: 1
      },
      {
        q: "I ___ him yesterday at the shop.",
        options: ["see", "saw", "have seen", "am seeing"],
        answer: 1
      },
      {
        q: "We ___ already ___ lunch.",
        options: ["have / had", "has / had", "had / had", "are / having"],
        answer: 0
      },
      {
        q: "I think it ___ rain later.",
        options: ["is", "will", "goes", "going"],
        answer: 1
      }
    ]
  },
  {
    id: 19,
    title: "Uses of the infinitive with to",
    notes: `
      <h3>Инфинитив с to</h3>
      <p>Используем <strong>to + глагол</strong> после:</p>
      <ul>
        <li>многих глаголов: want to, need to, decide to, hope to, plan to, learn to, forget to, remember to...</li>
        <li>прилагательных: happy to, easy to, difficult to, ready to...</li>
        <li>чтобы выразить цель: I went to the shop <strong>to buy</strong> milk.</li>
      </ul>
      <div class="example">I want <strong>to learn</strong> English.<br>
      It’s important <strong>to sleep</strong> well.<br>
      She came <strong>to help</strong> us.</div>
    `,
    videos: [
      { title: "Infinitive with to — British Council", url: "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/infinitive-purpose" }
    ],
    quiz: [
      {
        q: "I want ___ English.",
        options: ["learn", "to learn", "learning", "learned"],
        answer: 1
      },
      {
        q: "It’s easy ___ this exercise.",
        options: ["do", "to do", "doing", "did"],
        answer: 1
      },
      {
        q: "She went to the kitchen ___ a cup of tea.",
        options: ["make", "to make", "making", "made"],
        answer: 1
      },
      {
        q: "He decided ___ a new job.",
        options: ["find", "to find", "finding", "found"],
        answer: 1
      },
      {
        q: "I’m happy ___ you.",
        options: ["see", "to see", "seeing", "saw"],
        answer: 1
      }
    ]
  },
  {
    id: 20,
    title: "Uses of the gerund (verb + -ing)",
    notes: `
      <h3>Герундий (verb + -ing)</h3>
      <p>Используем <strong>-ing</strong> форму:</p>
      <ul>
        <li>после некоторых глаголов: like, love, enjoy, hate, finish, stop, suggest, avoid, mind...</li>
        <li>после предлогов: interested in, good at, before, after, without...</li>
        <li>как подлежащее: <em>Swimming</em> is good for you.</li>
      </ul>
      <div class="example">I enjoy <strong>reading</strong>.<br>
      She’s good at <strong>cooking</strong>.<br>
      Thank you for <strong>helping</strong> me.<br>
      <strong>Smoking</strong> is bad for your health.</div>
      <div class="tip">Некоторые глаголы могут принимать и to, и -ing с разницей в значении (stop to do / stop doing).</div>
    `,
    videos: [
      { title: "Gerunds — British Council", url: "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/verbs-followed-by-ing-or-infinitive" }
    ],
    quiz: [
      {
        q: "I enjoy ___ films.",
        options: ["watch", "to watch", "watching", "watched"],
        answer: 2
      },
      {
        q: "She’s interested in ___ languages.",
        options: ["learn", "to learn", "learning", "learned"],
        answer: 2
      },
      {
        q: "___ is my favourite sport.",
        options: ["Swim", "To swim", "Swimming", "Swam"],
        answer: 2
      },
      {
        q: "Please stop ___.",
        options: ["talk", "to talk", "talking", "talked"],
        answer: 2
      },
      {
        q: "He’s good at ___.",
        options: ["draw", "to draw", "drawing", "drew"],
        answer: 2
      }
    ]
  },
  {
    id: 21,
    title: "have to, don’t have to, must, mustn’t",
    notes: `
      <h3>have to / must / don’t have to / mustn’t</h3>
      <ul>
        <li><strong>must / have to</strong> — нужно, обязан (must часто личное ощущение, have to — внешнее правило)</li>
        <li><strong>don’t have to</strong> — не обязательно</li>
        <li><strong>mustn’t</strong> — нельзя, запрещено</li>
      </ul>
      <div class="example">I <strong>have to</strong> wear a uniform at work.<br>
      You <strong>must</strong> be careful.<br>
      You <strong>don’t have to</strong> come if you’re busy.<br>
      You <strong>mustn’t</strong> smoke here.</div>
      <div class="tip">mustn’t ≠ don’t have to<br>
      mustn’t = запрет<br>
      don’t have to = нет необходимости</div>
    `,
    videos: [
      { title: "have to / must — British Council", url: "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/have-to-must-should" }
    ],
    quiz: [
      {
        q: "You ___ wear a seatbelt. It’s the law.",
        options: ["must", "don’t have to", "mustn’t", "can"],
        answer: 0
      },
      {
        q: "You ___ come if you don’t want to.",
        options: ["must", "don’t have to", "mustn’t", "have to"],
        answer: 1
      },
      {
        q: "You ___ park here. It’s forbidden.",
        options: ["must", "don’t have to", "mustn’t", "can"],
        answer: 2
      },
      {
        q: "I ___ get up early tomorrow. I have a meeting.",
        options: ["must", "have to", "mustn’t", "don’t have to"],
        answer: 1
      },
      {
        q: "You ___ tell anyone. It’s a secret.",
        options: ["must", "mustn’t", "don’t have to", "can"],
        answer: 1
      }
    ]
  },
  {
    id: 22,
    title: "should",
    notes: `
      <h3>should — советы и рекомендации</h3>
      <p><strong>should / shouldn’t</strong> + начальная форма глагола</p>
      <p>Используем для советов, рекомендаций, того, что правильно/разумно.</p>
      <div class="example">You <strong>should</strong> eat more vegetables.<br>
      You <strong>shouldn’t</strong> work so hard.<br>
      What <strong>should</strong> I do?</div>
      <p>should — мягче, чем must. Это совет, а не приказ.</p>
    `,
    videos: [
      { title: "should — British Council", url: "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/should" }
    ],
    quiz: [
      {
        q: "You ___ see a doctor. You look ill.",
        options: ["should", "mustn’t", "don’t have to", "can’t"],
        answer: 0
      },
      {
        q: "You ___ smoke. It’s bad for you.",
        options: ["should", "shouldn’t", "must", "have to"],
        answer: 1
      },
      {
        q: "What ___ I wear to the party?",
        options: ["should", "must", "have to", "can"],
        answer: 0
      },
      {
        q: "He ___ study more if he wants to pass.",
        options: ["should", "shouldn’t", "mustn’t", "don’t have to"],
        answer: 0
      },
      {
        q: "You ___ be late for the interview.",
        options: ["should", "shouldn’t", "must", "can"],
        answer: 1
      }
    ]
  },
  {
    id: 23,
    title: "if + present + will + infinitive (First Conditional)",
    notes: `
      <h3>First Conditional — Реальное условие</h3>
      <p>Структура: <strong>If + Present Simple, will + infinitive</strong></p>
      <p>Используем для реальных или возможных ситуаций в будущем.</p>
      <div class="example">If it <strong>rains</strong>, we <strong>will stay</strong> at home.<br>
      If you <strong>study</strong>, you <strong>will pass</strong> the exam.<br>
      If she <strong>doesn’t hurry</strong>, she <strong>will be</strong> late.</div>
      <p>Можно поменять местами: We will stay at home if it rains. (запятая не нужна)</p>
    `,
    videos: [
      { title: "First Conditional — British Council", url: "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/first-conditional" }
    ],
    quiz: [
      {
        q: "If it ___, we will stay at home.",
        options: ["will rain", "rains", "rain", "raining"],
        answer: 1
      },
      {
        q: "If you study hard, you ___ the exam.",
        options: ["pass", "will pass", "passed", "passing"],
        answer: 1
      },
      {
        q: "If she ___, she will be late.",
        options: ["doesn’t hurry", "won’t hurry", "don’t hurry", "isn’t hurry"],
        answer: 0
      },
      {
        q: "We ___ go out if the weather is good.",
        options: ["will", "would", "are", "do"],
        answer: 0
      },
      {
        q: "If I ___ time, I will help you.",
        options: ["have", "will have", "had", "has"],
        answer: 0
      }
    ]
  },
  {
    id: 24,
    title: "Possessive pronouns",
    notes: `
      <h3>Притяжательные местоимения</h3>
      <p>mine, yours, his, hers, ours, theirs</p>
      <p>Они заменяют существительное (не нужно повторять слово).</p>
      <div class="example">This is my book. → This book is <strong>mine</strong>.<br>
      Is this your bag? → Is this bag <strong>yours</strong>?<br>
      Their house is bigger than <strong>ours</strong>.</div>
      <table>
        <tr><th>Притяжательное прилагательное</th><th>Притяжательное местоимение</th></tr>
        <tr><td>my</td><td>mine</td></tr>
        <tr><td>your</td><td>yours</td></tr>
        <tr><td>his</td><td>his</td></tr>
        <tr><td>her</td><td>hers</td></tr>
        <tr><td>our</td><td>ours</td></tr>
        <tr><td>their</td><td>theirs</td></tr>
      </table>
    `,
    videos: [
      { title: "Possessive pronouns — British Council", url: "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/possessive-pronouns" }
    ],
    quiz: [
      {
        q: "This book is ___. (my book)",
        options: ["my", "mine", "me", "I"],
        answer: 1
      },
      {
        q: "Is this pen ___ ?",
        options: ["your", "yours", "you", "yours’"],
        answer: 1
      },
      {
        q: "The red car is ___. (their car)",
        options: ["their", "theirs", "them", "they"],
        answer: 1
      },
      {
        q: "This is not my bag. It’s ___.",
        options: ["her", "hers", "she", "him"],
        answer: 1
      },
      {
        q: "Our house is smaller than ___.",
        options: ["their", "theirs", "them", "they"],
        answer: 1
      }
    ]
  },
  {
    id: 25,
    title: "if + past + would + infinitive (Second Conditional)",
    notes: `
      <h3>Second Conditional — Нереальное условие</h3>
      <p>Структура: <strong>If + Past Simple, would + infinitive</strong></p>
      <p>Используем для гипотетических, маловероятных или нереальных ситуаций в настоящем/будущем.</p>
      <div class="example">If I <strong>had</strong> a lot of money, I <strong>would buy</strong> a big house.<br>
      If she <strong>lived</strong> closer, we <strong>would meet</strong> more often.<br>
      If I <strong>were</strong> you, I <strong>would study</strong> harder. (were — для всех лиц)</div>
      <div class="tip">Часто используем were вместо was после if (If I were...).</div>
    `,
    videos: [
      { title: "Second Conditional — British Council", url: "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/second-conditional" }
    ],
    quiz: [
      {
        q: "If I ___ rich, I would travel the world.",
        options: ["am", "was / were", "will be", "would be"],
        answer: 1
      },
      {
        q: "If she lived in London, she ___ English every day.",
        options: ["speaks", "would speak", "will speak", "spoke"],
        answer: 1
      },
      {
        q: "If I ___ you, I would accept the job.",
        options: ["am", "were", "will be", "would be"],
        answer: 1
      },
      {
        q: "We ___ buy a new car if we had more money.",
        options: ["will", "would", "can", "are"],
        answer: 1
      },
      {
        q: "If it ___ warmer, we would go to the beach.",
        options: ["is", "was / were", "will be", "would be"],
        answer: 1
      }
    ]
  },
  {
    id: 26,
    title: "Present Perfect + for and since",
    notes: `
      <h3>Present Perfect + for / since</h3>
      <p><strong>for</strong> + период времени (for two years, for a long time)<br>
      <strong>since</strong> + момент начала (since 2020, since Monday, since I was a child)</p>
      <div class="example">I’ve lived here <strong>for</strong> five years.<br>
      She’s worked here <strong>since</strong> 2019.<br>
      We’ve known each other <strong>since</strong> we were children.</div>
      <p>Present Perfect показывает, что действие началось в прошлом и продолжается до сих пор (или результат важен сейчас).</p>
    `,
    videos: [
      { title: "for and since — British Council", url: "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/present-perfect-for-since" }
    ],
    quiz: [
      {
        q: "I’ve known her ___ 2015.",
        options: ["for", "since", "from", "during"],
        answer: 1
      },
      {
        q: "They’ve lived here ___ ten years.",
        options: ["for", "since", "from", "during"],
        answer: 0
      },
      {
        q: "She’s been ill ___ Monday.",
        options: ["for", "since", "from", "during"],
        answer: 1
      },
      {
        q: "We’ve been friends ___ a long time.",
        options: ["for", "since", "from", "during"],
        answer: 0
      },
      {
        q: "I haven’t seen him ___ last week.",
        options: ["for", "since", "from", "during"],
        answer: 1
      }
    ]
  },
  {
    id: 27,
    title: "Present Perfect or Past Simple? (again)",
    notes: `
      <h3>Ещё раз: Present Perfect или Past Simple?</h3>
      <p>Это одна из самых частых трудностей на уровне A2.</p>
      <ul>
        <li>Есть конкретное время в прошлом (yesterday, last year, in 2018, when I was young) → <strong>Past Simple</strong></li>
        <li>Нет конкретного времени, опыт, результат сейчас, for/since → <strong>Present Perfect</strong></li>
      </ul>
      <div class="example">I <strong>went</strong> to Italy in 2019. (Past Simple)<br>
      I <strong>have been</strong> to Italy. (Present Perfect — опыт)<br>
      She <strong>lived</strong> in Paris for 3 years. (уже не живёт)<br>
      She <strong>has lived</strong> in Paris for 3 years. (всё ещё живёт)</div>
    `,
    videos: [
      { title: "Present Perfect vs Past Simple", url: "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/present-perfect-past-simple" }
    ],
    quiz: [
      {
        q: "I ___ my homework. I can relax now.",
        options: ["did", "have done", "do", "am doing"],
        answer: 1
      },
      {
        q: "She ___ to the cinema yesterday.",
        options: ["has gone", "went", "goes", "is going"],
        answer: 1
      },
      {
        q: "___ you ever ___ to Japan?",
        options: ["Did / go", "Have / been", "Do / go", "Are / going"],
        answer: 1
      },
      {
        q: "We ___ here since 2018.",
        options: ["lived", "have lived", "live", "are living"],
        answer: 1
      },
      {
        q: "He ___ the news last night.",
        options: ["has heard", "heard", "hears", "is hearing"],
        answer: 1
      }
    ]
  },
  {
    id: 28,
    title: "Expressing movement",
    notes: `
      <h3>Выражение движения (предлоги и глаголы)</h3>
      <p>Важные предлоги движения:</p>
      <ul>
        <li><strong>to</strong> — направление к (go to school)</li>
        <li><strong>into</strong> — внутрь (go into the room)</li>
        <li><strong>out of</strong> — из (come out of the house)</li>
        <li><strong>onto</strong> — на поверхность</li>
        <li><strong>off</strong> — с поверхности</li>
        <li><strong>across</strong> — через (across the street)</li>
        <li><strong>through</strong> — сквозь (through the park)</li>
        <li><strong>along</strong> — вдоль</li>
        <li><strong>up / down</strong> — вверх / вниз</li>
      </ul>
      <div class="example">She walked <strong>into</strong> the shop.<br>
      He ran <strong>across</strong> the road.<br>
      They drove <strong>through</strong> the tunnel.</div>
    `,
    videos: [
      { title: "Prepositions of movement", url: "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/prepositions-movement" }
    ],
    quiz: [
      {
        q: "She went ___ the room.",
        options: ["in", "into", "to", "at"],
        answer: 1
      },
      {
        q: "He ran ___ the street.",
        options: ["across", "through", "along", "into"],
        answer: 0
      },
      {
        q: "They walked ___ the park.",
        options: ["across", "through", "into", "onto"],
        answer: 1
      },
      {
        q: "The cat jumped ___ the table.",
        options: ["in", "onto", "to", "at"],
        answer: 1
      },
      {
        q: "Come ___ the house. It’s cold outside.",
        options: ["out of", "into", "from", "off"],
        answer: 1
      }
    ]
  },
  {
    id: 29,
    title: "Word order of phrasal verbs",
    notes: `
      <h3>Порядок слов в фразовых глаголах</h3>
      <p>Фразовые глаголы = глагол + частица (look after, turn on, put on...)</p>
      <p><strong>Отделяемые</strong> (transitive): объект может стоять между глаголом и частицей или после.</p>
      <div class="example">Turn <strong>on</strong> the light. / Turn the light <strong>on</strong>.<br>
      Put <strong>on</strong> your coat. / Put your coat <strong>on</strong>.<br>
      Но с местоимением только: Turn <strong>it</strong> on. (не Turn on it)</div>
      <p><strong>Неотделяемые</strong>: объект всегда после (look after the children, look after them).</p>
    `,
    videos: [
      { title: "Phrasal verbs word order", url: "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/phrasal-verbs" }
    ],
    quiz: [
      {
        q: "Please turn ___ the TV. (it)",
        options: ["on it", "it on", "on", "it"],
        answer: 1
      },
      {
        q: "She looked ___ the children.",
        options: ["after", "after them", "them after", "for"],
        answer: 0
      },
      {
        q: "Put ___ your shoes.",
        options: ["on", "off", "up", "out"],
        answer: 0
      },
      {
        q: "Can you switch the light ___ ?",
        options: ["on", "off", "up", "out"],
        answer: 0
      },
      {
        q: "I need to look ___ this word in the dictionary.",
        options: ["up", "after", "for", "out"],
        answer: 0
      }
    ]
  },
  {
    id: 30,
    title: "The passive",
    notes: `
      <h3>Страдательный залог (Passive Voice)</h3>
      <p>Форма: <strong>be + Past Participle</strong></p>
      <p>Используем, когда важно действие или объект, а не тот, кто его совершил.</p>
      <div class="example">Active: Somebody cleans the room every day.<br>
      Passive: The room <strong>is cleaned</strong> every day.<br><br>
      Active: They built this house in 1990.<br>
      Passive: This house <strong>was built</strong> in 1990.</div>
      <p>Present Simple Passive: is/are + V3<br>
      Past Simple Passive: was/were + V3</p>
    `,
    videos: [
      { title: "Passive voice — British Council", url: "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/passives" }
    ],
    quiz: [
      {
        q: "This room ___ every day.",
        options: ["cleans", "is cleaned", "cleaned", "is cleaning"],
        answer: 1
      },
      {
        q: "The letter ___ yesterday.",
        options: ["sent", "was sent", "is sent", "sends"],
        answer: 1
      },
      {
        q: "English ___ all over the world.",
        options: ["speaks", "is spoken", "spoke", "is speaking"],
        answer: 1
      },
      {
        q: "The car ___ last week.",
        options: ["repaired", "was repaired", "is repaired", "repairs"],
        answer: 1
      },
      {
        q: "These photos ___ in Italy.",
        options: ["took", "were taken", "are taken", "take"],
        answer: 1
      }
    ]
  },
  {
    id: 31,
    title: "used to",
    notes: `
      <h3>used to — привычки в прошлом</h3>
      <p><strong>used to + infinitive</strong> — то, что было привычкой или состоянием в прошлом, но сейчас уже не так.</p>
      <div class="example">I <strong>used to</strong> play football when I was a child. (сейчас не играю)<br>
      She <strong>used to</strong> live in London. (сейчас живёт в другом месте)<br>
      We <strong>didn’t use to</strong> have a car.<br>
      <strong>Did</strong> you <strong>use to</strong> wear glasses?</div>
      <div class="tip">В отрицании и вопросе: didn’t use to / Did ... use to (без -d).</div>
    `,
    videos: [
      { title: "used to — British Council", url: "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/used-to" }
    ],
    quiz: [
      {
        q: "I ___ play the piano when I was young.",
        options: ["used to", "use to", "was used", "am used"],
        answer: 0
      },
      {
        q: "She ___ live here, but now she lives in Paris.",
        options: ["used to", "use to", "was used to", "is used"],
        answer: 0
      },
      {
        q: "We ___ have a dog.",
        options: ["didn’t used to", "didn’t use to", "not used to", "wasn’t use to"],
        answer: 1
      },
      {
        q: "___ you ___ walk to school?",
        options: ["Did / used to", "Did / use to", "Do / used to", "Were / use to"],
        answer: 1
      },
      {
        q: "He ___ smoke, but he stopped last year.",
        options: ["used to", "use to", "was used", "is used to"],
        answer: 0
      }
    ]
  },
  {
    id: 32,
    title: "might",
    notes: `
      <h3>might — возможность</h3>
      <p><strong>might + infinitive</strong> — возможно, может быть (менее уверенно, чем will).</p>
      <div class="example">It <strong>might</strong> rain later.<br>
      She <strong>might</strong> come to the party.<br>
      I <strong>might not</strong> go out tonight.</div>
      <p>might ≈ maybe + will</p>
      <p>Отрицание: might not (иногда mightn’t)</p>
    `,
    videos: [
      { title: "might — British Council", url: "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/might" }
    ],
    quiz: [
      {
        q: "It ___ rain tomorrow. Take an umbrella.",
        options: ["might", "must", "should", "can’t"],
        answer: 0
      },
      {
        q: "She ___ come. I’m not sure.",
        options: ["might", "must", "has to", "should"],
        answer: 0
      },
      {
        q: "I ___ not finish the work today.",
        options: ["might", "must", "should", "can"],
        answer: 0
      },
      {
        q: "They ___ be at home. The lights are on. (более уверенно)",
        options: ["might", "must", "should", "can’t"],
        answer: 1
      },
      {
        q: "We ___ go to the beach if the weather is good.",
        options: ["might", "must", "have to", "should"],
        answer: 0
      }
    ]
  },
  {
    id: 33,
    title: "so, neither + auxiliaries",
    notes: `
      <h3>so / neither + вспомогательный глагол</h3>
      <p>Используем, чтобы сказать «я тоже» / «я тоже нет».</p>
      <ul>
        <li><strong>So + вспомогательный + подлежащее</strong> — согласие с утверждением</li>
        <li><strong>Neither + вспомогательный + подлежащее</strong> — согласие с отрицанием</li>
      </ul>
      <div class="example">A: I like pizza. B: <strong>So do I</strong>.<br>
      A: I’m tired. B: <strong>So am I</strong>.<br>
      A: I don’t like coffee. B: <strong>Neither do I</strong>.<br>
      A: She can’t swim. B: <strong>Neither can I</strong>.</div>
      <p>Вспомогательный глагол должен соответствовать времени и лицу.</p>
    `,
    videos: [
      { title: "so / neither", url: "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/so-do-i-neither-do-i" }
    ],
    quiz: [
      {
        q: "A: I love chocolate. B: ___ .",
        options: ["So do I", "So am I", "Neither do I", "I do so"],
        answer: 0
      },
      {
        q: "A: I’m hungry. B: ___ .",
        options: ["So do I", "So am I", "Neither am I", "I am so"],
        answer: 1
      },
      {
        q: "A: I don’t speak French. B: ___ .",
        options: ["So do I", "Neither do I", "So am I", "Neither am I"],
        answer: 1
      },
      {
        q: "A: She can play the guitar. B: ___ .",
        options: ["So can I", "So do I", "Neither can I", "I can so"],
        answer: 0
      },
      {
        q: "A: I didn’t go out yesterday. B: ___ .",
        options: ["So did I", "Neither did I", "So do I", "Neither do I"],
        answer: 1
      }
    ]
  },
  {
    id: 34,
    title: "Past Perfect",
    notes: `
      <h3>Past Perfect — Предпрошедшее</h3>
      <p>Форма: <strong>had + Past Participle</strong></p>
      <p>Используем, чтобы показать, что одно действие произошло <strong>раньше</strong> другого в прошлом.</p>
      <div class="example">When I arrived at the station, the train <strong>had left</strong>.<br>
      She was tired because she <strong>had worked</strong> all day.<br>
      I didn’t recognise him. He <strong>had changed</strong> a lot.</div>
      <p>Past Perfect — более раннее действие<br>
      Past Simple — более позднее</p>
    `,
    videos: [
      { title: "Past Perfect — British Council", url: "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/past-perfect" }
    ],
    quiz: [
      {
        q: "When I got home, my family ___ dinner.",
        options: ["had", "had had", "have", "was having"],
        answer: 1
      },
      {
        q: "She was sad because she ___ the exam.",
        options: ["failed", "had failed", "has failed", "fails"],
        answer: 1
      },
      {
        q: "The film ___ by the time we arrived.",
        options: ["started", "had started", "has started", "starts"],
        answer: 1
      },
      {
        q: "I didn’t go to the museum because I ___ it before.",
        options: ["saw", "had seen", "have seen", "see"],
        answer: 1
      },
      {
        q: "After he ___ his homework, he watched TV.",
        options: ["finished", "had finished", "has finished", "finishes"],
        answer: 1
      }
    ]
  },
  {
    id: 35,
    title: "Reported speech",
    notes: `
      <h3>Косвенная речь (Reported speech)</h3>
      <p>Когда передаём чужие слова, часто сдвигаем времена назад:</p>
      <ul>
        <li>Present Simple → Past Simple</li>
        <li>Present Continuous → Past Continuous</li>
        <li>Past Simple → Past Perfect</li>
        <li>will → would</li>
        <li>can → could</li>
      </ul>
      <div class="example">Direct: “I am tired.” → He said (that) he <strong>was</strong> tired.<br>
      Direct: “I live in London.” → She said she <strong>lived</strong> in London.<br>
      Direct: “I will come.” → He said he <strong>would</strong> come.<br>
      Direct: “I can swim.” → She said she <strong>could</strong> swim.</div>
      <p>Также меняются местоимения и слова времени (today → that day, tomorrow → the next day и т.д.).</p>
    `,
    videos: [
      { title: "Reported speech — British Council", url: "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/reported-speech" }
    ],
    quiz: [
      {
        q: "“I am happy.” → He said he ___ happy.",
        options: ["is", "was", "were", "has been"],
        answer: 1
      },
      {
        q: "“I live here.” → She said she ___ there.",
        options: ["lives", "lived", "is living", "has lived"],
        answer: 1
      },
      {
        q: "“I will call you.” → He said he ___ call me.",
        options: ["will", "would", "can", "should"],
        answer: 1
      },
      {
        q: "“I can help.” → She said she ___ help.",
        options: ["can", "could", "will", "would"],
        answer: 1
      },
      {
        q: "“I saw him yesterday.” → He said he ___ him the day before.",
        options: ["saw", "had seen", "has seen", "sees"],
        answer: 1
      }
    ]
  },
  {
    id: 36,
    title: "Questions without auxiliaries",
    notes: `
      <h3>Вопросы без вспомогательных глаголов</h3>
      <p>Когда вопросительное слово (Who / What / Which) является <strong>подлежащим</strong>, вспомогательный глагол не нужен.</p>
      <div class="example">Who <strong>lives</strong> here? (Who = подлежащее)<br>
      What <strong>happened</strong>?<br>
      Who <strong>wrote</strong> this book?<br>
      Which train <strong>goes</strong> to London?</div>
      <p>Сравни:</p>
      <ul>
        <li>Who did you see? (you = подлежащее → нужен did)</li>
        <li>Who saw you? (Who = подлежащее → без did)</li>
      </ul>
      <div class="tip">Если Who/What — подлежащее, глагол согласуется с ним (обычно 3-е лицо: Who lives...?).</div>
    `,
    videos: [
      { title: "Subject questions", url: "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar/question-forms" }
    ],
    quiz: [
      {
        q: "Who ___ this window?",
        options: ["did break", "broke", "does break", "breaking"],
        answer: 1
      },
      {
        q: "What ___ yesterday?",
        options: ["did happen", "happened", "happens", "is happening"],
        answer: 1
      },
      {
        q: "Who ___ you the news?",
        options: ["told", "did tell", "tells", "telling"],
        answer: 0
      },
      {
        q: "Which bus ___ to the centre?",
        options: ["does go", "goes", "go", "is go"],
        answer: 1
      },
      {
        q: "Who ___ the cake? It was delicious.",
        options: ["did make", "made", "makes", "making"],
        answer: 1
      }
    ]
  }
];

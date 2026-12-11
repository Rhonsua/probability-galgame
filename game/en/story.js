window.EnglishStory = {
  days: [
    {
      title: "The Seventh Alarm",
      theme: "Events and Conditional Probability",
      place: "Outside the Dorm · Library",
      bg: "dorm",
      intro: [
        ["旁白", "Seven days, counting the day of the exam. At eight my alarm goes off for the seventh time. A screenshot from her pops up on my phone. There's my big promise from last night, in writing. “See you at the library at eight.”", "dorm"],
        ["林夏栀", "{玩家名}, you up? I still have that sixth-grade photo of you with your red scarf on backward. Want me to send it to the class chat? I'm downstairs. Your soy milk will be cold in three minutes.", "cg-early"],
        ["旁白", "I pull my winter coat on over my pajamas and fly down the stairs. She's leaning against the bikes by the door. Her cup is already empty. She's keeping mine warm in her coat pocket. A piece of red wool from her scarf is caught on her white bow."],
        ["林夏栀", "Look what I've got. Two tickets to Beilan for the first day of break. There's a hot spring near the inn and a stretch of railway they close in winter. You said you wanted to come with me. I took you at your word.", "pose-smile"],
        ["我", "Wait. You've already picked the date?"],
        ["林夏栀", "We can change them before the train leaves. Get an 85 on the final and we'll use both tickets. Remember last summer by the river? If you still want to finish asking me that question, ask me there. I promise you'll get a real answer.", "pose-shy"],
        ["我", "And... what if I just want to go away with you for a bit?"],
        ["林夏栀", "Then let's go away for a bit. Look at your ticket. It says “passenger.” I don't see “boyfriend” anywhere. Come on, let's find out how much you remember.", "pose-coach"]
      ],
      mid: [
        ["旁白", "She's saved us two window seats. Under my practice test is a page I got wrong last night. By the time I drag myself back from the bathroom, she's circled the word “given” twice.", "library"],
        ["林夏栀", "You're treating “the bus is late when it rains” and “it's raining when the bus is late” as the same thing. Think about it. When you text “almost there,” my first question is, “Where are you?”", "pose-coach"],
        ["我", "Is this example about me by any chance?"],
        ["林夏栀", "Absolutely. In middle school I waited twenty minutes at the gate. You said “almost there” three times. That's when I learned to check what your estimates are based on."],
        ["旁白", "She cuts four slips of paper and writes “rain,” “no rain,” “late,” and “on time” on them. Then she hands me the pen and waits for me to arrange them."],
        ["我", "We know it rained, so we only look at rainy days. Count the rainy days when the bus was late, then divide by the total number of rainy days."],
        ["林夏栀", "Exactly. Put that in writing and leave it there. On the next set you can tell me which cases still belong in the denominator.", "pose-smile"]
      ],
      win: [
        ["旁白", "She finishes marking the last page and slides the “rain” slip back to me. There's a tiny check mark on the back."],
        ["林夏栀", "On these conditional probability questions, you wrote down what you were given before you started calculating. I saw you do it.", "pose-smile"],
        ["我", "Did I just get a compliment? Hang on, I need that in writing."],
        ["林夏栀", "Put this down too. You found the line where you'd left out an event all by yourself. Usually you hand a test in and wait for someone else to tell you what's right. Today you could tell for yourself."],
        ["旁白", "She clips her red pen to my notebook. I turn to a fresh page for corrections. The first line is in my handwriting, without a single red circle next to it."]
      ],
      miss: [
        ["旁白", "I fold the test in half and try to slip it under a book. {女主名} reaches over and opens it again, quick but gentle."],
        ["林夏栀", "Which line held you up? Show me.", "pose-coach"],
        ["我", "This one. I knew the event had already happened, but I still counted everybody."],
        ["林夏栀", "Draw a box around the denominator and cross out everything outside it. When I first got to this chapter I filled a whole notebook with boxes."],
        ["旁白", "I thought all those red marks might make her put the tickets away for good. She just tosses the wet napkin under her milk tea and stays to work through the mistakes with me."]
      ],
      outro: [
        ["旁白", "It's four. The library staff change shifts, and the last patch of sun by the window has reached her watch. She picks up her coat. There's a folded paper turtle the size of my thumb on the corner of the table."],
        ["我", "Whose is this?"],
        ["林夏栀", "It's saving our seats. Get here early tomorrow and take over for it.", "pose-smile"],
        ["旁白", "After dinner I set an alarm for 7:27. At first I call it “{女主名} will kill me.” On second thought I change it to “Bring the red pen.”"],
        ["旁白", "Before bed she texts me a photo of a single sheet of paper. Two words. “Random variables.” I text back “Got it,” climb out of bed and go find my textbook."]
      ],
      choices: [
        {
          prompt: "You hand in the practice test. She puts the train tickets back in her pocket and waits for you to pick up where you left off on the walk here.",
          options: [
            {
              label: "I remember the question I never finished.",
              trust: 2,
              track: "love",
              reply: [
                ["我", "I haven't forgotten what I started to ask you last summer. As soon as I find the words, I'll ask you myself."],
                ["林夏栀", "Okay. At least there won't be fireworks by the river this time. I should be able to hear you.", "pose-shy"]
              ]
            },
            {
              label: "Let's get A-Ke in another photo with us.",
              trust: 2,
              track: "friend",
              reply: [
                ["我", "Can we meet A-Ke on the way back? In that photo of the three of us last year, you were the only one with your eyes open."],
                ["林夏栀", "I'll dig out my old camera. The tickets are still for the two of us. He lives one town over, so we can meet him there.", "pose-smile"]
              ]
            },
            {
              label: "First, let me explain why I was up so late.",
              trust: 1,
              track: "study",
              reply: [
                ["我", "I was up till two catching up on homework. I'll work on that tomorrow. Today let's do a test and see where the biggest gaps are."],
                ["林夏栀", "Sure, start with one paper. I've got a report due this afternoon, so we can each do our own thing for a bit.", "pose-coach"]
              ]
            }
          ]
        },
        {
          prompt: "Over lunch she asks about your plans for tonight.",
          options: [
            {
              label: "I'll walk you home. We can talk on the way.",
              trust: 2,
              track: "love",
              reply: [
                ["林夏栀", "Let's take the street with the lights. Last year you insisted on cutting across the track and nearly went headfirst into a flower bed.", "pose-smile"],
                ["我", "Let's leave some time the rest of this week to talk about things besides probability."]
              ]
            },
            {
              label: "I'll sort out my mistakes by question type.",
              trust: 2,
              track: "study",
              reply: [
                ["我", "Tonight I'll work out why I got things wrong. I'll pick two questions to show you tomorrow morning."],
                ["林夏栀", "Deal. Tell me where you think you went wrong first. Then I'll fill in anything you missed.", "pose-coach"]
              ]
            }
          ]
        }
      ]
    },
    {
      title: "One Earbud by the Window",
      theme: "Random Variables, Distributions and Transformations",
      place: "Library · Second-Floor Window",
      bg: "library",
      intro: [
        ["旁白", "I'm so early the library gates aren't even on. I scan my card twice anyway. Behind the glass the librarian raises his travel mug and waves me away. Still closed.", "library"],
        ["林夏栀", "This early? As soon as those gates open, you'll be the first one released into the wild.", "pose-smile"],
        ["旁白", "She's left her glasses at home today. The wind blows her bangs against her lashes. Her arms are full of books, so she asks me to get her card from her pocket. The first thing I find is two old zoo tickets."],
        ["我", "Are these from eighth grade? We queued at the same gate twice just to see the giant pandas."],
        ["林夏栀", "I copied formulas on the backs and left them in a book. You can laugh once we've finished today's work."],
        ["旁白", "When the library opens, she pulls two chairs up to the window and spreads our test papers over the radiator for a minute to warm them up."],
        ["林夏栀", "Little bet for today. Get through this set and you get to plan our break. Today we'll change the shape of a random variable. Sometimes it's like folding the two sides in toward the middle.", "pose-coach"]
      ],
      mid: [
        ["我", "I get it. If squaring gives me 1, the original number could be 1 or minus 1. I have to go back and see if each one was possible in the original question."],
        ["林夏栀", "Yes. Draw both arrows. If one starts outside the range you're given, cross it out. Only the values inside count toward the probability.", "pose-coach"],
        ["旁白", "I put zero in the wrong place on the horizontal axis. She reaches across with her pen, then pulls her hand back."],
        ["我", "How did you stop yourself fixing that?"],
        ["林夏栀", "If I jump in each time your pen touches the page, you'll keep looking up to check my face. I'm sitting across from you. I'm not the exam security camera."],
        ["旁白", "I shade out the wrong bit with my pencil. She pulls an earbud cord out of her right pocket. There's a little plastic star on the end. I gave her that in primary school."],
        ["林夏栀", "You can ask when you're done. I know you saw it.", "pose-shy"]
      ],
      win: [
        ["旁白", "I draw the diagram again before I hand in the last question. She taps my two arrows and stops the timer."],
        ["林夏栀", "Twenty minutes off. Want to stretch out on the window bench? It gets the sun right now.", "cg-earphone"],
        ["我", "Just give me one earbud. The back of the bench is already warm."],
        ["旁白", "The first thing I hear is wind. She recorded it at the last bus stop back home. Someone cycles past and rings their bell twice. She always keeps that recording at the end of her playlist."],
        ["林夏栀", "Close your eyes. I've set an alarm. I'll wake you when it goes off.", "pose-shy"]
      ],
      miss: [
        ["旁白", "Two answers on that page are just a little off. {女主名} holds her red pen half a centimeter above the back of my hand."],
        ["林夏栀", "Yesterday's paper turtle has retired. Shall we draw it a little helper? If you don't want it on your hand, there's always this sticky note.", "cg-ink"],
        ["我", "On the note, please. People will see me at lunch. Give its shell two arrows so I remember the negative side of the axis."],
        ["旁白", "She mutters that she's never seen a turtle quite that abstract, but she draws it anyway. The red ink spreads a little until the two lines at the back look like a tail sticking up."],
        ["林夏栀", "I'll go downstairs and buy us something. Talk me through this when I get back. I know you understood it. I want to hear you say it in your own words.", "pose-smile"]
      ],
      outro: [
        ["旁白", "The sun has moved halfway across the table. While she's filling her water bottle, I wind up the earbud cord, leaving a little extra room around the star."],
        ["林夏栀", "That star lived in my drawer for years. Remember your birthday? Everyone in class brought you little gifts. You went through the whole lot and insisted that this one was for me."],
        ["我", "Eleven-year-old me had excellent taste. I knew a plastic star would look good with white earbuds."],
        ["旁白", "She laughs out loud, then claps a hand over her mouth. The librarian at the stairs looks up and taps his desk. He can't keep a straight face either."],
        ["旁白", "On the bus back to the dorm she sends me that recording from the last stop back home. I play the two rings a few times. Several stops go by before it hits me. That was me on the bike."]
      ],
      choices: [
        {
          prompt: "She's left a little time for a break and asks how you'd like to spend it.",
          options: [
            {
              label: "I'd like to hear what you usually listen to.",
              trust: 2,
              track: "love",
              reply: [
                ["我", "I want to know what you play when you're on the bus by yourself. Next time I'll pick a song for you."],
                ["林夏栀", "Sure. Just spare me that forty-minute rain track. You sent it to me in the middle of the night and a clap of thunder woke me up.", "pose-smile"]
              ]
            },
            {
              label: "Let's take a walk. I have a zoo story for you.",
              trust: 2,
              track: "friend",
              reply: [
                ["我", "Come downstairs with me later. There's something about that day at the zoo that I've never told you."],
                ["林夏栀", "Finally ready to confess? Who dropped the cotton candy? Come on, tell me while we walk.", "pose-smile"]
              ]
            }
          ]
        },
        {
          prompt: "She asks how you're going to remember those two arrows.",
          options: [
            {
              label: "I'll draw another diagram and give you a copy.",
              trust: 2,
              track: "study",
              reply: [
                ["我", "I'll pick a different transformation, draw it myself and leave you a copy. Tomorrow I can start there and do the calculations again."],
                ["林夏栀", "Keep the parts you had to rub out, too. You'll want to see that step when we review in a few days.", "pose-coach"]
              ]
            },
            {
              label: "I'll draw a star beside zero.",
              trust: 1,
              track: "love",
              reply: [
                ["我", "I'll put a star next to zero. When I turn back to this page, I'll remember today."],
                ["林夏栀", "Leave me room to draw one too. When a certain someone gets old, I'd hate for him to forget who went to the library with him.", "pose-shy"]
              ]
            }
          ]
        }
      ]
    },
    {
      title: "Across the Table",
      theme: "Joint, Marginal and Conditional Distributions · Maxima and Minima",
      place: "Engineering Building · Study Room",
      bg: "library",
      intro: [
        ["旁白", "They're fixing the heating on the second floor of the library, so we move to the engineering study room. It's packed with students from every department cramming for finals. Power strips plug into other power strips. Charging cables snake around everyone's feet.", "library"],
        ["林夏栀", "Start with a table. For two days you've been watching one variable. Today there are two of them sharing a table.", "pose-coach"],
        ["旁白", "She's barely drawn the first line when Zhou Yin from the next department puts a bottle of hot coffee on the table. He and {女主名} competed in a math contest together. Their photos hung side by side on the department noticeboard for half a term."],
        ["Zhou Yin", "We're having a mixer on Saturday. Shall I save you a place? Still tutoring him? Enough people failed this course last year to fill a class."],
        ["林夏栀", "I'm skipping the mixer. Take the coffee back, please. No drinks in here. And {玩家名} is sitting right here. If you've got a question, ask him.", "pose-cold"],
        ["我", "We can all have a go at the test. Want to compare answers on the joint distribution question?"],
        ["旁白", "Zhou Yin pauses, then gets a chair from the other end of the room. He starts to open his coffee, remembers halfway through and puts the bottle back in his bag."]
      ],
      mid: [
        ["旁白", "An instructor writes the time the shared timer will go off on the board. Zhou Yin's horizontal axis is my vertical one. We take turns showing {女主名} which side we started from."],
        ["林夏栀", "Look at this table. For a marginal probability, add the cell probabilities in the relevant row or column. For a conditional probability, first circle the row or column you're given. What should you divide this cell by?", "pose-coach"],
        ["我", "We're given this column. Add up its entries. The denominator is the total probability in the column."],
        ["Zhou Yin", "Then I mixed those two up. And on the maximum question, I just multiplied the two distribution functions."],
        ["我", "If the maximum is at most some number, both values have to be at most that number. To multiply the probabilities, you need a reason to say those two events are independent. If the question says the variables are independent, that's enough."],
        ["旁白", "She lays the pen she's been tapping flat beside my hand. The room goes quiet as we wait for the timer to ring."],
        ["林夏栀", "On this afternoon's set, start by writing down how the two events are related. I'll watch the clock. Go on, write.", "pose-coach"]
      ],
      win: [
        ["旁白", "I put down my pen with two minutes to spare. Zhou Yin glances at my paper, tears a corner off his own and starts that line again."],
        ["Zhou Yin", "Can I see the line where you worked out the joint probability? That crack about failing was out of line."],
        ["我", "Here. Next time you walk in, maybe check who's sitting at the table first."],
        ["旁白", "His photo comes out crooked. At the door he leans against the frame and promises to send a clear one when he's finished. {女主名} looks down and folds my paper in half. Under the table her fingers brush mine."],
        ["林夏栀", "I nearly jumped in again this morning. Then you finished telling him what you thought, and I realized I could just get on with my own questions.", "pose-smile"]
      ],
      miss: [
        ["旁白", "When I look up, the timer's at zero and there's a blank space at the bottom of my page. Zhou Yin folds his paper. Before he leaves, he says it really was a tough set and he'll post his working in the group chat this weekend."],
        ["林夏栀", "Time's up. You did part three first. What made you pick that one?", "pose-coach"],
        ["我", "I saw him put down his pen and panicked. I wanted something I could write down fast. I didn't even finish reading the conditions in part one."],
        ["林夏栀", "Next time let's put the timer on my side. For now we'll read the whole of part one. I'll work through it again with you."],
        ["旁白", "She stacks our two messy sheets of working, then uses the sheet marked “maximum” to plug a draft coming through the window."]
      ],
      outro: [
        ["旁白", "The room slowly empties. I unplug the last charging cable and wind it up before I realize it's Zhou Yin's. A student by the door takes it to lost and found for me."],
        ["林夏栀", "Do you remember when they sorted us into classes in our first year of high school? I told someone in the hall my desk partner would definitely make the math team. You wouldn't talk to me for two weeks."],
        ["我", "For those two weeks I worked on problems till eleven every night. I was scared I'd let you down if I didn't make it. I didn't, in the end. I joined the photography club."],
        ["林夏栀", "I remember. Your first photo for the school magazine. You had that really old camera. Everybody wanted you to hurry, but you waited until every light in the school building was on before you took the picture.", "pose-smile"],
        ["旁白", "On our way out of the engineering building she stops halfway down the steps. She waits while I photograph a row of windows turned blue in the cold light."]
      ],
      choices: [
        {
          prompt: "A little later Zhou Yin comes back and asks if he can join you.",
          options: [
            {
              label: "Let's all put our working on one sheet.",
              trust: 2,
              track: "study",
              reply: [
                ["我", "Put all three solutions on the table. We'll compare when the timer rings. Even if you can't finish, leave your working there."],
                ["林夏栀", "I'm taking a corner too, then. Everyone works it out for themselves today.", "pose-coach"]
              ]
            },
            {
              label: "Let me try it alone, then we'll trade papers.",
              trust: 2,
              track: "friend",
              reply: [
                ["我", "I want to read the whole thing on my own first. We can compare notes afterward, if you like."],
                ["Zhou Yin", "Sure. I spoke without thinking earlier. I'll let you get on with it."]
              ]
            }
          ]
        },
        {
          prompt: "Back from lunch, you reach the engineering building. {女主名} is still holding your pen.",
          options: [
            {
              label: "Next time you want to help, squeeze my hand first.",
              trust: 2,
              track: "love",
              reply: [
                ["我", "If you want to know whether I'm doing okay, give my hand a squeeze. Can I do that for you too?"],
                ["林夏栀", "You can. You could even try it now. My hands aren't quite as cold anymore.", "pose-shy"]
              ]
            },
            {
              label: "Thanks for letting me speak for myself this morning.",
              trust: 2,
              track: "friend",
              reply: [
                ["林夏栀", "I should thank you. You didn't let me finish your sentence for you. Next time I want to answer for you in front of other people, I'll look at you first."],
                ["我", "Deal. And if there's something you'd rather handle yourself, I'll wait until you ask."]
              ]
            }
          ]
        }
      ]
    },
    {
      title: "Waiting Out the Rain",
      theme: "Expectation, Variance and Covariance",
      place: "Mock Exam · Shared Apartment off Campus",
      bg: "night",
      intro: [
        ["旁白", "Three days until the final. Right after lunch we get our first mock exam, and thunder rolls outside. Thunder in December? The whole class looks up at once. “Eyes on your papers,” says the instructor.", "library"],
        ["旁白", "The windows are as dark as night. In the last five minutes I fix two arrows I drew pointing the same way. Somewhere in the back row someone crushes a sheet of paper into a ball."],
        ["林夏栀", "The buses have stopped. My place is one stop past the campus gate. My roommate's in an online class, but I asked if we could use the living room and she's fine with it. We can sit in the lobby if you prefer.", "pose-coach"],
        ["我", "Wrap your scarf up properly. I'll get us two umbrellas from the store."],
        ["旁白", "There's only one umbrella left. We tuck our papers inside our coats and pick our way around the puddles. She used to be scared of thunder. At ten she yelled my name through the bars of her upstairs window so loud that half our street heard."],
        ["林夏栀", "Walk on the inside. The side of your shoe's coming apart and it leaks. Don't ask how I know. Last year you said the flowers had washed right off your socks. That's how.", "pose-smile"],
        ["旁白", "Inside, she leaves the umbrella open on the kitchen tiles to dry. The ceiling light is broken, so we use an old desk lamp she once used for ID photos. A crack in the shade curves like a line on a graph.", "night"]
      ],
      mid: [
        ["旁白", "She dries the table with two old towels and smooths out my mock exam. She looks through my working before she even checks the score."],
        ["林夏栀", "You wrote this line and stopped. Did you miss a condition, forget the formula or just slip up with the numbers?", "pose-coach"],
        ["我", "I need to figure that out from my own work. If I get the reason wrong, I'll slip up in the same place on the next question."],
        ["林夏栀", "Add a line when you make a correction. “Here's what I was thinking at the time.” One test ought to help you see how to start the next one."],
        ["旁白", "She pours two cartons of milk into mugs and warms them in the microwave. She sets the mugs side by side and picks up two straws to show me."],
        ["林夏栀", "When you add two quantities, you can add their expectations directly. For the variance of the sum, you get both variances plus twice the covariance. Write that term down first. Then see if the question gives you a reason to set it to zero."],
        ["旁白", "The kitchen fan beeps. Her roommate opens her door a crack, points to a spare towel hanging over the frame, then quietly shuts the door again."]
      ],
      win: [
        ["旁白", "I draw a bracket beside two questions and write “change together.” She turns the red pen between her fingers and slides the lamp halfway toward me."],
        ["林夏栀", "You spotted for yourself which step on this page was different from last time. Your prize is a story that has absolutely nothing to do with the exam.", "cg-rain"],
        ["我", "Go on. Pen's down."],
        ["林夏栀", "I want to go to Beilan because my grandma was in the hospital there when I was in high school. We stood at the window looking at the tracks. At the fork they disappeared from view. She said that when she felt better we'd follow them and see where they went."],
        ["旁白", "Her milk went cold a while ago. Her voice is steady as she talks. I slide my still-warm mug a little closer to her. When she looks down to take a sip, I've stopped looking at the test too."]
      ],
      miss: [
        ["旁白", "I get all the way to twice the covariance before I realize I picked the wrong random variable at the start. For the first time {女主名} looks sleepy across the table."],
        ["我", "Go get some rest. I'll copy out the question again and mark what I missed."],
        ["林夏栀", "I'll lie down on the sofa for ten minutes, then have a look at your correction. One line that will jog your memory is enough.", "pose-coach"],
        ["旁白", "She pulls the lamp toward me until the cord is stretched tight. I write out the steps again and go wash the mugs. When I get back, she's already flattened the two empty milk cartons and put them away."],
        ["林夏栀", "Now you can see where you skipped a step. That gives you somewhere to start tomorrow morning. Let's call it a day.", "pose-smile"]
      ],
      outro: [
        ["旁白", "Before heading downstairs I ask if we should check the date for changing the tickets. They're under a magnet on the fridge. She leaves them there."],
        ["林夏栀", "It snows plenty of times in Beilan each winter. I'd like to get through this week first. Let's talk on Friday."],
        ["我", "When the weather clears, let's go see those tracks. Whenever you're ready, just tell me."],
        ["旁白", "She puts the umbrella in my hand and asks me to text a photo when I get to the dorm so she knows I'm safe. My desk will do. And if my shoes are wet, I'm to stuff some paper in them."],
        ["旁白", "Ten minutes later I send a photo of my desk lamp. She sends one much like it back. The sweatshirt lies across her table, over the two tickets and half a page of working on covariance."]
      ],
      choices: [
        {
          prompt: "She finds an old sweatshirt in her closet and tells you to take off your wet coat.",
          options: [
            {
              label: "Is that the sweatshirt I gave you that year?",
              trust: 2,
              track: "love",
              reply: [
                ["我", "The collar's been mended, right here. When I gave it to you by the river, what I really wanted was to walk that same path with you the next summer."],
                ["林夏栀", "I know. I fixed the collar as soon as I got home. After that I never dared wear it around you. You'd have known I'd kept it all that time.", "pose-shy"]
              ]
            },
            {
              label: "I'll hang my coat on the balcony. It'll dry overnight.",
              trust: 2,
              track: "friend",
              reply: [
                ["我", "You wear that. I'll hang the wet things out on the balcony. Is the drying rack still in the same place?"],
                ["林夏栀", "It's on the right of the window now. You know your way around so well I might have you back next week to hang my sheets.", "pose-smile"]
              ]
            }
          ]
        },
        {
          prompt: "Once your corrections are done, she asks what you want to do with these pages.",
          options: [
            {
              label: "Keep them here. We'll compare them tomorrow.",
              trust: 2,
              track: "study",
              reply: [
                ["我", "I'll leave gaps where I skipped steps. Tomorrow I'll see if I can spot them myself before I hand anything in."],
                ["林夏栀", "I'll put my pages in with yours. We can each try the questions again tomorrow and compare in the evening.", "pose-coach"]
              ]
            },
            {
              label: "Let's put our pens away. I'd like to hear more.",
              trust: 2,
              track: "love",
              reply: [
                ["我", "You can keep these pages. I'll look at the formulas at home. If you feel like telling me, I'd like to hear a bit more about Beilan."],
                ["林夏栀", "Come sit a little closer, then. It's warm in the patch of light from the lamp.", "pose-shy"]
              ]
            }
          ]
        }
      ]
    },
    {
      title: "Page After Page",
      theme: "Law of Large Numbers, Central Limit Theorem and Sampling Distributions",
      place: "Library · Print Shop",
      bg: "library",
      intro: [
        ["旁白", "The probability final is the day after tomorrow. The dorm chat is setting up one last New Year's gaming session. Last time I packed my schedule three days in a row, breakfast and a shower were the only things I managed to keep up.", "library"],
        ["林夏栀", "I bought a box of taro cakes. They're right here. You've been staring at the same line for over a minute."],
        ["我", "Sitting still must count as studying, right? I've been in this seat for nearly five hours."],
        ["林夏栀", "{玩家名}, do you even remember what you had for lunch? I forgot to eat today too. Come on. Let's stretch our legs downstairs.", "pose-coach"],
        ["旁白", "At the print shop downstairs the owner clears two chairs for us. I look down to answer a few messages from the dorm. When I look up, she's putting the two Beilan tickets into an envelope."],
        ["我", "Why are you putting the tickets away again?"],
        ["林夏栀", "I just got a reminder that we can change them. If you're so tired you'll spend the whole train ride doing practice questions, I can change the date now. I heard you tell yourself you'd start going to bed early.", "pose-sad"]
      ],
      mid: [
        ["旁白", "A sheet jams in the printer. The owner takes out the cartridge, taps it twice and hands me the half-printed sheet for my cake. I eat half a piece, then hold the paper up to the light to read it."],
        ["我", "Twenty readings, then fifty, then a hundred... The sample keeps getting bigger. They're asking what number the sample mean gets closer and closer to, right?"],
        ["林夏栀", "Think of the law of large numbers for that kind of question. If they ask about the shape after standardizing, see if you can use the central limit theorem. Write one example of each kind of question.", "pose-coach"],
        ["旁白", "I turn the lid of the cake box over and write two tiny lines on the back. She leans in to read. She slides the ticket envelope under a corner to steady the box and breaks off a piece for herself."],
        ["我", "For those statistics in sampling distribution questions, I need to check what I'm given first. Do I know the variance? What population is the sample from?"],
        ["林夏栀", "Right. For each mistake, jot down what caused it. Give yourself a check for what went well. Take one thing away from each review."],
        ["旁白", "Behind us the kettle boils. The owner switches off the old printer that's been rattling away. For the next half hour we can hear each other's pens on the page."]
      ],
      win: [
        ["旁白", "By the third time I check a sample size, I can find it at a glance. {女主名} cuts the last taro cake in two and passes me half on a plastic fork."],
        ["林夏栀", "Little bites. Don't try to swallow the whole thing again. It turned cold last night and your voice is still a bit rough today.", "pose-smile"],
        ["我", "I thought you could study from eight in the morning till ten at night and never get tired."],
        ["林夏栀", "I get tired. I explained that denominator three times today. The second time I sneaked a look at the book."],
        ["旁白", "I open the last sheet in front of her before she asks. This time I only explain the part I've figured out. She draws my work into the light and studies it carefully."]
      ],
      miss: [
        ["旁白", "I mix up the two theorems, fix them, then do it again. I shove the sheet to the edge of the table. When I pull out the one underneath, a folded train ticket slips out."],
        ["林夏栀", "Watch your feet. That's the second time it's fallen out today. I've had my hands full.", "pose-sad"],
        ["我", "I wanted to throw that sheet away. All that sitting here and this is what I have to show for it."],
        ["林夏栀", "Let's take forty minutes to eat. When you're back, pick one mistake and tell me why it happened. We can do two fewer questions today."],
        ["旁白", "I pick up the ticket and tuck it under the cake box. When we get back from dinner, she draws a line between the two theorems. We each take the questions on one side."]
      ],
      outro: [
        ["旁白", "Near closing time the owner asks if we want the practice sheet that got stuck. She says yes and folds the blurry bottom right corner under."],
        ["林夏栀", "I need to leave some time for my own finals tomorrow. Let's meet at seven in the evening. You bring what you want to ask, and I'll bring what I want to check."],
        ["我", "Are two questions enough? I'd like to get dinner at six."],
        ["林夏栀", "Plenty. Message me before you head to the dining hall. It'll remind me to eat if I get hungry in the afternoon.", "pose-smile"],
        ["旁白", "Back at the dorm that night, their game is over. I check the score and promise to play after the exam. I put that date in my calendar, right beside the Beilan train."]
      ],
      choices: [
        {
          prompt: "You can't think straight anymore. What do you tell her?",
          options: [
            {
              label: "I'll set a ten-minute alarm and come right back.",
              trust: 2,
              track: "study",
              reply: [
                ["我", "You keep going. I'm going for a walk. I'll be back in ten and start with the first set."],
                ["林夏栀", "Good. You set the alarm. I'll save you a cup of hot water.", "pose-smile"]
              ]
            },
            {
              label: "Let's eat and bring something back for your roommate.",
              trust: 2,
              track: "friend",
              reply: [
                ["我", "You forgot to eat. Come to the dining hall with me. We can take something back for your roommate. She lent me that towel yesterday."],
                ["林夏栀", "Let's get her the sweet peanut soup. She'll love it. Pick whatever you feel like for yourself.", "pose-smile"]
              ]
            },
            {
              label: "I'd like to play a game, then change my study plan.",
              trust: 1,
              track: "study",
              reply: [
                ["我", "I'll play for twenty minutes to clear my head. Then I'll do one set fewer and choose questions I haven't seen."],
                ["林夏栀", "Sure. I'll be here till seven thirty. If you need to change the plan, just let me know."]
              ]
            }
          ]
        },
        {
          prompt: "She pulls the envelope out from under the cake box. One corner is creased.",
          options: [
            {
              label: "I want to go. And I want to spend this week with you.",
              trust: 2,
              track: "love",
              reply: [
                ["我", "I want to go with you. Even if these few lines are all I got done today, I want to come back and keep going tomorrow."],
                ["林夏栀", "Then I'll keep the tickets safe. I've got a spare envelope in my bag. You can have it for all those little notes about your mistakes.", "pose-shy"]
              ]
            },
            {
              label: "Keep the tickets. We can pick a date when we're free.",
              trust: 2,
              track: "friend",
              reply: [
                ["我", "If this date doesn't work, we'll pick another one. I'll get A-Ke to pick us up in that car of his that keeps stalling."],
                ["林夏栀", "Give me some warning, then. When I ride with him I like to keep a hand free so I can get out and push.", "pose-smile"]
              ]
            }
          ]
        }
      ]
    },
    {
      title: "Tomorrow by Lamplight",
      theme: "Point Estimates, Confidence Intervals and Hypothesis Tests",
      place: "Shared Apartment · The Night Before the Exam",
      bg: "night",
      intro: [
        ["旁白", "Our last evening. I'm in {女主名}'s living room wiping the old desk lamp with a glasses cloth dipped in warm water. The paper I pull from under the base is still warm.", "night"],
        ["林夏栀", "I picked these practice questions from the exam outline. There's just one typical question of each kind. You work on yours and I'll go through my own short answers.", "pose-coach"],
        ["我", "When did you get to bed last night? Both files came through after midnight."],
        ["林夏栀", "Those were scheduled messages. I have been up late the last few nights, though. My roommate said we can have the living room till nine thirty. When the time's up, we stop on whatever page we're on."],
        ["旁白", "She gives me the glass with the “Good Luck” sticker and keeps the one that says “Safe Travels.” We won them at a ring toss at the temple fair when we were kids."],
        ["林夏栀", "I need to study too. When I'm busy with my own work, use the approach you've worked out for yourself this week.", "pose-smile"],
        ["旁白", "I nod and fold my rough work toward my side of the table. I used to leave it on hers for her to check. It's down to freezing outside. The tickets stay under the fridge magnet all evening, untouched."]
      ],
      mid: [
        ["我", "For this point estimate, I start by writing the estimator in terms of the sample. To check if it's unbiased, I take its expectation and see whether it equals the parameter for every possible value of that parameter."],
        ["林夏栀", "Yes. And when they give you a confidence level, your interval has to allow for sampling error. Oh, I used the wrong row for the critical value on my mock exam. Can you check the sample size with me?", "pose-coach"],
        ["旁白", "I point out which row matches the degrees of freedom. She takes a picture of it on her phone. As she moves it away, I see the reminder about changing the tickets still sitting on her screen."],
        ["我", "If there's too little evidence in a test, all I can say is “fail to reject the null hypothesis.” If I want to write “this proves,” I'd better go back and check what I've actually calculated."],
        ["林夏栀", "Remember, tomorrow the person marking your exam only sees what's on the page. Show the conditions, the value from the table and your conclusion. All three."],
        ["旁白", "On the other side of the wall her roommate starts packing away her equipment for class. We each slip half a sheet of scrap paper under our work to keep the wet rings from our mugs off the last two pages."],
        ["林夏栀", "One set left. Start with the question that makes the most sense to you. Once you've handed it in we can talk about exactly where you got stuck.", "pose-coach"]
      ],
      win: [
        ["旁白", "By the time {女主名} marks the last page, she's leaning against the side of the sofa. She folds a narrow strip of paper twice and sets it on my test."],
        ["林夏栀", "Before exams my grandma always tucked a slip of red paper into my pocket. I'm out of red paper, so here's half the sheet that jammed at the print shop. Take it. If you don't want it in your pocket, it'll make a bookmark.", "pose-smile"],
        ["旁白", "Inside, in careful handwriting, it says, “Do the questions in your own order.” On the back is half the central limit theorem. The printer ate the rest."],
        ["我", "What would you like for tomorrow? I'll write you one too."],
        ["林夏栀", "Just write that you remember which room my exam's in. Then when I come out and open the door, I'll see you.", "pose-shy"]
      ],
      miss: [
        ["旁白", "The last part is unfinished. I cover it with my hand and ask if I should keep going. It's three minutes to nine thirty. Her hand is already on the lamp switch, but she waits."],
        ["林夏栀", "Just tell me one thing. If you see this tomorrow, what will you write first? Then go get some sleep.", "pose-coach"],
        ["我", "Write down the null hypothesis. Identify the sample and the parameter. Even if I can't finish the calculation, I can still put down what I know."],
        ["旁白", "She tears off a narrow sticky note and sets it by my hand. “Do the questions in your own order.” There's one blank line under that, just enough for a reminder of my own."],
        ["林夏栀", "It's okay to walk in with things you haven't figured out yet. I'll be walking into my exam with a few of those tomorrow too.", "pose-smile"]
      ],
      outro: [
        ["旁白", "At nine thirty her roommate comes out with a bowl of oranges. {女主名} turns off the lamp. All that's left is a strip of light from the hall."],
        ["我", "Will you watch me from the window when I get downstairs? Think you can tell which one's me in the dark?"],
        ["林夏栀", "Since primary school you've always walked faster than everyone else in a crowd. You only stop when you reach me, and even then you overshoot by half a step."],
        ["旁白", "I take the paper turtle from day one out of my pencil case and leave it on the shoe cabinet for her. It probably won't bring her much luck tomorrow. But it'll be right there when she bends down to tie her shoes."],
        ["旁白", "Outside, tiny grains of ice fall from the roof. They take a few seconds to melt on my sleeve. The forecast says we'll get proper snow after the exam."]
      ],
      choices: [
        {
          prompt: "She asks if you want to walk to the exam together tomorrow like you used to.",
          options: [
            {
              label: "Yes. I'd like to take our time getting there.",
              trust: 2,
              track: "love",
              reply: [
                ["我", "Let's leave ten minutes early. I'd like to take that walk with you without having to hurry."],
                ["林夏栀", "Sure. But after you drop me off, your exam is all the way over by the west gate. I don't want to see you sprinting across campus with your bag.", "pose-shy"]
              ]
            },
            {
              label: "I'll find my room first. We can walk back together.",
              trust: 2,
              track: "study",
              reply: [
                ["我", "I'd like to get there early and find my seat. I'll wait under the jujube tree after the exam."],
                ["林夏栀", "Okay. That pen in your bag leaks. Remember to switch it out tonight.", "pose-coach"]
              ]
            },
            {
              label: "Same as always. By the jujube tree after the exam.",
              trust: 2,
              track: "friend",
              reply: [
                ["我", "I'll ask A-Ke when he finishes. Once you get there, we can get three baked sweet potatoes."],
                ["林夏栀", "I want the smallest one. The one you two bought me last time lasted me two meals.", "pose-smile"]
              ]
            }
          ]
        },
        {
          prompt: "It's almost nine thirty. She says you can tell her tonight if there's something on your mind.",
          options: [
            {
              label: "There's something I'd like to say in person after the exam.",
              trust: 2,
              track: "love",
              reply: [
                ["我", "I'll finish saying it this time. How you answer and when you answer are both up to you."],
                ["林夏栀", "Okay. Your bag strap's slipping. Pull it up. When you come out tomorrow, remember to look up and find me.", "pose-shy"]
              ]
            },
            {
              label: "Thanks for these last few days. Let me help you next time.",
              trust: 2,
              track: "friend",
              reply: [
                ["林夏栀", "Good timing. I want someone to fix this lamp next week. Could you help me figure out what model it is?"],
                ["我", "Sure. I checked while I was cleaning the shade. You can still read the label on the bottom."]
              ]
            }
          ]
        }
      ]
    },
    {
      title: "After We Hand It In",
      theme: "Probability and Mathematical Statistics Final",
      place: "Exam Room · Campus Gate",
      bg: "library",
      intro: [
        ["旁白", "At six forty I wake up before my alarm. As I wash my face, half the radiator is cold and the window has fogged up. I write my exam room number in the mist and wipe it away before I leave.", "dorm"],
        ["旁白", "The rules are on the board. Any notes tucked inside books have to stay in our bags. I unfold my slip of paper, read it from start to finish and put it in the deepest pocket of my canvas bag with my phone.", "library"],
        ["林夏栀", "No need to text back once you've found your seat. Steady your paper and pick the question you want to do first. See you under the jujube tree after the exam.", "pose-smile"],
        ["旁白", "That's her last message. The window's open a crack. Outside, a truck is delivering vegetables to the dining hall. A few boxes hit the ground, surprisingly softly."],
        ["我", "Name, {玩家名}. Then my student ID and class."],
        ["旁白", "For a second I still want to look back and see if the person by the door has turned to page two already. My paper slips a little to the right. I pull it straight."],
        ["旁白", "I'll underline the first sentence, then look for exactly what they're asking me."]
      ],
      mid: [
        ["旁白", "Halfway through the exam all I can hear is pens. I go back to check a question and see the word “given.” The first thing that comes to mind is those four little slips of paper on the table."],
        ["旁白", "For the joint distribution question, I draw a little grid in the margin. I leave one cell blank for now. There's room to come back and fill it in."],
        ["Exam Supervisor", "Time is nearly up. Check the question number and write each answer in the matching space."],
        ["旁白", "Somebody snaps their calculator case shut and I almost stand up too. I go through the page numbers one by one and find a question where I stopped after writing the null hypothesis."],
        ["我", "Finish what I know first."],
        ["旁白", "I don't have to explain it to anyone this time. After each line I move my left hand down a little to hold the sheet. It doesn't slip again."]
      ],
      win: [
        ["旁白", "The last bell rings just as I finish erasing the marks I made to check my work. When I stand up, I bang my knee on the edge of the desk."],
        ["林夏栀", "How'd you get that black mark on your face? Hey, don't rub it with your hand. You're making it bigger.", "pose-smile"],
        ["我", "I didn't realize my hands were frozen till I got outside. On the last page I kept writing right down to the last line."],
        ["林夏栀", "Remember what you wrote on that line? Tell me on the way. I went back to check two extra questions on mine. I'd like to hear how you did yours."],
        ["旁白", "She folds down the paper bag to show half a sweet potato. Steam rises between us. We share it as we walk, and only at the campus gate do we notice it's snowing."]
      ],
      miss: [
        ["旁白", "When they collect the papers, two of my answers are only half finished. Someone in the front row stands up and asks what everyone chose for the last question. I put the cap on my pen and go outside to get my bag."],
        ["林夏栀", "It's a bit cold under the tree, so I bought a sweet potato. Have a seat. We can take our time walking back.", "pose-sad"],
        ["我", "I feel pretty bad right now. I skipped steps again in there."],
        ["林夏栀", "I hear you. When you're ready, tell me about the bit you remember best. For now, have a bite."],
        ["旁白", "We duck into a covered bike rack across from campus to get out of the snow. Someone walks down the row pressing a button on their key, looking for their bike. Two lights flash at the far end."]
      ],
      outro: [
        ["旁白", "We'll get our grades once the papers are marked. I put the textbook back in the cupboard and leave my notes on what went wrong under my desk calendar."],
        ["旁白", "While we wait for our grades, we each have things to do. She works through three drafts of her final presentation. I help my roommate move boxes. On my way back I pass the empty study room. The timer instructions are still stuck to the corner of the table."],
        ["林夏栀", "Grades are out. Look at yours first. I'll wait in our usual spot."],
        ["旁白", "I pull on my coat and pick up the thin folder holding my working from the week. The doorstop is loose. My roommate catches the door behind me, and for once I get out without scattering everything on the floor."],
        ["旁白", "On my way to meet {女主名}, everything I planned to say suddenly feels too short. Under the jujube tree I see her white bow. That red thread from day one is still caught on it."]
      ],
      choices: [
        {
          prompt: "As you finish underlining the first sentence, you think of the first thing you want to do after the exam.",
          options: [
            {
              label: "Ask how her week has been.",
              trust: 2,
              track: "love",
              reply: [
                ["我", "I've been so busy doing tests I forgot to ask what made her happy this week. What would she say if I asked now? I can already picture her smiling."],
                ["林夏栀", "You wiped your shoes twice on the mat before you came in. You remembered I don't like footprints on the wooden floor. That alone made me happy for a good while.", "pose-shy"]
              ]
            },
            {
              label: "Wait for A-Ke and share a sweet potato.",
              trust: 2,
              track: "friend",
              reply: [
                ["我", "If A-Ke's exam runs late, we'll have to heat the sweet potatoes up back at the dorm. I imagine telling her I'd like to wait for him. I can almost hear her reply."],
                ["林夏栀", "Let's wait. Save me the smallest one. I still want to have room for dinner."]
              ]
            },
            {
              label: "Write down the topics I can remember.",
              trust: 2,
              track: "study",
              reply: [
                ["我", "When I hand this in, I want to find some paper and jot down a few questions before I eat. I try giving myself a reminder in her voice."],
                ["林夏栀", "There's no rush to compare answers. Write down what you worked on. You can use it to study later."]
              ]
            }
          ]
        },
        {
          prompt: "As you turn to the second half, you remember your promise to meet under the tree. What do you most want to tell her in person?",
          options: [
            {
              label: "I like you. I'd like to try going out with you.",
              trust: 2,
              track: "love",
              reply: [
                ["我", "This time I'm going to say it to her face, the whole sentence the fireworks drowned out last summer. I still remember how she ended this morning's message."],
                ["林夏栀", "See you under the jujube tree after the exam.", "pose-shy"]
              ]
            },
            {
              label: "I'd like us to stay close friends.",
              trust: 2,
              track: "friend",
              reply: [
                ["我", "I have to say that myself. That day in the engineering building, she didn't explain things for me. She just turned to Zhou Yin and said one thing."],
                ["林夏栀", "If you've got a question, ask him.", "pose-smile"]
              ]
            },
            {
              label: "I'd like to get my studies in order first.",
              trust: 2,
              track: "study",
              reply: [
                ["我", "First I want to work out a plan for my studies. Then I'll ask her to meet me at the library, each of us with our own questions. That's what she said as the print shop was closing."],
                ["林夏栀", "You bring what you want to ask, and I'll bring what I want to check.", "pose-smile"]
              ]
            }
          ]
        }
      ]
    }
  ],
  endings: {
    trip: {
      title: "Two Tickets for Two",
      tag: "The Trip · Romance Ending",
      art: "cg-snow",
      lines: [
        ["林夏栀", "I like you too. I made that bet about the 85 because I was scared you'd leave that question unfinished for good. I kept waiting for a chance to ask about it. Well, the wait's over. Here's my answer.", "pose-shy"],
        ["旁白", "On the day we leave, she puts both tickets in my hand at the station. One says {玩家名} and the other says {女主名}. It's nearly her turn at the snack counter, but she looks back and points at the ticket in my hand. I'm holding it so tight I'm about to crease the edge."],
        ["旁白", "In Beilan it snows until evening. There's a line of icicles hanging from the roof of the inn. A red mailbox stands by itself out front. We stopped to take a picture of it on the way in."],
        ["林夏栀", "Grandma said one of the tracks past the fork loops back around from the mountains. Want to go and see this afternoon?"],
        ["我", "This afternoon, yes. Right now... could I kiss you?"],
        ["旁白", "She nods, and her scarf brushes the back of my hand. When we pull apart, she sneaks a look at the front desk window before turning back to smile at me.", "cg-snow"],
        ["旁白", "On our way home a snowstorm delays the train. Half the waiting room goes to change their tickets. She gives me one earbud and keeps the other. In the recording, I hear that bicycle going past again, just as it did ten years ago."],
        ["林夏栀", "Once we're back, let's have breakfast together on Saturday. Ask me ahead of time, though. You can't just expect me to turn up whenever you call."]
      ],
      hint: "Score at least 85, build enough trust and tell her how you feel under the jujube tree."
    },
    platform: {
      title: "There's Another Train",
      tag: "A Little Later · Romance Branch",
      art: "cg-parting",
      lines: [
        ["旁白", "I close the grades page. The digital ticket to Beilan is still on my phone. {女主名} looks at it for a moment, then taps the button to change the date.", "cg-parting"],
        ["林夏栀", "Let's leave Beilan for a little later. When I heard you finish that sentence just now, I did feel something. I'd like to wait till life feels normal again and see what each of us wants."],
        ["我", "Okay. Could I ask you to dinner first? Just the two of us?"],
        ["林夏栀", "Yes. I want to try that stall in Dining Hall One. Before the exams the line took half a class period. I could never bring myself to wait.", "pose-smile"],
        ["旁白", "By the end of January the streets around campus are nearly empty. She waves to me through a shop door. We look around a secondhand book stall. She gets the rest of her snack wrapped up to go. At the bus stop, two buses come and go before either of us gets on."],
        ["林夏栀", "I used to worry that unless we picked an exact date, so much would go unsaid. {玩家名}, can I see you next week?"],
        ["我", "Next Saturday. I'll come meet you."],
        ["旁白", "She waits for the bus doors to close before pulling a hand out of her thick glove to wave. All that day, neither of us recited a single practice question."]
      ],
      hint: "Pass the final and tell her how you feel under the jujube tree. The trip and the relationship can wait until you're both ready."
    },
    friend: {
      title: "Room for Three in the Photo",
      tag: "Old Friends · Friendship Ending",
      art: "cg-earphone",
      lines: [
        ["林夏栀", "I understand. For a second there I did feel a little let down... Just give me a minute."],
        ["旁白", "I stay with her under the jujube tree. On the walk back she tells me how A-Ke packed yesterday and shipped his dorm key home with his luggage. We're still laughing when she stops to take off her glasses and wipe them."],
        ["林夏栀", "That day at the zoo, you bought two sticks of cotton candy and dropped one. So you split the one you had left and gave me half. That's still the person I want to go places with. The one who'd always save half for me.", "pose-smile"],
        ["旁白", "In early spring we take A-Ke to Beilan and find the fork in the tracks. An old lady selling baked potatoes tells us there are flowers on the right-hand slope. We follow it down and find two wild winter jasmine plants next to a patch of melting ice."],
        ["我", "I'll set the timer this time. Hold still, you two. Smile when I get to three."],
        ["旁白", "And of course one of us has their eyes closed again. She gets three prints and mails them to three addresses. On the back of mine, in her handwriting, it says, “{玩家名}, it's my turn to take the picture next time.”"]
      ],
      hint: "After any passing score, you can choose to stay friends under the jujube tree."
    },
    study: {
      title: "A Window Seat of My Own",
      tag: "Our Own Plans · Study Ending",
      art: "library",
      lines: [
        ["旁白", "When I finish telling {女主名} what I have in mind, she asks if she can see my plan for the term. I show her the time I've set aside on Thursdays. I've already picked four different papers for the first month.", "library"],
        ["林夏栀", "I've got lab on Thursday afternoons. Tell you what, {玩家名}, let's meet at the library every few weeks and see who finishes their list first.", "pose-coach"],
        ["我", "Deal. And if you need a hand with your presentation on Monday, I'm free."],
        ["旁白", "In the third week of term she comes to me for the first time with a presentation she keeps stumbling over. I ask her to take it from the top. On slide three she stops herself. Did she leave a sentence out just now?"],
        ["我", "I followed you from slide three to slide four. You lost me at the end of slide two. Why do the calculation that way? What would help your audience follow that step?"],
        ["旁白", "She looks down and tries it again. Before we leave we share a baked sweet potato. It's still light outside when I use my own library card to book this same window seat for next week."]
      ],
      hint: "Choose to plan your studies first under the jujube tree. Your exam results will shape the review work ahead."
    },
    retake: {
      title: "Try That Line Again",
      tag: "Makeup Exam · Back to the Questions",
      art: "night",
      lines: [
        ["旁白", "In my folder is the transcript I just printed. The space for course credit is still blank. {女主名} takes out her phone. The refund notice for the two tickets is still at the top of the screen."],
        ["林夏栀", "I've returned the tickets for now. The academic office posted the makeup exam dates. Here. We can talk about whatever you want on the way back. I'll walk with you.", "pose-sad"],
        ["我", "What I was most afraid of was hearing you say, “You're doing fine, really.” Let me see the notice. First I want to write down the date."],
        ["旁白", "Neither of us mentions what to do about the things we wanted to say. I sit in the convenience store downstairs for half an hour. Later I ask her to check what I've written about my mistakes. Using those notes, I redo two questions on my own."],
        ["旁白", "On the day of the makeup exam she's away taking a class. She sends me a photo of an open handout. In the margin it says, “{玩家名}, check the question number.” I send a picture of my exam room sign from the hall, then turn off my phone."],
        ["旁白", "Before the term ends, I print out my new transcript and tuck it behind that first practice test covered in red circles. The next time I open it, the first thing I'll see is those two questions I sat down and properly corrected myself."]
      ],
      hint: "You missed a passing grade on the final, but you're ready to face your mistakes and keep studying."
    },
    parting: {
      title: "The Crease in the Ticket",
      tag: "Repeating the Course · Some Time Apart",
      art: "cg-parting",
      lines: [
        ["旁白", "There's ice under the jujube tree. {女主名} stands a couple of steps away. She takes the two canceled tickets out of their envelope and holds them up for me to see.", "cg-parting"],
        ["林夏栀", "I canceled the Beilan trip. Right now I need some time to sort out my own things. If you take the makeup exam or repeat the course next term, I hope you'll reach out to your teachers and classmates yourself.", "pose-sad"],
        ["旁白", "I tell her I understand and give her back the red pen I've borrowed all week. As she takes it, the clip catches on her scarf. This time I leave my hands by my sides and let her free it herself."],
        ["旁白", "Even after the makeup exam I have to repeat the course. When classes start in March, I walk into a room with a brand-new floor and find an empty seat two rows from the window."],
        ["旁白", "The instructor hands out a new practice test. The first question is about rain and late buses. I put down my name and take the cap off the blue pen I happened to bring."],
        ["我", "Given that it's raining."],
        ["旁白", "In April the campus paper asks for photos. I send in one of the classroom building all lit up, with {玩家名} as the credit. The day it runs, {女主名} sends me a message. “You waited till all the lights came on again.” After evening study I write back, “Yeah. I've just stepped outside.”"]
      ],
      hint: "When the exam goes badly and earlier promises get hard to keep, you both need a little time apart."
    }
  }
};

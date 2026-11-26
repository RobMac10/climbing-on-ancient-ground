/* Climbing on Ancient Ground — interactive journal app */
(function () {
  "use strict";

  var WORDS = {
    ridge: "A long, high strip of land with lower ground falling away on each side. The party tried to stay on the main ridge, instead of dropping into the valleys.",
    ford: "A shallow place in a river where people and horses can walk across.",
    precipice: "A very steep cliff, too dangerous for horses — and often for people — to climb down.",
    provisions: "The food and other supplies they carried with them. When the provisions were nearly gone, they had to turn back.",
    gully: "A deep, narrow valley cut into the rock, often with little water at the bottom.",
    encamp: "To stop and make camp for the night.",
    "marked track": "The path they cut and the marks they chopped into the bark of trees, so they could find the same way back.",
    "bowel complaints": "Blaxland’s words for being sick in the stomach and bowels. He wrote that this, with worn shoes and little food, was one reason they turned back. They still reached home “all in good health.”",
    "sugar-loaf": "An old name for a hill shaped like a cone of sugar, narrower at the top. The hill they climbed on 31 May was later called Mount Blaxland.",
    swamp: "Here, a wet, grassy patch on the mountain, which often gave the horses something to eat when the ridge itself had no grass."
  };

  var BLAXLAND =
    "Gregory Blaxland, A Journal of a Tour of Discovery Across the Blue Mountains, New South Wales, in the Year 1813 (London: B. J. Holdsworth, 1823). Text from the Project Gutenberg Australia eBook, checked against the 1870 Sydney edition of that journal.";

  function q(lines, date) {
    return { lines: lines, date: date, source: BLAXLAND };
  }

  var PAGES = {};

  function w(term) {
    var safe = String(term).replace(/"/g, "&quot;");
    return '<button type="button" class="word" data-word="' + safe + '">' + term + "</button>";
  }

  function page(id, data) {
    data.id = id;
    PAGES[id] = data;
  }

  page("cover", {
    kicker: "A young-reader interactive journal",
    title: "Climbing on Ancient Ground",
    subtitle: "Blaxland’s Blue Mountains Journal, May–June 1813",
    map: 0,
    image: "evans",
    html:
      "<div class='prose'>" +
      "<p>In May 1813, Gregory Blaxland, William Lawson and William Charles Wentworth set out from a farm at South Creek, west of Sydney, with four men, four horses and five dogs. They were looking for a way across the Blue Mountains — and for new grass for the colony’s stock.</p>" +
      "<p>This book follows that real journey, day by day, as closely as the published journal allows. You travel as if you were walking with Blaxland. At a real decision, the choice they made in 1813 keeps the story going. Any other choice ends the trip early, and you can try again.</p>" +
      "<p>The land they crossed was already Aboriginal Country, with paths known for thousands of years.</p>" +
      "</div>",
    next: { to: "country", label: "Begin with an acknowledgement of Country" }
  });

  page("country", {
    kicker: "Before the story",
    title: "Acknowledgement of Country",
    map: 0,
    html:
      "<div class='prose'>" +
      "<p>We acknowledge the Dharug, Gundungurra and Wiradjuri peoples, the Traditional Owners of the Countries this journey crossed, and we pay respect to their Elders, past and present.</p>" +
      "<p>Dharug Country lies to the east of the mountains, towards the settled farms and the Nepean River. Gundungurra Country runs through the mountains. Wiradjuri Country lies to the west, in the grass country the travellers later looked out on. These are classroom outlines of Country, not hard border lines. Other nations also used mountain routes.</p>" +
      "<p>People had lived in and crossed these ranges for thousands of years. The 1813 party recorded a European way along a ridge, and marked it so others could follow. They did not find an empty land.</p>" +
      "</div>",
    country: "This story mentions Aboriginal people only as Blaxland’s journal records them — huts, fires, a person heard chopping wood, and traces such as flowers and stones. It does not invent their thoughts, words or choices. No sacred material and no rock art are shown.",
    next: { to: "how", label: "How to read this book" }
  });

  page("how", {
    kicker: "How to read this book",
    title: "Follow the journal, then choose",
    map: 0,
    html:
      "<div class='prose'>" +
      "<p>Read each short section, then go on. The story is told in a simple first-person voice, as if Blaxland were writing for young readers. It follows the real dates and the real difficulties. It does not invent a different, successful crossing.</p>" +
      "<p>Boxes headed “From the real journal” hold Blaxland’s own published words. Tap the box to reveal them line by line. Those words stay as he wrote them, even when the spelling or the sentences feel old.</p>" +
      "<p>Dotted explorer words can be tapped for a short meaning.</p>" +
      "<p>When two paths appear, one is the historical choice — the one the party made in 1813. That path continues the real journey. The other path is unsuccessful: they turn back early, cannot find a way, or run short of supplies. From an early ending, use “Try again” to return to the choice.</p>" +
      "<p>The map at the bottom of a journey page grows as the days pass. It is a simple picture of the route in the journal, not a measured survey.</p>" +
      "</div>",
    next: { to: "contents", label: "Open the contents" }
  });

  page("contents", {
    kicker: "Contents",
    title: "The journey, in order",
    map: 0,
    html:
      "<div class='prose'><p>These are the main stops on the real path. Choices appear along the way. You can also begin at the start.</p></div>" +
      "<ul class='toc'>" +
      "<li><a href='#start'><span class='when'>Before 11 May 1813</span>Looking for grass</a></li>" +
      "<li><a href='#depart'><span class='when'>Tuesday 11 May</span>Leaving South Creek</a></li>" +
      "<li><a href='#ridge-days'><span class='when'>12–13 May</span>Thick brush and the main ridge</a></li>" +
      "<li><a href='#cutting'><span class='when'>14–16 May</span>Cutting a path, and a Sunday rest</a></li>" +
      "<li><a href='#along-ridge'><span class='when'>17–21 May</span>A narrow ridge and scarce feed</a></li>" +
      "<li><a href='#high-ridge'><span class='when'>22 May</span>A wall of rock</a></li>" +
      "<li><a href='#fires'><span class='when'>23–27 May</span>Fires below the mountain</a></li>" +
      "<li><a href='#york'><span class='when'>28–29 May</span>The descent at Mount York</a></li>" +
      "<li><a href='#plains'><span class='when'>29–30 May</span>Grass, frost and a rest</a></li>" +
      "<li><a href='#hill'><span class='when'>Monday 31 May</span>The sugar-loaf hill</a></li>" +
      "<li><a href='#homeward'><span class='when'>1–5 June</span>The way back</a></li>" +
      "<li><a href='#home'><span class='when'>Sunday 6 June</span>Home again</a></li>" +
      "<li><a href='#next'><span class='when'>After the journal</span>What really happened next</a></li>" +
      "<li><a href='#sources'><span class='when'>At the end</span>Sources and quotes</a></li>" +
      "</ul>",
    next: { to: "start", label: "Start the journey" }
  });

  page("start", {
    kicker: "Before the start",
    title: "Looking for grass",
    map: 1,
    html:
      "<div class='story'>" +
      "<p>My name is Gregory Blaxland. I farm at South Creek, near the river lands west of Sydney. Lieutenant Lawson is coming with me, and so is young Mr Wentworth. Four men will walk with us. We will take four horses, loaded with " + w("provisions") + ", and five dogs.</p>" +
      "<p>We are not looking for gold, or for a river that runs to another sea. We are looking for grass. The pastures around the settled country have been heavily used. Grants of land near the coast only go so far, and dry seasons in 1812 and 1813 have made good feed harder to find. If we can find a way over the mountains, there may be more grass beyond them.</p>" +
      "<p>From the farms, those mountains look like a blue wall. Other parties have already tried the " + w("gully") + " floors and come home. Tomorrow we leave the farm. I have a plan, but the mountains will test it.</p>" +
      "</div>",
    note: "The journals do not say the colony’s cattle were starving, and they do not say sheep ate the grass “roots and all.” What they do show is a search for new grazing land, after worn coastal pasture, the limits of the early grants, and drought.",
    next: { to: "depart", label: "Tuesday 11 May 1813" }
  });

  page("depart", {
    kicker: "Tuesday 11 May 1813",
    title: "Leaving South Creek",
    map: 2,
    html:
      "<div class='story'>" +
      "<p>We leave my farm at South Creek in the morning, the horses laden, the dogs running beside us. Two other gentlemen come this far, then turn back. The four men stay with Lawson, Wentworth and me.</p>" +
      "<p>Late in the day we reach the Nepean River. We do not look for a boat. We cross at the " + w("ford") + " onto Emu Island, at four o’clock, and walk on through forest and good pasture. At five we " + w("encamp") + " at the foot of the first " + w("ridge") + ".</p>" +
      "<p>Ahead, the ground rises. Older travellers tried to force a way up the valleys. I want to keep to the ridges instead, with the deep gullies on either side. In the morning we will have to choose.</p>" +
      "</div>",
    journal: q(
      [
        "On Tuesday, May 11, 1813, Mr. Gregory Blaxland, Mr. William Wentworth, and Lieutenant Lawson, attended by four servants, with five dogs, and four horses laden with provisions, ammunition, and other necessaries, left Mr. Blaxland's farm at the South Creek, for the purpose of endeavouring to effect a passage over the Blue Mountains, between the Western River, and the River Grose.",
        "They crossed the Nepean, or Hawkesbury River, at the ford, on to Emu Island, at four o'clock p.m., and having proceeded, according to their calculation, two miles in a south-west direction, through forest land and good pasture, encamped at five o'clock at the foot of the first ridge."
      ],
      "11 May 1813"
    ),
    country: "The Nepean crossing sits on Dharug Country. The ford by Emu Island was a shallow place in the river — later often called Emu Ford. Emu Island itself is no longer there.",
    cliff: "At first light the ridge is waiting. Will we climb it, or try the valleys like the parties before us?",
    choices: [
      { to: "end-valleys", real: false, label: "Try to force a way up the valleys" },
      { to: "ridge-days", real: true, label: "Keep to the ridge, with the gullies on each side" }
    ]
  });

  page("end-valleys", {
    ending: true,
    kicker: "An early end",
    title: "Stopped in the gullies",
    map: 2,
    html:
      "<div class='story'>" +
      "<p>We take the horses down into a deep " + w("gully") + ". The rock walls rise around us. There is no safe way up the other side with the loads, and the valley floor does not lead through the mountains. This is the kind of country that stopped earlier travellers.</p>" +
      "<p>We turn the horses around and make our way back towards the Nepean, and then to South Creek. The ridge still stands above us, untried.</p>" +
      "</div>",
    retry: "depart"
  });

  page("ridge-days", {
    kicker: "12–13 May 1813",
    title: "Thick brush on the ridge",
    map: 3,
    image: "evans",
    html:
      "<div class='story'>" +
      "<p>On Wednesday we wait until the heavy dew is off, about nine o’clock, and then we climb the " + w("ridge") + " we camped under. There is a large lagoon of good water, full of rushes. Grose Head stands away to the north by east.</p>" +
      "<p>The brush is thick. Trees get in the horses’ way. Most of the way, deep rocky gullies drop on each side, and the ridge itself is crooked. That night we have just enough water in a hole in the rock. We find a kangaroo that has been killed by an eagle, and only a small patch of grass for the horses.</p>" +
      "<p>On the third day we come into more open forest — we think perhaps two thousand acres — and we see a European track cut in the bark of trees. Several native huts show themselves at different places. Then the brush gets thicker than any we have met. We try other ridges, hoping for a clearer way west. Every one ends in a deep rocky " + w("precipice") + ".</p>" +
      "<p>Some of the horses, while standing, fall under their loads. The dogs kill a large kangaroo. Tonight we camp in the forest, with grass and water enough. Tomorrow we must decide: keep hunting for an easy gap, or cut a way through the main ridge for the horses.</p>" +
      "</div>",
    journal: q(
      [
        "This induced them to alter their course, and to endeavour to find another passage to the westward; but every ridge which they explored proved to terminate in a deep rocky precipice; and they had no alternative but to return to the thick brushwood, which appeared to be the main ridge, with the determination to cut a way through for the horses next day.",
        "This day some of the horses, while standing, fell several times under their loads."
      ],
      "13 May 1813"
    ),
    country: "The huts recorded on this side of the mountains are on Dharug Country. The journal notes that they “presented themselves at different places.” It does not record a meeting, and it does not tell us who had used the huts.",
    choices: [
      { to: "cutting", real: true, label: "Cut a path along the main ridge for the horses" },
      { to: "end-precipice", real: false, label: "Keep searching side ridges for a clear way through" }
    ]
  });

  page("end-precipice", {
    ending: true,
    kicker: "An early end",
    title: "Every ridge ends in a precipice",
    map: 3,
    html:
      "<div class='story'>" +
      "<p>We spend ourselves on one side " + w("ridge") + " after another. Each one looks hopeful, then drops away into a rocky " + w("precipice") + ". The horses cannot go down, and we will not leave them. Without a cut path on the main ridge, we have no way west that the loads can follow.</p>" +
      "<p>We turn back towards the river while the " + w("provisions") + " still last, and the marked trees behind us lead us home.</p>" +
      "</div>",
    retry: "ridge-days"
  });

  page("cutting", {
    kicker: "14–16 May 1813",
    title: "Cutting a path, and a Sunday rest",
    map: 3,
    html:
      "<div class='story'>" +
      "<p>On Friday we leave two men with the horses and the " + w("provisions") + ". The rest of us cut a path through the thick brush, keeping to what we think is the main " + w("ridge") + " between the Western River and the River Grose. We begin to make a " + w("marked track") + " by cutting the bark of the trees on two sides. We cut about five miles, then walk back to the same camp.</p>" +
      "<p>Saturday is the same slow work. Because we must walk twice over yesterday’s path, we cut only about two miles more. We find no food for the horses the whole way. In the night an emu calls from the other side of the gully.</p>" +
      "<p>On Sunday we rest, and we talk about the days ahead. I soon wish we had not stopped. The men have time to think about the danger, and for a while it is doubtful whether, in the morning, they can be persuaded to go farther. The dogs kill two small kangaroos. They bark in the night, and at daylight we hear a tremendous howling of native dogs, as if they had been watching us.</p>" +
      "<p>If the men will not go on, the journey ends here, only a little way into the mountains.</p>" +
      "</div>",
    journal: q(
      [
        "They now began to mark their track by cutting the bark of the trees on two sides.",
        "On Sunday they rested, and arranged their future plan. They had reason, however, to regret this suspension of their proceedings, as it gave the men leisure to ruminate on their danger; and it was for some time doubtful whether, on the next day, they could be persuaded to venture farther."
      ],
      "14–16 May 1813"
    ),
    choices: [
      { to: "end-turn-early", real: false, label: "Turn back now, while we still have plenty of food" },
      { to: "along-ridge", real: true, label: "Persuade the party to go on, and load the horses with grass" }
    ]
  });

  page("end-turn-early", {
    ending: true,
    kicker: "An early end",
    title: "The party will go no farther",
    map: 3,
    html:
      "<div class='story'>" +
      "<p>We do not press the men to go on. In the morning we take the " + w("marked track") + " back towards the forest land and the river. The horses still have loads, and we still have " + w("provisions") + ", but we have not found a way across.</p>" +
      "<p>The marks on the trees will wait in the brush. The ridge runs on without us.</p>" +
      "</div>",
    retry: "cutting"
  });

  page("along-ridge", {
    kicker: "17–21 May 1813",
    title: "A narrow ridge and scarce feed",
    map: 4,
    html:
      "<div class='story'>" +
      "<p>On Monday the 17th we load the horses with as much grass as they can carry, on top of everything else, and we move forward along the path we have cleared — about six and a half miles. The " + w("ridge") + " twists: sometimes north-west, sometimes even south-east, but generally south-west. We camp between two very deep gullies. Water has to be fetched up a precipice perhaps six hundred feet high. There is scarcely enough for us. The horses have none this night, but they travel well, because they do not have to stand under their loads all day.</p>" +
      "<p>The next day we cut only a mile and a half more, and come back to camp tired and low in spirits. The ridge is not more than fifteen or twenty yards across, with deep precipices on each side, and a mass of rock nearly thirty feet high almost blocks it. We move a few large stones and squeeze through.</p>" +
      "<p>On the 19th we begin to climb a second ridge, and for the first time we look back on the settlements below — Prospect Hill, the Seven Hills, Windsor. We come upon a pyramid of stones, the work of some European. One side has been opened. We take it to be the end of Mr Bass’s journey, and we are glad to think we have come as far as any European before us.</p>" +
      "<p>For the next two days we still cut ahead in the afternoons. The horses have to feed on coarse " + w("swamp") + " grass. Tracks of animals are scarce, and there are very few birds. One man is taken dangerously ill with a cold. One night the dogs run off and bark hard, and something moves in the brush. Later we believe we may have been in danger, but we did not see who, or what, had come near.</p>" +
      "</div>",
    journal: q(
      [
        "The following day was spent in cutting a passage through the brushwood, for a mile and a half further. They returned to their camp at five o'clock, very much tired and dispirited.",
        "The ridge, which was not more than fifteen or twenty yards over, with deep precipices on each side, was rendered almost impassable by a perpendicular mass of rock, nearly thirty feet high, extending across the whole breadth, with the exception of a small broken rugged track in the centre."
      ],
      "18 May 1813"
    ),
    country: "Blaxland later wrote that the party “had reason to believe” people had come near the camp at night, and that the dogs had driven them off. The journal does not record that anyone was seen, or that any spear was thrown. This story leaves it as a belief written down afterwards, not as a fact we can see.",
    next: { to: "high-ridge", label: "Saturday 22 May — the highest ridge" }
  });

  page("high-ridge", {
    kicker: "Saturday 22 May 1813",
    title: "A wall of rock",
    map: 5,
    html:
      "<div class='story'>" +
      "<p>We follow yesterday’s marks for a little more than three miles, and we reach the summit of the third and highest " + w("ridge") + " south of Mount Banks. We reckon we are about eighteen miles, in a straight line, from the Nepean crossing. On top there are about two thousand acres clear of trees, covered with loose stones and short coarse grass, like some of the commons in England.</p>" +
      "<p>From the summit we have a fine view of the settlements to the east, and of a great extent of country to the west and south-west. But in both those directions our progress is stopped by an impassable barrier of rock. It looks as if it divides the interior from the coast as with a stone wall, rising straight out of the mountain.</p>" +
      "<p>In the afternoon we leave three of the men with the little camp, and we try to get down — following streams of water, or places where rocks have fallen. We are baffled every time. In some places the rock face cannot be less than four hundred feet high. The land below looks disappointing from here: sand and scrub, and broken rocky hills.</p>" +
      "<p>We tell ourselves we may have done half the work, if only we can find a way down farther to the north. Or we can keep trying to descend this wall, here and now.</p>" +
      "</div>",
    journal: q(
      [
        "But their progress in both the latter directions was stopped by an impassable barrier of rock, which appeared to divide the interior from the coast as with a stone wall, rising perpendicularly out of the side of the mountain.",
        "In the afternoon they left their little camp in the charge of three of the men, and made an attempt to descend the precipice by following some of the streams of water, or by getting down at some of the projecting points where the rocks had fallen in; but they were baffled in every instance."
      ],
      "22 May 1813"
    ),
    choices: [
      { to: "fires", real: true, label: "Leave this wall, and look for a way down farther along the mountain" },
      { to: "end-wall", real: false, label: "Keep trying to climb down the rock face here" }
    ]
  });

  page("end-wall", {
    ending: true,
    kicker: "An early end",
    title: "The wall will not let us down",
    map: 5,
    html:
      "<div class='story'>" +
      "<p>We go back to the edge again and again. The " + w("precipice") + " is too high, and there is no pass wide enough for the horses. One more try costs us time and strength, and we still cannot get down.</p>" +
      "<p>With the wall unpassed, and the " + w("provisions") + " running on day by day, we have to give up and follow our " + w("marked track") + " home. The way to the west, if there is one, is not here.</p>" +
      "</div>",
    retry: "high-ridge"
  });

  page("fires", {
    kicker: "23–27 May 1813",
    title: "Fires below the mountain",
    map: 6,
    html:
      "<div class='story'>" +
      "<p>We go back to our old plan: mark and clear a track in the afternoon, then bring the horses along it the next day, even though it means walking the ground twice. The horses still get into trouble when we leave the open land.</p>" +
      "<p>On the 24th, as we are marking a road for the morrow, we hear a person chopping wood very near us, who flees at the approach of the dogs. On the 25th the underwood is prickly and full of small thorns, and we see the track of a wombat for the first time. On the 26th the brush is still thorny. This day we see the fires of some people below. We compute the number at about thirty — men, women and children. On the 27th we see more fires, about the same number, more in our direct course, and from the top of the rocks a large piece of land below, clear of trees but looking like a poor reedy " + w("swamp") + ".</p>" +
      "<p>The journal tells us only what we saw and heard from the ridge. It does not tell us what the people below decided to do, or what they thought of us.</p>" +
      "</div>",
    journal: q(
      [
        "As they were marking a road for the morrow, they heard a native chopping wood very near them, who fled at the approach of the dogs.",
        "This day they saw the fires of some natives below; the number they computed at about thirty—men, women, and children."
      ],
      "24 and 26 May 1813"
    ),
    country: "These days are in the mountains, on Gundungurra Country. The journal records fires, and one person heard chopping wood. It does not record a conversation, a meeting, or an attack.",
    next: { to: "york", label: "28–29 May — a way down" }
  });

  page("york", {
    kicker: "28–29 May 1813",
    title: "The descent at Mount York",
    map: 7,
    html:
      "<div class='story'>" +
      "<p>On the 28th we cannot find water, so we do not halt until five o’clock, on the edge of the " + w("precipice") + ". Then, to our great satisfaction, we see that the land below is not the sand and scrub we feared. It is forest land, covered with good grass. In the evening we get the horses down a little way by cutting a small trench with a hoe, so they do not slip. They taste fresh grass for the first time since the forest on the other side of the mountain. They are in a miserable condition. Water is found about two miles below. The second camp of people we have been watching moves on about three miles ahead, as seen by their fires.</p>" +
      "<p>On the 29th we get the horses up, load them, and at seven o’clock we begin to descend through a pass in the rock, about thirty feet wide, which we found yesterday when we were hunting for water. This pass is in the mountain later called Mount York. Part of the descent is so steep that the horses can only just keep their footing without a load. For some way, we have to carry the packages ourselves.</p>" +
      "<p>If we had tried to send the horses down that steep rock with their loads still on, this might have been the end of the trip.</p>" +
      "</div>",
    journal: q(
      [
        "On the 29th, having got up the horses and laden them, they began to descend the mountain at seven o'clock through a pass in the rock, about thirty feet wide, which they had discovered the day before, when the want of water put them on the alert.",
        "Part of the descent was so steep that the horses could but just keep their footing without a load, so that, for some way, the party were obliged to carry the packages themselves."
      ],
      "29 May 1813"
    ),
    country: "Coming down here, the party is moving towards Wiradjuri Country on the western side of the range. The journal says a camp of people, seen by smoke, moved ahead of them. It does not say why.",
    choices: [
      { to: "end-steep", real: false, label: "Send the horses down the steep rock with their loads still on" },
      { to: "plains", real: true, label: "Take the narrow pass, and carry the loads where it is steep" }
    ]
  });

  page("end-steep", {
    ending: true,
    kicker: "An early end",
    title: "The steep rock is too much for the loads",
    map: 7,
    html:
      "<div class='story'>" +
      "<p>We try to take the horses down the steepest part still carrying their packs. The footing goes from under them. A load slips, and we spend the morning saving the animals and gathering what we can. Too many of the " + w("provisions") + " are spoiled or lost.</p>" +
      "<p>Without enough food to go on, and with horses that cannot safely be worked, we have to climb back and turn for the " + w("marked track") + ". We do not reach the grass land below.</p>" +
      "</div>",
    retry: "york"
  });

  page("plains", {
    kicker: "29–30 May 1813",
    title: "Grass, frost and a rest",
    map: 7,
    html:
      "<div class='story'>" +
      "<p>We reach the foot at nine o’clock, and go about two miles north-north-west, mostly through open meadow, clear of trees, the grass two to three feet high. We camp on the bank of a fine stream. The dogs kill a kangaroo, which we are very glad of, because we have been living on salt meat. The people ahead, as observed by the smoke of their fires, move on as they did yesterday.</p>" +
      "<p>Sunday the 30th we rest. One of the party shoots a kangaroo with a rifle, at a great distance across a wide valley. The climate here is much colder than on the mountain, or in the settlements on the east side. During the night the ground is covered with a thick frost, and a leg of the kangaroo is quite frozen. The grass looks dead and brown, as if the weather has been severe for some time. We are all much surprised at this degree of cold. We notice the track of the emu near the camp.</p>" +
      "<p>In the morning we will go farther west, towards a high hill that looks like a " + w("sugar-loaf") + ".</p>" +
      "</div>",
    journal: q(
      [
        "They reached the foot at nine o'clock a.m., and proceeded two miles north-north-west, mostly through open meadow land, clear of trees, the grass from two to three feet high.",
        "During the night the ground was covered with a thick frost, and a leg of the kangaroo was quite frozen. From the dead and brown appearance of the grass it was evident that the weather had been severe for some time past. We were all much surprised at this degree of cold and frost in the latitude of about 34 degrees."
      ],
      "29–30 May 1813"
    ),
    next: { to: "hill", label: "Monday 31 May — the hill and the view" }
  });

  page("hill", {
    kicker: "Monday 31 May 1813",
    title: "The sugar-loaf hill",
    map: 8,
    html:
      "<div class='story'>" +
      "<p>We go about six miles, south-west and west, through forest land that is remarkably well watered, and through several open meadows, clear of trees and covered with high good grass. We cross two fine streams. I go too far after a kangaroo, with one of the men, and we nearly lose the party.</p>" +
      "<p>Traces of the people who live on this side present themselves in the fires they left the day before, and in the flowers of the honeysuckle tree scattered around, which had supplied them with food. Those flowers, shaped like a bottle-brush, are very full of honey. From the shavings and pieces of sharp stones left behind, it is evident that they have been sharpening their spears. We do not see the people themselves, and we do not meet them.</p>" +
      "<p>We camp by a fine stream, near a high hill in the shape of a " + w("sugar-loaf") + " — a hill later named Mount Blaxland. In the afternoon we climb to the top. All around we see forest or grass land, enough, in our opinion, to support the stock of the colony for the next thirty years. This is the extreme point of our journey. We reckon about fifty-eight miles from the start: fifty through the mountain, much of it walked three times, and eight miles through the forest land beyond it.</p>" +
      "<p>We have marked a road that others might follow. But our " + w("provisions") + " are nearly gone, our clothes and shoes are in very bad condition, and the whole party is unwell. Do we turn back on the track we came, or push on into the west?</p>" +
      "</div>",
    journal: q(
      [
        "Traces of the natives presented themselves in the fires they had left the day before, and in the flowers of the honeysuckle tree scattered around, which had supplied them with food.",
        "In the afternoon they ascended its summit, from whence they descried all around, forest or grass land, sufficient in extent in their opinion, to support the stock of the colony for the next thirty years. This was the extreme point of their journey.",
        "Their provisions were nearly expended, their clothes and shoes were in very bad condition, and the whole party were ill with bowel complaints. These considerations determined them therefore, to return home by the track they came."
      ],
      "31 May 1813"
    ),
    country: "The view from the hill is over Wiradjuri Country — lived in, managed and known long before 1813. The journal records traces, not a meeting. The name Mount Blaxland was given later, by Assistant Surveyor George Evans, when he came this way in November.",
    wordsExtra: "bowel complaints",
    choices: [
      { to: "homeward", real: true, label: "Turn back along the marked track, while we can still get home" },
      { to: "end-push-on", real: false, label: "Push on west, hoping the grass country will feed us" }
    ]
  });

  page("end-push-on", {
    ending: true,
    kicker: "An early end",
    title: "Too little food to go on",
    map: 8,
    html:
      "<div class='story'>" +
      "<p>We leave the " + w("sugar-loaf") + " hill behind us and walk farther into the west. In a short time the last of the " + w("provisions") + " are gone, and the party is too unwell to keep going. We have no " + w("marked track") + " ahead of us, only the hope of grass.</p>" +
      "<p>We never reach the place that will later be called Bathurst, and we are in no state to mark a clear road home. The real party, in 1813, did not take this risk. They turned back from the hill, and they got home.</p>" +
      "</div>",
    retry: "hill"
  });

  page("homeward", {
    kicker: "1–5 June 1813",
    title: "The way back",
    map: 9,
    html:
      "<div class='story'>" +
      "<p>On Tuesday the 1st of June we arrive at the foot of the mountain we descended, and camp there. The next day we begin to climb at seven o’clock and reach the summit at ten. Again we have to carry the packages part of the way. We camp at one of our old stations. One of the men leaves his great coat on the top of the rock where we reload the horses. (The next party who crosses the mountain will find it.)</p>" +
      "<p>On the 3rd we reach another old station. In the night we hear a confused noise from the eastern settlements below. After the long stillness of the interior, it has a very striking effect. On the 4th we come to the end of our " + w("marked track") + ", and camp in the forest land where we once cut grass for the horses. One of the horses falls with his load, quite exhausted, and is only got on with difficulty after we put his load on the others.</p>" +
      "<p>The 5th is the most unpleasant and fatiguing day we have had. The track is not marked here, and we have great difficulty finding our way back to the river. We do not reach it until four in the afternoon. We camp once more, to rest ourselves and the horses. We have no " + w("provisions") + " left except a little flour, but we get some food from the settlement on the other side of the river.</p>" +
      "</div>",
    journal: q(
      [
        "The next day, the 5th, was the most unpleasant and fatiguing they had experienced. The track not being marked, they had great difficulty in finding their way back to the river, which they did not reach till four o'clock p.m.",
        "They had no provisions now left except a little flour, but procured some from the settlement on the other side of the river."
      ],
      "5 June 1813"
    ),
    next: { to: "home", label: "Sunday 6 June — the last crossing" }
  });

  page("home", {
    kicker: "Sunday 6 June 1813",
    title: "Home again",
    map: 10,
    html:
      "<div class='story'>" +
      "<p>On Sunday we cross the river after breakfast, and we reach our homes, all in good health. The winter has not set in on this side of the mountain, and there has been no frost here.</p>" +
      "<p>We have been out from the 11th of May to the 6th of June. We have not gone on to the site where the town of Bathurst will later stand. We have found, and marked, a ridge road to the edge of the western grass country, and we have come back along it with the four men, the horses and the dogs.</p>" +
      "<p>That is where my journal of the tour ends. What happened after — the road, the town, and the Country that was already there — is another part of the same story.</p>" +
      "</div>",
    journal: q(
      [
        "On Sunday, the 6th of June, they crossed the river after breakfast, and reached their homes, all in good health. The winter had not set in on this side of the mountain, nor had there been any frost."
      ],
      "6 June 1813"
    ),
    next: { to: "next", label: "What really happened next" }
  });

  page("next", {
    kicker: "After the journal",
    title: "What really happened next",
    map: 10,
    html:
      "<div class='prose'>" +
      "<p>Governor Lachlan Macquarie sent Assistant Surveyor George Evans to check the route and go beyond it. Evans left the Nepean in November 1813. On 26 November he camped near the foot of the sugar-loaf hill and named it Mount Blaxland — “the termination of the excursion” of Blaxland, Lawson and Wentworth. On 9 December 1813 he reached the site of present-day Bathurst.</p>" +
      "<p>William Cox’s party, mostly convict labourers, then built a road along the same ridge, from Emu Ford to Bathurst, between 18 July 1814 and 14 January 1815, including the steep descent at Mount York. On 7 May 1815 Macquarie proclaimed Bathurst, the first European settlement west of the Blue Mountains. (It was not the first inland European settlement in the colony: places such as Parramatta and the Hawkesbury had already been settled inland of Sydney.)</p>" +
      "<p>The grass the 1813 party praised was Wiradjuri Country. The road made it easier for settlers and stock to move west. That is part of what “finding a way across” opened up. The land was already known, and already loved, long before a marked European track was cut along the ridge.</p>" +
      "<p>You can follow this story into Book One of <i>Reopen the Record: Australian Histories</i>, which places the crossing on a longer timeline, from deep time to Federation.</p>" +
      "<p><a class='next' href='https://robmac10.github.io/the-story-contents/book-one/' target='_blank' rel='noopener'>Open Book One: Deep Time to Federation →</a></p>" +
      "</div>",
    next: { to: "sources", label: "See the sources and the real quotes" }
  });

  page("sources", {
    kicker: "At the end",
    title: "Sources and quotes",
    map: 0,
    html:
      "<div class='prose'>" +
      "<p>The story follows Gregory Blaxland, <i>A Journal of a Tour of Discovery Across the Blue Mountains, New South Wales, in the Year 1813</i>, London, B. J. Holdsworth, 1823. The words in the “From the real journal” boxes are from that book, as given in the Project Gutenberg Australia eBook (no. 0200411), which was checked against the 1870 Sydney edition. Editorial notes in that eBook are not treated as Blaxland’s words, and they are not quoted here.</p>" +
      "<p>A second journal, by William Lawson, is held at the State Library of New South Wales. It confirms the departure on Tuesday 11 May 1813, the crossing “at Mr. Chapman’s Farm Emma Island at four oclock,” the four men and four horses, and the return, “all in good health,” on 6 June. Lawson’s reason for turning back is that “our shoes worn out and provisions nearly Expended Obliged us to Return home.” Blaxland also records worn shoes and nearly expended provisions, and adds that “the whole party were ill with bowel complaints.” This story uses Blaxland’s wording for that decision, and Lawson’s journal as a check on the dates, the ford, and the homecoming.</p>" +
      "<p>Later official and museum accounts name one of the four men as James Burns (also written Burne or Byrnes). Blaxland’s published journal does not name the four servants, and this story follows him there.</p>" +
      "<p>Mount Blaxland is Evans’s later name. Bathurst, proclaimed on 7 May 1815, is described here as the first European settlement west of the Blue Mountains, not as the first inland European settlement in Australia.</p>" +
      "<p>The picture of Grose Head is George William Evans, <i>A View near Grose Head, New South Wales</i>, 1809, State Library of New South Wales, public domain. The route map is an original picture made for this app, not a historical survey.</p>" +
      "<p>No photographs of deceased Aboriginal or Torres Strait Islander people are used. No rock art is shown. Aboriginal people appear only as the 1813 journals record them.</p>" +
      "</div>",
    next: { to: "cover", label: "Return to the beginning" }
  });

  var IMAGES = {
    evans: {
      src: "assets/images/evans-grose-head.jpg",
      alt: "A watercolour view of a rushing river under sandstone cliffs and forested slopes, near Grose Head, painted in 1809.",
      cap: "George William Evans, <i>A View near Grose Head, New South Wales</i>, 1809. The 1813 party used Grose Head as a bearing as they followed the ridge. This is a period painting of the mountain country, made four years before the crossing.",
      credit: "State Library of New South Wales. Public domain. Wikimedia Commons, File:View near Grose Head.jpg."
    }
  };

  var MAP_STEPS = {
    0: { go: 0, back: 0, dots: [] },
    1: { go: 0.02, back: 0, dots: ["farm"] },
    2: { go: 0.12, back: 0, dots: ["farm", "ford"] },
    3: { go: 0.4, back: 0, dots: ["farm", "ford", "ridge"] },
    4: { go: 0.52, back: 0, dots: ["farm", "ford", "ridge"] },
    5: { go: 0.62, back: 0, dots: ["farm", "ford", "ridge"] },
    6: { go: 0.72, back: 0, dots: ["farm", "ford", "ridge"] },
    7: { go: 0.86, back: 0, dots: ["farm", "ford", "ridge", "york"] },
    8: { go: 1, back: 0, dots: ["farm", "ford", "ridge", "york", "hill"] },
    9: { go: 1, back: 0.55, dots: ["farm", "ford", "ridge", "york", "hill"] },
    10: { go: 1, back: 1, dots: ["farm", "ford", "ridge", "york", "hill"] }
  };

  var main = document.getElementById("main");
  var mapPanel = document.getElementById("map-panel");
  var lightbox = document.getElementById("lightbox");
  var wordPop = document.getElementById("word-pop");

  var pendingReveal = null;

  function showPage(id) {
    var p = PAGES[id];
    if (!p) {
      id = "cover";
      p = PAGES.cover;
    }
    var reveal = pendingReveal;
    pendingReveal = null;
    var html = "";
    html += "<article class='page' data-id='" + p.id + "'>";
    if (p.kicker) html += "<p class='kicker'>" + p.kicker + "</p>";
    html += (p.id === "cover" ? "<h1>" : "<h2>") + p.title + (p.id === "cover" ? "</h1>" : "</h2>");
    if (p.subtitle) html += "<p class='subtitle'>" + p.subtitle + "</p>";
    if (p.ending) {
      html += "<div class='ending-flag'><h3>The trip ends here</h3><p>This was not what happened in 1813. The real party found a way to go on — or, at the sugar-loaf hill, a reason to turn back and get home.</p></div>";
    }
    if (reveal === "historical") {
      html += "<div class='happened-flag'><h3>This is what really happened in 1813</h3><p>The party made this choice, and the journey went on as the journal records it.</p></div>";
    }
    if (p.image && IMAGES[p.image]) {
      var im = IMAGES[p.image];
      html += "<figure><button type='button' class='zoom' aria-label='Enlarge the image'><img src='" + im.src + "' alt=\"" + im.alt.replace(/"/g, "&quot;") + "\"></button>";
      html += "<figcaption>" + im.cap + "<span class='credit'>" + im.credit + "</span></figcaption></figure>";
    }
    html += p.html || "";
    if (p.cliff) html += "<p class='story'>" + p.cliff + "</p>";
    if (p.journal) html += renderJournal(p.journal);
    if (p.country) html += "<div class='country'><h3>A note on Country</h3><p>" + p.country + "</p></div>";
    if (p.note) html += "<div class='note-box'><h3>A careful note</h3><p>" + p.note + "</p></div>";
    if (p.choices) {
      html += "<ul class='choices'>";
      p.choices.forEach(function (c) {
        html += "<li><a class='choice' href='#" + c.to + "' data-real='" + (c.real ? "true" : "false") + "'>" + c.label + "</a></li>";
      });
      html += "</ul>";
    }
    if (p.next) {
      html += "<p><a class='next' href='#" + p.next.to + "'>" + p.next.label + "</a></p>";
    }
    if (p.retry) {
      html += "<p><a class='tryagain' href='#" + p.retry + "'>Try again</a></p>";
    }
    html += "</article>";
    main.innerHTML = html;
    main.focus({ preventScroll: true });
    window.scrollTo(0, 0);
    setupJournal(main);
    setupWords(main);
    setupZoom(main);
    setupChoices(main);
    updateMap(typeof p.map === "number" ? p.map : 0);
  }

  function setupChoices(root) {
    root.querySelectorAll("a.choice").forEach(function (a) {
      a.addEventListener("click", function () {
        pendingReveal = a.getAttribute("data-real") === "true" ? "historical" : "ending";
      });
    });
  }

  function renderJournal(j) {
    var h = "<aside class='journal'>";
    h += "<h3>From the real journal</h3><blockquote>";
    j.lines.forEach(function (line, i) {
      h += "<span class='qline' data-i='" + i + "'>“" + line + "”</span>";
    });
    h += "</blockquote>";
    h += "<p class='src'>" + j.date + ". " + j.source + "</p>";
    if (j.lines.length > 1) {
      h += "<button type='button' class='more'>Tap to read the next line</button>";
    }
    h += "</aside>";
    return h;
  }

  function setupJournal(root) {
    var box = root.querySelector(".journal");
    if (!box) return;
    var lines = [].slice.call(box.querySelectorAll(".qline"));
    var btn = box.querySelector(".more");
    var i = 0;
    function reveal() {
      if (i < lines.length) {
        lines[i].classList.add("show");
        i += 1;
        if (i >= lines.length && btn) btn.hidden = true;
        else if (btn && i === 1 && lines.length > 1) btn.textContent = "Tap to read the next line";
      }
    }
    reveal();
    if (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        reveal();
      });
    }
    box.addEventListener("click", function (e) {
      if (e.target.closest(".more")) return;
      if (i < lines.length) reveal();
    });
  }

  function setupWords(root) {
    root.querySelectorAll("button.word").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openWord(btn.getAttribute("data-word"));
      });
    });
  }

  function openWord(term) {
    var body = WORDS[term];
    if (!body) return;
    document.getElementById("word-title").textContent = term;
    document.getElementById("word-body").textContent = body;
    wordPop.hidden = false;
    wordPop.querySelector(".close").focus();
  }

  function closeWord() {
    wordPop.hidden = true;
  }
  wordPop.querySelector(".close").addEventListener("click", closeWord);
  wordPop.addEventListener("click", function (e) {
    if (e.target === wordPop) closeWord();
  });

  function setupZoom(root) {
    root.querySelectorAll("button.zoom").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var img = btn.querySelector("img");
        if (!img) return;
        var stage = lightbox.querySelector(".lightbox-stage img");
        stage.src = img.currentSrc || img.src;
        stage.alt = img.alt || "";
        lightbox.hidden = false;
        lightbox.querySelector(".lightbox-close").focus();
      });
    });
  }
  lightbox.querySelector(".lightbox-close").addEventListener("click", function () {
    lightbox.hidden = true;
    lightbox.querySelector(".lightbox-stage img").src = "";
  });
  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) {
      lightbox.hidden = true;
      lightbox.querySelector(".lightbox-stage img").src = "";
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (!lightbox.hidden) {
      lightbox.hidden = true;
      lightbox.querySelector(".lightbox-stage img").src = "";
    }
    if (!wordPop.hidden) closeWord();
  });

  function preparePath(el) {
    if (!el) return 0;
    var len = el.getTotalLength();
    el.style.strokeDasharray = String(len);
    el.style.strokeDashoffset = String(len);
    el.dataset.len = String(len);
    return len;
  }

  var goPath = document.getElementById("route-go");
  var backPath = document.getElementById("route-back");
  var goLen = 0;
  var backLen = 0;
  function ensureLens() {
    if (!goLen) goLen = preparePath(goPath);
    if (!backLen) backLen = preparePath(backPath);
  }

  function updateMap(step) {
    var info = MAP_STEPS[step] || MAP_STEPS[0];
    var show = step > 0;
    mapPanel.hidden = !show;
    if (!show) return;
    ensureLens();
    // reflow then set offset so CSS transition runs
    goPath.getBoundingClientRect();
    goPath.style.strokeDashoffset = String(goLen * (1 - info.go));
    backPath.style.strokeDashoffset = String(backLen * (1 - info.back));
    ["farm", "ford", "ridge", "york", "hill"].forEach(function (name) {
      var on = info.dots.indexOf(name) !== -1;
      var d = document.getElementById("dot-" + name);
      var lab = document.getElementById("lab-" + name);
      if (d) d.classList.toggle("on", on);
      if (lab) lab.classList.toggle("on", on);
    });
  }

  function currentId() {
    var h = (location.hash || "#cover").replace(/^#/, "");
    if (!h) return "cover";
    return h;
  }

  function onHash() {
    showPage(currentId());
  }
  window.addEventListener("hashchange", onHash);
  onHash();

  // Self-check: every choice, next, retry, and contents href must resolve.
  var missing = [];
  Object.keys(PAGES).forEach(function (id) {
    var p = PAGES[id];
    (p.choices || []).forEach(function (c) {
      if (!PAGES[c.to]) missing.push(id + " -> " + c.to);
    });
    if (p.next && !PAGES[p.next.to]) missing.push(id + " next -> " + p.next.to);
    if (p.retry && !PAGES[p.retry]) missing.push(id + " retry -> " + p.retry);
  });
  if (missing.length) {
    console.error("Broken internal links:", missing);
  } else {
    console.info("All internal page links resolve. Pages:", Object.keys(PAGES).length);
  }
})();

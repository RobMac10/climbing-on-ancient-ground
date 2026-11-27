/* Climbing on Ancient Ground — a bare interactive story */
(function () {
  "use strict";

  var PAGES = {};

  function page(id, data) {
    data.id = id;
    PAGES[id] = data;
  }

  page("cover", {
    title: "Climbing on Ancient Ground",
    subtitle: "Blaxland’s Blue Mountains Journal, May–June 1813",
    image: "evans",
    notice: "This story is set on Dharug, Gundungurra and Wiradjuri Country. It names people who have died, and it talks about a journey that later opened the way for settlers to move west. Aboriginal and Torres Strait Islander readers may wish to take care. No photographs of deceased Aboriginal or Torres Strait Islander people are used, and no rock art is shown.",
    html:
      "<div class='prose'>" +
      "<p>In May 1813, Gregory Blaxland, William Lawson and William Charles Wentworth set out from a farm at South Creek, west of Sydney, with four men, four horses and five dogs. They were looking for a way across the Blue Mountains — and for new grass for the colony’s stock.</p>" +
      "<p>This story follows their journey, day by day. You travel as if you were walking with Blaxland. When two paths appear, choose one. If the trip ends early, you can try again.</p>" +
      "<p>The land they crossed was already Aboriginal Country, with paths known for thousands of years.</p>" +
      "</div>",
    next: { to: "start", label: "Begin the story" }
  });

  page("start", {
    kicker: "Before the start",
    title: "Looking for grass",
    html:
      "<div class='story'>" +
      "<p>My name is Gregory Blaxland. I farm at South Creek, near the river lands west of Sydney. Lieutenant Lawson is coming with me, and so is young Mr Wentworth. Four men will walk with us. We will take four horses, loaded with provisions, and five dogs.</p>" +
      "<p>We are not looking for gold, or for a river that runs to another sea. We are looking for grass. The pastures around the settled country have been heavily used. Grants of land near the coast only go so far, and dry seasons in 1812 and 1813 have made good feed harder to find. If we can find a way over the mountains, there may be more grass beyond them.</p>" +
      "<p>From the farms, those mountains look like a blue wall. Other parties have already tried to find a way, and have come home. Tomorrow we leave the farm.</p>" +
      "</div>",
    next: { to: "depart", label: "Tuesday 11 May 1813" }
  });

  page("depart", {
    kicker: "Tuesday 11 May 1813",
    title: "Leaving South Creek",
    html:
      "<div class='story'>" +
      "<p>We leave my farm at South Creek in the morning, the horses laden, the dogs running beside us. Two other gentlemen come this far, then turn back. The four men stay with Lawson, Wentworth and me.</p>" +
      "<p>Late in the day we reach the Nepean River. We do not look for a boat. We cross at the ford onto Emu Island, at four o’clock, and walk on through forest and good pasture. At five we encamp at the foot of the first rise.</p>" +
      "<p>Ahead, the ground rises. Deep valleys cut into the mountains, and high ground runs between them. In the morning we will have to choose which way to go.</p>" +
      "</div>",
    choices: [
      { to: "end-valleys", label: "Go up through the valleys" },
      { to: "ridge-days", label: "Go along the high ground between the valleys" }
    ]
  });

  page("end-valleys", {
    ending: true,
    kicker: "An early end",
    title: "Stopped in the valleys",
    html:
      "<div class='story'>" +
      "<p>We take the horses down into a deep gully. The rock walls rise around us. There is no safe way up the other side with the loads, and we cannot find a path through.</p>" +
      "<p>We turn the horses around and make our way back towards the Nepean, and then to South Creek.</p>" +
      "</div>",
    retry: "depart"
  });

  page("ridge-days", {
    kicker: "12–13 May 1813",
    title: "Thick brush on the high ground",
    image: "evans",
    html:
      "<div class='story'>" +
      "<p>On Wednesday we wait until the heavy dew is off, about nine o’clock, and then we climb the high ground we camped under. There is a large lagoon of good water, full of rushes. Grose Head stands away to the north by east.</p>" +
      "<p>The brush is thick. Trees get in the horses’ way. Most of the way, deep rocky gullies drop on each side, and the ground itself is crooked. That night we have just enough water in a hole in the rock. We find a kangaroo that has been killed by an eagle, and only a small patch of grass for the horses.</p>" +
      "<p>On the third day we come into more open forest — we think perhaps two thousand acres — and we see a European track cut in the bark of trees. Several native huts show themselves at different places. Then the brush gets thicker than any we have met. Other high ground runs off to the sides. Tomorrow we must decide whether to try those ways, or to cut a path through the thick brush we are in.</p>" +
      "<p>Some of the horses, while standing, fall under their loads. The dogs kill a large kangaroo. Tonight we camp in the forest, with grass and water enough.</p>" +
      "</div>",
    choices: [
      { to: "cutting", label: "Cut a path through the thick brush for the horses" },
      { to: "end-precipice", label: "Try the side ways, hoping for a clearer path" }
    ]
  });

  page("end-precipice", {
    ending: true,
    kicker: "An early end",
    title: "The side ways end in a drop",
    html:
      "<div class='story'>" +
      "<p>We spend ourselves on one side way after another. Each one looks hopeful, then drops away into a rocky precipice. The horses cannot go down, and we will not leave them. We cannot find a way west that the loads can follow.</p>" +
      "<p>We turn back towards the river while the provisions still last, and the marked trees behind us lead us home.</p>" +
      "</div>",
    retry: "ridge-days"
  });

  page("cutting", {
    kicker: "14–16 May 1813",
    title: "Cutting a path, and a Sunday rest",
    html:
      "<div class='story'>" +
      "<p>On Friday we leave two men with the horses and the provisions. The rest of us cut a path through the thick brush, keeping to what we think is the main ridge between the Western River and the River Grose. We begin to make a marked track by cutting the bark of the trees on two sides. We cut about five miles, then walk back to the same camp.</p>" +
      "<p>Saturday is the same slow work. Because we must walk twice over yesterday’s path, we cut only about two miles more. We find no food for the horses the whole way. In the night an emu calls from the other side of the gully.</p>" +
      "<p>On Sunday we rest, and we talk about the days ahead. I soon wish we had not stopped. The men have time to think about the danger, and for a while it is doubtful whether, in the morning, they can be persuaded to go farther. The dogs kill two small kangaroos. They bark in the night, and at daylight we hear a tremendous howling of native dogs, as if they had been watching us.</p>" +
      "<p>If the men will not go on, the journey ends here, only a little way into the mountains.</p>" +
      "</div>",
    choices: [
      { to: "end-turn-early", label: "Turn back now, while we still have plenty of food" },
      { to: "along-ridge", label: "Persuade the party to go on, and load the horses with grass" }
    ]
  });

  page("end-turn-early", {
    ending: true,
    kicker: "An early end",
    title: "The party will go no farther",
    html:
      "<div class='story'>" +
      "<p>We do not press the men to go on. In the morning we take the marked track back towards the forest land and the river. The horses still have loads, and we still have provisions, but we have not found a way across.</p>" +
      "<p>The marks on the trees will wait in the brush.</p>" +
      "</div>",
    retry: "cutting"
  });

  page("along-ridge", {
    kicker: "17–21 May 1813",
    title: "A narrow path and scarce feed",
    html:
      "<div class='story'>" +
      "<p>On Monday the 17th we load the horses with as much grass as they can carry, on top of everything else, and we move forward along the path we have cleared — about six and a half miles. The ground twists: sometimes north-west, sometimes even south-east, but generally south-west. We camp between two very deep gullies. Water has to be fetched up a precipice perhaps six hundred feet high. There is scarcely enough for us. The horses have none this night, but they travel well, because they do not have to stand under their loads all day.</p>" +
      "<p>The next day we cut only a mile and a half more, and come back to camp tired and low in spirits. The path is not more than fifteen or twenty yards across, with deep precipices on each side, and a mass of rock nearly thirty feet high almost blocks it. We move a few large stones and squeeze through.</p>" +
      "<p>On the 19th we begin to climb a second rise, and for the first time we look back on the settlements below — Prospect Hill, the Seven Hills, Windsor. We come upon a pyramid of stones, the work of some European. One side has been opened. We take it to be the end of Mr Bass’s journey, and we are glad to think we have come as far as any European before us.</p>" +
      "<p>For the next two days we still cut ahead in the afternoons. The horses have to feed on coarse swamp grass. Tracks of animals are scarce, and there are very few birds. One man is taken dangerously ill with a cold. One night the dogs run off and bark hard, and something moves in the brush. Later we believe we may have been in danger, but we did not see who, or what, had come near.</p>" +
      "</div>",
    next: { to: "high-ridge", label: "Saturday 22 May — the highest ground" }
  });

  page("high-ridge", {
    kicker: "Saturday 22 May 1813",
    title: "A wall of rock",
    html:
      "<div class='story'>" +
      "<p>We follow yesterday’s marks for a little more than three miles, and we reach the summit of the third and highest ridge south of Mount Banks. We reckon we are about eighteen miles, in a straight line, from the Nepean crossing. On top there are about two thousand acres clear of trees, covered with loose stones and short coarse grass, like some of the commons in England.</p>" +
      "<p>From the summit we have a fine view of the settlements to the east, and of a great extent of country to the west and south-west. But a great wall of rock stands in the way. It rises straight out of the mountain, and it looks hard to get down.</p>" +
      "<p>In the afternoon we leave three of the men with the little camp, and look over the edge — at streams of water, and at places where rocks have fallen. In some places the rock face cannot be less than four hundred feet high. The land below looks disappointing from here: sand and scrub, and broken rocky hills.</p>" +
      "<p>We could keep trying to find a way down this wall, or we could look for a way down farther along the mountain.</p>" +
      "</div>",
    choices: [
      { to: "fires", label: "Look for a way down farther along the mountain" },
      { to: "end-wall", label: "Keep trying to climb down the rock face here" }
    ]
  });

  page("end-wall", {
    ending: true,
    kicker: "An early end",
    title: "The wall will not let us down",
    html:
      "<div class='story'>" +
      "<p>We go back to the edge again and again. The precipice is too high, and there is no pass wide enough for the horses. One more try costs us time and strength, and we still cannot get down.</p>" +
      "<p>With the wall unpassed, and the provisions running on day by day, we have to give up and follow our marked track home. The way to the west, if there is one, is not here.</p>" +
      "</div>",
    retry: "high-ridge"
  });

  page("fires", {
    kicker: "23–27 May 1813",
    title: "Fires below the mountain",
    html:
      "<div class='story'>" +
      "<p>We go back to our old plan: mark and clear a track in the afternoon, then bring the horses along it the next day, even though it means walking the ground twice. The horses still get into trouble when we leave the open land.</p>" +
      "<p>On the 24th, as we are marking a road for the morrow, we hear a person chopping wood very near us, who flees at the approach of the dogs. On the 25th the underwood is prickly and full of small thorns, and we see the track of a wombat for the first time. On the 26th the brush is still thorny. This day we see the fires of some people below. We compute the number at about thirty — men, women and children. On the 27th we see more fires, about the same number, more in our direct course, and from the top of the rocks a large piece of land below, clear of trees but looking like a poor reedy swamp.</p>" +
      "<p>We record only what we saw and heard. We do not know what the people below decided to do, or what they thought of us.</p>" +
      "</div>",
    next: { to: "york", label: "28–29 May — a way down" }
  });

  page("york", {
    kicker: "28–29 May 1813",
    title: "The descent at Mount York",
    html:
      "<div class='story'>" +
      "<p>On the 28th we cannot find water, so we do not halt until five o’clock, on the edge of the precipice. Then, to our great satisfaction, we see that the land below is not the sand and scrub we feared. It is forest land, covered with good grass. In the evening we get the horses down a little way by cutting a small trench with a hoe, so they do not slip. They taste fresh grass for the first time since the forest on the other side of the mountain. They are in a miserable condition. Water is found about two miles below. The second camp of people we have been watching moves on about three miles ahead, as seen by their fires.</p>" +
      "<p>On the 29th we get the horses up, load them, and at seven o’clock we come to a pass in the rock, about thirty feet wide, which we found yesterday when we were hunting for water. This pass is in the mountain later called Mount York. Part of the descent looks very steep. We will have to decide how to take the horses down.</p>" +
      "</div>",
    choices: [
      { to: "end-steep", label: "Lead the horses down with their packs still on" },
      { to: "plains", label: "Carry the packs ourselves where the pass is steep" }
    ]
  });

  page("end-steep", {
    ending: true,
    kicker: "An early end",
    title: "The steep rock is too much for the loads",
    html:
      "<div class='story'>" +
      "<p>We try to take the horses down the steepest part still carrying their packs. The footing goes from under them. A load slips, and we spend the morning saving the animals and gathering what we can. Too many of the provisions are spoiled or lost.</p>" +
      "<p>Without enough food to go on, and with horses that cannot safely be worked, we have to climb back and turn for the marked track. We do not reach the grass land below.</p>" +
      "</div>",
    retry: "york"
  });

  page("plains", {
    kicker: "29–30 May 1813",
    title: "Grass, frost and a rest",
    html:
      "<div class='story'>" +
      "<p>We reach the foot at nine o’clock, and go about two miles north-north-west, mostly through open meadow, clear of trees, the grass two to three feet high. We camp on the bank of a fine stream. The dogs kill a kangaroo, which we are very glad of, because we have been living on salt meat. The people ahead, as observed by the smoke of their fires, move on as they did yesterday.</p>" +
      "<p>Sunday the 30th we rest. One of the party shoots a kangaroo with a rifle, at a great distance across a wide valley. The climate here is much colder than on the mountain, or in the settlements on the east side. During the night the ground is covered with a thick frost, and a leg of the kangaroo is quite frozen. The grass looks dead and brown, as if the weather has been severe for some time. We are all much surprised at this degree of cold. We notice the track of the emu near the camp.</p>" +
      "<p>In the morning we will go farther west, towards a high hill that looks like a sugar-loaf.</p>" +
      "</div>",
    next: { to: "hill", label: "Monday 31 May — the hill and the view" }
  });

  page("hill", {
    kicker: "Monday 31 May 1813",
    title: "The sugar-loaf hill",
    html:
      "<div class='story'>" +
      "<p>We go about six miles, south-west and west, through forest land that is remarkably well watered, and through several open meadows, clear of trees and covered with high good grass. We cross two fine streams. I go too far after a kangaroo, with one of the men, and we nearly lose the party.</p>" +
      "<p>Traces of the people who live on this side present themselves in the fires they left the day before, and in the flowers of the honeysuckle tree scattered around, which had supplied them with food. Those flowers, shaped like a bottle-brush, are very full of honey. From the shavings and pieces of sharp stones left behind, it is evident that they have been sharpening their spears. We do not see the people themselves, and we do not meet them.</p>" +
      "<p>We camp by a fine stream, near a high hill in the shape of a sugar-loaf — a hill later named Mount Blaxland. In the afternoon we climb to the top. All around we see forest or grass land, enough, in our opinion, to support the stock of the colony for the next thirty years. This is the extreme point of our journey. We reckon about fifty-eight miles from the start: fifty through the mountain, much of it walked three times, and eight miles through the forest land beyond it.</p>" +
      "<p>We have marked a road that others might follow. But our provisions are nearly gone, our clothes and shoes are in very bad condition, and the whole party is unwell. Do we turn back on the track we came, or push on into the west?</p>" +
      "</div>",
    choices: [
      { to: "homeward", label: "Turn back along the marked track, while we can still get home" },
      { to: "end-push-on", label: "Push on west, hoping the grass country will feed us" }
    ]
  });

  page("end-push-on", {
    ending: true,
    kicker: "An early end",
    title: "Too little food to go on",
    html:
      "<div class='story'>" +
      "<p>We leave the sugar-loaf hill behind us and walk farther into the west. In a short time the last of the provisions are gone, and the party is too unwell to keep going. We have no marked track ahead of us, only the hope of grass.</p>" +
      "<p>We never reach the place that will later be called Bathurst, and we are in no state to mark a clear road home.</p>" +
      "</div>",
    retry: "hill"
  });

  page("homeward", {
    kicker: "1–5 June 1813",
    title: "The way back",
    html:
      "<div class='story'>" +
      "<p>On Tuesday the 1st of June we arrive at the foot of the mountain we descended, and camp there. The next day we begin to climb at seven o’clock and reach the summit at ten. Again we have to carry the packages part of the way. We camp at one of our old stations. One of the men leaves his great coat on the top of the rock where we reload the horses. (The next party who crosses the mountain will find it.)</p>" +
      "<p>On the 3rd we reach another old station. In the night we hear a confused noise from the eastern settlements below. After the long stillness of the interior, it has a very striking effect. On the 4th we come to the end of our marked track, and camp in the forest land where we once cut grass for the horses. One of the horses falls with his load, quite exhausted, and is only got on with difficulty after we put his load on the others.</p>" +
      "<p>The 5th is the most unpleasant and fatiguing day we have had. The track is not marked here, and we have great difficulty finding our way back to the river. We do not reach it until four in the afternoon. We camp once more, to rest ourselves and the horses. We have no provisions left except a little flour, but we get some food from the settlement on the other side of the river.</p>" +
      "</div>",
    next: { to: "home", label: "Sunday 6 June — the last crossing" }
  });

  page("home", {
    kicker: "Sunday 6 June 1813",
    title: "Home again",
    html:
      "<div class='story'>" +
      "<p>On Sunday we cross the river after breakfast, and we reach our homes, all in good health. The winter has not set in on this side of the mountain, and there has been no frost here.</p>" +
      "<p>We have been out from the 11th of May to the 6th of June. We have not gone on to the site where the town of Bathurst will later stand. We have found, and marked, a road to the edge of the western grass country, and we have come back along it with the four men, the horses and the dogs.</p>" +
      "<p>That is where my journal of the tour ends. What happened after is another part of the same story.</p>" +
      "</div>" +
      "<p class='backlinks'>" +
      "<a class='next' href='https://robmac10.github.io/reopen-the-record/#p=70'>Go to the case file</a>" +
      "<a class='next' href='https://robmac10.github.io/the-story-contents/book-one/'>Book One timeline</a>" +
      "</p>",
    credit: "Picture: George William Evans, <i>A View near Grose Head, New South Wales</i>, 1809. State Library of New South Wales. Public domain.",
    next: { to: "cover", label: "Return to the beginning" }
  });

  var IMAGES = {
    evans: {
      src: "assets/images/evans-grose-head.jpg",
      alt: "A watercolour view of a rushing river under sandstone cliffs and forested slopes, near Grose Head, painted in 1809.",
      credit: "George William Evans, <i>A View near Grose Head, New South Wales</i>, 1809. State Library of New South Wales. Public domain."
    }
  };

  var main = document.getElementById("main");
  var lightbox = document.getElementById("lightbox");

  function showPage(id) {
    var p = PAGES[id];
    if (!p) {
      id = "cover";
      p = PAGES.cover;
    }
    var html = "";
    html += "<article class='page' data-id='" + p.id + "'>";
    if (p.kicker) html += "<p class='kicker'>" + p.kicker + "</p>";
    html += (p.id === "cover" ? "<h1>" : "<h2>") + p.title + (p.id === "cover" ? "</h1>" : "</h2>");
    if (p.subtitle) html += "<p class='subtitle'>" + p.subtitle + "</p>";
    if (p.notice) html += "<div class='banner' role='note'><p>" + p.notice + "</p></div>";
    if (p.image && IMAGES[p.image]) {
      var im = IMAGES[p.image];
      html += "<figure><button type='button' class='zoom' aria-label='Enlarge the image'><img src='" + im.src + "' alt=\"" + im.alt.replace(/"/g, "&quot;") + "\"></button>";
      html += "<figcaption class='credit-line'>" + im.credit + "</figcaption></figure>";
    }
    html += p.html || "";
    if (p.choices) {
      html += "<ul class='choices'>";
      p.choices.forEach(function (c) {
        html += "<li><a class='choice' href='#" + c.to + "'>" + c.label + "</a></li>";
      });
      html += "</ul>";
    }
    if (p.next) {
      html += "<p><a class='next' href='#" + p.next.to + "'>" + p.next.label + "</a></p>";
    }
    if (p.retry) {
      html += "<p><a class='tryagain' href='#" + p.retry + "'>Try again</a></p>";
    }
    if (p.credit) html += "<p class='credit-line'>" + p.credit + "</p>";
    html += "</article>";
    main.innerHTML = html;
    main.focus({ preventScroll: true });
    window.scrollTo(0, 0);
    setupZoom(main);
  }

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
  });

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

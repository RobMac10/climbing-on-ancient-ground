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
    html:
      "<div class='prose'>" +
      "<p>In May 1813, Gregory Blaxland, William Lawson and William Charles Wentworth left a farm at South Creek, west of Sydney. Four men went with them, and they took four horses and five dogs. They were looking for a way across the Blue Mountains, and for new grass for the colony’s stock.</p>" +
      "</div>",
    next: { to: "start", label: "Begin the story" }
  });

  page("start", {
    kicker: "Before the start",
    title: "Looking for grass",
    html:
      "<div class='story'>" +
      "<p>Gregory Blaxland farmed at South Creek, near the river lands west of Sydney. Lieutenant Lawson was going with him, and so was young Mr Wentworth. Four men would walk with them. They would take four horses, loaded with provisions, and five dogs.</p>" +
      "<p>They were not looking for gold, or for a river that ran to another sea. They were looking for grass. The pastures around the settled country had been used hard. Grants of land near the coast only went so far, and the dry seasons in 1812 and 1813 had made good feed harder to find. If they could find a way over the mountains, there might be more grass beyond them.</p>" +
      "<p>From the farms, those mountains looked like a blue wall. Other parties had already tried to find a way, and had come home. The next day they would leave the farm.</p>" +
      "</div>",
    next: { to: "depart", label: "Tuesday 11 May 1813" }
  });

  page("depart", {
    kicker: "Tuesday 11 May 1813",
    title: "Leaving South Creek",
    html:
      "<div class='story'>" +
      "<p>They left Blaxland’s farm at South Creek in the morning, the horses loaded, the dogs running beside them. Two other gentlemen came this far, then turned back. The four men stayed with Lawson, Wentworth and Blaxland.</p>" +
      "<p>Late in the day they reached the Nepean River. They did not look for a boat. They crossed at the ford onto Emu Island, at four o’clock, and walked on through forest and good pasture. At five they camped at the foot of the first rise.</p>" +
      "<p>Ahead, the ground rose. Deep valleys cut into the mountains, and high ground ran between them. In the morning they would have to choose which way to go.</p>" +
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
    image: "terry",
    html:
      "<div class='story'>" +
      "<p>They took the horses down into a deep gully. The rock walls rose around them. There was no safe way up the other side with the loads, and they could not find a path through.</p>" +
      "<p>They turned the horses around and made their way back towards the Nepean, and then to South Creek.</p>" +
      "</div>",
    retry: "depart"
  });

  page("ridge-days", {
    kicker: "12–13 May 1813",
    title: "Thick brush on the high ground",
    image: "evans",
    html:
      "<div class='story'>" +
      "<p>On Wednesday they waited until the heavy dew was off, about nine o’clock, and then they climbed the high ground they had camped under. There was a large lagoon of good water, full of rushes. Grose Head stood away to the north by east.</p>" +
      "<p>The brush was thick. Trees got in the horses’ way. Most of the way, deep rocky gullies dropped on each side, and the ground itself was crooked. That night they had just enough water in a hole in the rock. They found a kangaroo that had been killed by an eagle, and only a small patch of grass for the horses.</p>" +
      "<p>On the third day they came into more open forest — they thought perhaps two thousand acres — and they saw a European track cut in the bark of trees. They saw several native huts at different places. Then the brush got thicker than any they had met. Other high ground ran off to the sides. The next day they would have to decide whether to try those ways, or to cut a path through the thick brush they were in.</p>" +
      "<p>Some of the horses, while standing, fell under their loads. The dogs killed a large kangaroo. That night they camped in the forest, with grass and water enough.</p>" +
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
    image: "guerard",
    html:
      "<div class='story'>" +
      "<p>They tried one side way after another. Each one looked as if it might go through, then dropped away into a rocky precipice. The horses could not go down, and they would not leave them. They could not find a way west that the loads could follow.</p>" +
      "<p>They turned back towards the river while the provisions still lasted, and the marked trees behind them led them home.</p>" +
      "</div>",
    retry: "ridge-days"
  });

  page("cutting", {
    kicker: "14–16 May 1813",
    title: "Cutting a path, and a Sunday rest",
    html:
      "<div class='story'>" +
      "<p>On Friday they left two men with the horses and the provisions. The rest of them cut a path through the thick brush, keeping to what they thought was the main ridge between the Western River and the River Grose. They began to make a marked track by cutting the bark of the trees on two sides. They cut about five miles, then walked back to the same camp.</p>" +
      "<p>Saturday was the same slow work. Because they had to walk twice over yesterday’s path, they cut only about two miles more. They found no food for the horses the whole way. In the night an emu called from the other side of the gully.</p>" +
      "<p>On Sunday they rested, and they talked about the days ahead. Blaxland soon wished they had not stopped. The men had time to think about the danger, and for a while it was doubtful whether, in the morning, they could be persuaded to go farther. The dogs killed two small kangaroos. They barked in the night, and at daylight the party heard a tremendous howling of native dogs, as if they had been watching them.</p>" +
      "<p>If the men would not go on, the journey would end here, only a little way into the mountains.</p>" +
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
    image: "martens",
    html:
      "<div class='story'>" +
      "<p>They did not press the men to go on. In the morning they took the marked track back towards the forest land and the river. The horses still had loads, and they still had provisions, but they had not found a way across.</p>" +
      "</div>",
    retry: "cutting"
  });

  page("along-ridge", {
    kicker: "17–21 May 1813",
    title: "A narrow path and scarce feed",
    html:
      "<div class='story'>" +
      "<p>On Monday the 17th they loaded the horses with as much grass as they could carry, on top of everything else, and they moved forward along the path they had cleared — about six and a half miles. The ground twisted: sometimes north-west, sometimes even south-east, but generally south-west. They camped between two very deep gullies. Water had to be fetched up a precipice perhaps six hundred feet high. There was scarcely enough for the men. The horses had none this night, but they travelled well, because they did not have to stand under their loads all day.</p>" +
      "<p>The next day they cut only a mile and a half more, and came back to camp tired and low in spirits. The path was not more than fifteen or twenty yards across, with deep precipices on each side, and a mass of rock nearly thirty feet high almost blocked it. They moved a few large stones and squeezed through.</p>" +
      "<p>On the 19th they began to climb a second rise, and for the first time they looked back on the settlements below — Prospect Hill, the Seven Hills, Windsor. They came upon a pyramid of stones, the work of some European. One side had been opened. They took it to be the end of Mr Bass’s journey, and they were glad to think they had come as far as any European before them.</p>" +
      "<p>For the next two days they still cut ahead in the afternoons. The horses had to feed on coarse swamp grass. Tracks of animals were scarce, and there were very few birds. One man was taken dangerously ill with a cold. One night the dogs ran off and barked hard, and something moved in the brush. Later they believed they may have been in danger, but they did not see who, or what, had come near.</p>" +
      "</div>",
    next: { to: "high-ridge", label: "Saturday 22 May — the highest ground" }
  });

  page("high-ridge", {
    kicker: "Saturday 22 May 1813",
    title: "A wall of rock",
    html:
      "<div class='story'>" +
      "<p>They followed yesterday’s marks for a little more than three miles, and they reached the summit of the third and highest ridge south of Mount Banks. They reckoned they were about eighteen miles, in a straight line, from the Nepean crossing. On top there were about two thousand acres clear of trees, covered with loose stones and short coarse grass, like some of the commons in England.</p>" +
      "<p>From the summit they had a fine view of the settlements to the east, and of a great extent of country to the west and south-west. But a great wall of rock stood in the way. It rose straight out of the mountain, and it looked hard to get down.</p>" +
      "<p>In the afternoon they left three of the men with the little camp, and looked over the edge — at streams of water, and at places where rocks had fallen. In some places the rock face could not be less than four hundred feet high. The land below looked disappointing from here: sand and scrub, and broken rocky hills.</p>" +
      "<p>They could keep trying to find a way down this wall, or they could look for a way down farther along the mountain.</p>" +
      "</div>",
    choices: [
      { to: "fires", label: "Look for a way down farther along the mountain" },
      { to: "end-wall", label: "Keep trying to climb down the rock face here" }
    ]
  });

  page("end-wall", {
    ending: true,
    kicker: "An early end",
    title: "No way down the rock",
    image: "mitchell",
    html:
      "<div class='story'>" +
      "<p>They went back to the edge again and again. The precipice was too high, and there was no pass wide enough for the horses. One more try cost them time and strength, and they still could not get down.</p>" +
      "<p>With no way down, and the provisions getting lower each day, they had to give up and follow their marked track home. The way to the west, if there was one, was not here.</p>" +
      "</div>",
    retry: "high-ridge"
  });

  page("fires", {
    kicker: "23–27 May 1813",
    title: "Fires below the mountain",
    html:
      "<div class='story'>" +
      "<p>They went back to their old plan: mark and clear a track in the afternoon, then bring the horses along it the next day, even though it meant walking the ground twice. The horses still got into trouble when they left the open land.</p>" +
      "<p>On the 24th, as they were marking a road for the next day, they heard a person chopping wood very near them, who fled at the approach of the dogs. On the 25th the underwood was prickly and full of small thorns, and they saw the track of a wombat for the first time. On the 26th the brush was still thorny. This day they saw the fires of some people below. They worked out the number at about thirty — men, women and children. On the 27th they saw more fires, about the same number, more in their direct course, and from the top of the rocks a large piece of land below, clear of trees but looking like a poor reedy swamp.</p>" +
      "</div>",
    next: { to: "york", label: "28–29 May — a way down" }
  });

  page("york", {
    kicker: "28–29 May 1813",
    title: "The descent at Mount York",
    html:
      "<div class='story'>" +
      "<p>On the 28th they could not find water, so they did not stop until five o’clock, on the edge of the precipice. Then, to their great satisfaction, they saw that the land below was not the sand and scrub they had feared. It was forest land, covered with good grass. In the evening they got the horses down a little way by cutting a small trench with a hoe, so they would not slip. The horses tasted fresh grass for the first time since the forest on the other side of the mountain. They were in a miserable condition. Water was found about two miles below. The second camp of people they had been watching moved on about three miles ahead, as seen by their fires.</p>" +
      "<p>On the 29th they got the horses up, loaded them, and at seven o’clock they came to a pass in the rock, about thirty feet wide, which they had found yesterday when they were hunting for water. This pass is in the mountain later called Mount York. Part of the descent looked very steep. They would have to decide how to take the horses down.</p>" +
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
    image: "purcell",
    html:
      "<div class='story'>" +
      "<p>They tried to take the horses down the steepest part still carrying their packs. The footing went from under them. A load slipped, and they spent the morning saving the animals and gathering what they could. Too many of the provisions were spoiled or lost.</p>" +
      "<p>Without enough food to go on, and with horses that could not safely be worked, they had to climb back and turn for the marked track. They did not reach the grass land below.</p>" +
      "</div>",
    retry: "york"
  });

  page("plains", {
    kicker: "29–30 May 1813",
    title: "Grass, frost and a rest",
    html:
      "<div class='story'>" +
      "<p>They reached the foot at nine o’clock, and went about two miles north-north-west, mostly through open meadow, clear of trees, the grass two to three feet high. They camped on the bank of a fine stream. The dogs killed a kangaroo, which they were very glad of, because they had been living on salt meat. The people ahead, as observed by the smoke of their fires, moved on as they had done yesterday.</p>" +
      "<p>Sunday the 30th they rested. One of the party shot a kangaroo with a rifle, at a great distance across a wide valley. The climate here was much colder than on the mountain, or in the settlements on the east side. During the night the ground was covered with a thick frost, and a leg of the kangaroo was quite frozen. The grass looked dead and brown, as if the weather had been severe for some time. They were all much surprised at this degree of cold. They noticed the track of the emu near the camp.</p>" +
      "<p>In the morning they would go farther west, towards a high hill that looked like a sugar-loaf.</p>" +
      "</div>",
    next: { to: "hill", label: "Monday 31 May — the hill and the view" }
  });

  page("hill", {
    kicker: "Monday 31 May 1813",
    title: "The sugar-loaf hill",
    html:
      "<div class='story'>" +
      "<p>They went about six miles, south-west and west, through forest land that was remarkably well watered, and through several open meadows, clear of trees and covered with high good grass. They crossed two fine streams. Blaxland went too far after a kangaroo, with one of the men, and they nearly lost the party.</p>" +
      "<p>Traces of the people who lived on this side were there in the fires they had left the day before, and in the flowers of the honeysuckle tree scattered around, which had supplied them with food. Those flowers, shaped like a bottle-brush, are very full of honey. From the shavings and pieces of sharp stones left behind, it was clear that they had been sharpening their spears. The party did not see the people themselves, and they did not meet them.</p>" +
      "<p>They camped by a fine stream, near a high hill in the shape of a sugar-loaf — a hill later named Mount Blaxland. In the afternoon they climbed to the top. All around they saw forest or grass land, enough, in their opinion, to support the stock of the colony for the next thirty years. This was the extreme point of their journey. They reckoned about fifty-eight miles from the start: fifty through the mountain, much of it walked three times, and eight miles through the forest land beyond it.</p>" +
      "<p>They had marked a road that others might follow. But their provisions were nearly gone, their clothes and shoes were in very bad condition, and the whole party was unwell. Did they turn back on the track they came, or push on into the west?</p>" +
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
    image: "lycett",
    html:
      "<div class='story'>" +
      "<p>They left the sugar-loaf hill behind them and walked farther into the west. In a short time the last of the provisions were gone, and the party was too unwell to keep going. They had no marked track ahead of them, and they were hoping the grass country would feed them.</p>" +
      "</div>",
    retry: "hill"
  });

  page("homeward", {
    kicker: "1–5 June 1813",
    title: "The way back",
    html:
      "<div class='story'>" +
      "<p>On Tuesday the 1st of June they arrived at the foot of the mountain they had come down, and camped there. The next day they began to climb at seven o’clock and reached the summit at ten. Again they had to carry the packages part of the way. They camped at one of their old stations. One of the men left his great coat on the top of the rock where they reloaded the horses.</p>" +
      "<p>On the 3rd they reached another old station. In the night they heard a confused noise from the eastern settlements below. The land behind them had been very quiet, so the noise stood out. On the 4th they came to the end of their marked track, and camped in the forest land where they had once cut grass for the horses. One of the horses fell with his load, quite exhausted, and was only got on with difficulty after they put his load on the others.</p>" +
      "<p>The 5th was the most unpleasant and tiring day they had had. The track was not marked here, and they had great difficulty finding their way back to the river. They did not reach it until four in the afternoon. They camped once more, to rest themselves and the horses. They had no provisions left except a little flour, but they got some food from the settlement on the other side of the river.</p>" +
      "</div>",
    next: { to: "home", label: "Sunday 6 June — the last crossing" }
  });

  page("home", {
    kicker: "Sunday 6 June 1813",
    title: "Home again",
    html:
      "<div class='story'>" +
      "<p>On Sunday they crossed the river after breakfast, and they reached their homes, all in good health. The winter had not set in on this side of the mountain, and there had been no frost here.</p>" +
      "<p>They had been out from the 11th of May to the 6th of June. They had not gone on to the site where the town of Bathurst would later stand. They had found, and marked, a road to the edge of the western grass country, and they had come back along it with the four men, the horses and the dogs.</p>" +
      "</div>" +
      "<p class='backlinks'>" +
      "<a class='next' href='https://robmac10.github.io/reopen-the-record/#p=70'>Go to the case file</a>" +
      "<a class='next' href='https://robmac10.github.io/the-story-contents/book-one/'>Book One timeline</a>" +
      "</p>",
    safety: "This story is set on Dharug, Gundungurra and Wiradjuri Country. It names people who have died, and it talks about a journey that later opened the way for settlers to move west. Aboriginal and Torres Strait Islander readers may wish to take care. No photographs of deceased Aboriginal or Torres Strait Islander people are used, and no rock art is shown.",
    credit: "Pictures: George William Evans, <i>A View near Grose Head, New South Wales</i>, 1809, State Library of New South Wales; Frederick Charles Terry, <i>Waterfall on the road to Bathurst</i>, 20 October 1851, State Library of New South Wales; Eugene von Guérard, <i>Govett’s Leap and Grose River Valley, Blue Mountains, New South Wales</i>, 1873, National Gallery of Australia; Conrad Martens, <i>Mount King George from the Bathurst Road</i>, 1848, State Library of New South Wales; Sir Thomas Mitchell, Mitchell’s Causeway at Victoria Pass, c. 1832–1855, State Library of New South Wales; Edward Purcell after John William Lewin, <i>Part of Cox’s Pass, New South Wales</i>, 1821, State Library of New South Wales; Joseph Lycett, <i>View upon the Nepean River, at the Cow Pastures, New South Wales</i>, 1825, State Library of Victoria. All public domain.",
    next: { to: "cover", label: "Return to the beginning" }
  });

  var IMAGES = {
    evans: {
      src: "assets/images/evans-grose-head.jpg",
      alt: "A watercolour view of a rushing river under sandstone cliffs and forested slopes, near Grose Head, painted in 1809.",
      credit: "George William Evans, <i>A View near Grose Head, New South Wales</i>, 1809. State Library of New South Wales. Public domain."
    },
    terry: {
      src: "assets/images/terry-waterfall-bathurst-road.jpg",
      alt: "A watercolour of a deep, forested valley between sandstone cliffs, with two men moving a rock at the edge.",
      credit: "Frederick Charles Terry, <i>Waterfall on the road to Bathurst</i>, 20 October 1851. State Library of New South Wales. Public domain."
    },
    guerard: {
      src: "assets/images/guerard-govetts-leap.jpg",
      alt: "An oil painting of a wide river valley between high sandstone cliffs, with a waterfall falling from the right-hand cliff.",
      credit: "Eugene von Guérard, <i>Govett’s Leap and Grose River Valley, Blue Mountains, New South Wales</i>, 1873. National Gallery of Australia. Public domain."
    },
    martens: {
      src: "assets/images/martens-mount-king-george.jpg",
      alt: "An oil painting of horsemen on a forest track, with a distant mountain seen through the trees.",
      credit: "Conrad Martens, <i>Mount King George from the Bathurst Road</i>, 1848. State Library of New South Wales. Public domain."
    },
    mitchell: {
      src: "assets/images/mitchell-victoria-pass.jpg",
      alt: "A watercolour of a road running beside a high pale cliff, with a drop to a valley on the other side.",
      credit: "Sir Thomas Mitchell, Mitchell’s Causeway at Victoria Pass, c. 1832–1855. State Library of New South Wales. Public domain."
    },
    purcell: {
      src: "assets/images/purcell-coxs-pass.jpg",
      alt: "A lithograph of a narrow, steep pass between high rock walls, with a loaded cart coming through.",
      credit: "Edward Purcell after John William Lewin, <i>Part of Cox’s Pass, New South Wales</i>, 1821. State Library of New South Wales. Public domain."
    },
    lycett: {
      src: "assets/images/lycett-nepean.jpg",
      alt: "A hand-coloured view of a river winding through forest, with men resting by a campfire in the foreground.",
      credit: "Joseph Lycett, <i>View upon the Nepean River, at the Cow Pastures, New South Wales</i>, 1825. State Library of Victoria. Public domain."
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
    if (p.image && IMAGES[p.image]) {
      var im = IMAGES[p.image];
      html += "<figure><button type='button' class='zoom' aria-label='Enlarge the image'><img src='" + im.src + "' alt=\"" + im.alt.replace(/"/g, "&quot;") + "\"></button></figure>";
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
    if (p.safety) html += "<p class='credit-line'>" + p.safety + "</p>";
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

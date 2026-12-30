/* Crusade Britain: CB Icons v1 proposal module (CB Graphics Icons, 30 Dec 2026)
   PROPOSAL ONLY. Not grafted into any build. Base reviewed: v67 HUDTidy (read-only).
   All icons below are self-authored SVG for this project (treated as CC0 by us). No external paths.
   Style (STYLE_DIRECTION.md): muted ink line icons, slate/paper strokes, amber highlight only for
   Beacon / quest / liberation. 24x24 grid, stroke 1.75, round caps. currentColor = ink/paper line.
   Emoji policy: only U+1F507 (muted speaker) and U+1F514 (bell) may stay as emoji.
   API: CBIcons.svg(name, opts) -> SVG string; CBIcons.marker(kind) -> minimap marker SVG;
        CBIcons.paintMinimap(ctx, markers, project) -> draws shape-coded markers on #map22. */
(function (root) {
  "use strict";
  if (root.CBIcons) return;

  var INK = {
    paper: "#d8d0bc",   /* muted paper line */
    slate: "#8f9aa3",   /* muted industrial slate */
    amber: "#e0a040",   /* warm amber highlight, sacred: quest / beacon / liberation */
    red:   "#b5483a",   /* danger / Mandate stamp only */
    green: "#7f9f6a"    /* freed / heal */
  };

  /* Each icon: array of [tag, attrs]. "a" marks the amber highlight stroke/fill. */
  var ICONS = {
    /* --- shop / items --- */
    potion: [["path", { d: "M9 3h6M10 3v5l-4 7a4 4 0 0 0 3.5 6h5a4 4 0 0 0 3.5-6l-4-7V3" }],
             ["path", { d: "M7.5 15h9", a: 1 }]],
    tea:    [["path", { d: "M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" }],
             ["path", { d: "M17 10h1.5a2.5 2.5 0 0 1 0 5H17" }],
             ["path", { d: "M3 21h16" }],
             ["path", { d: "M9 6c0-1 1-1.5 1-3M13 6c0-1 1-1.5 1-3", a: 1 }]],
    bandage:[["rect", { x: 3, y: 8, width: 18, height: 8, rx: 3 }],
             ["path", { d: "M9 8v8M15 8v8" }],
             ["path", { d: "M10.5 10.5v3M13.5 10.5v3", a: 1 }]],   /* tape weave, no cross */
    coin:   [["circle", { cx: 12, cy: 12, r: 8 }],
             ["circle", { cx: 12, cy: 12, r: 5.5, a: 1 }]],
    scrap:  [["circle", { cx: 12, cy: 12, r: 3 }],
             ["path", { d: "M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" }]],
    barricade:[["path", { d: "M4 20V9M20 20V9" }],
             ["path", { d: "M2 10h20v3H2zM2 15h20v3H2z" }],
             ["path", { d: "M6 10l3 3M12 10l3 3M18 10l3 3", a: 1 }]],
    house:  [["path", { d: "M3 11l9-7 9 7" }],
             ["path", { d: "M5.5 9.5V20h13V9.5" }],
             ["rect", { x: 10, y: 13, width: 4, height: 7, a: 1 }]],
    /* --- artefacts --- */
    form_stamped:[["path", { d: "M6 3h9l3 3v15H6z" }],
             ["path", { d: "M9 8h6M9 11h6M9 14h3" }],
             ["rect", { x: 11, y: 14.5, width: 6, height: 4, rx: .5, a: 1, transform: "rotate(-8 14 16.5)" }]],
    lantern:[["path", { d: "M9 3h6M12 3v2" }],
             ["path", { d: "M8 5h8l1 3v9l-1 3H8l-1-3V8z" }],
             ["path", { d: "M12 9c1.5 1.5 2 2.5 2 3.8a2 2 0 0 1-4 0c0-1.3.5-2.3 2-3.8z", a: 1 }]],
    boat_bell:[["path", { d: "M12 3v1.5" }],
             ["path", { d: "M6 16c0-6 1.5-10.5 6-10.5S18 10 18 16" }],
             ["path", { d: "M4 16h16v1.5H4z" }],
             ["path", { d: "M10 19a2 2 0 0 0 4 0", a: 1 }]],
    /* --- classes --- */
    /* class icons = modern job kit (Neil 15:27). No crosses, NHS/SIA/police or brand marks. */
    cls_breakwater:[["path", { d: "M5 7c.5-2.5 3.5-4 7-4s5.5 1.2 6 3l3 1H5z" }],          /* flat cap */
             ["path", { d: "M12 9.5l6 2v3.5c0 3.5-2.5 6-6 7.5-3.5-1.5-6-4-6-7.5v-3.5z" }],  /* shield */
             ["path", { d: "M15 7h6", a: 1 }]],
    cls_boffin:[["circle", { cx: 8, cy: 14, r: 3.5 }],                                    /* goggles */
             ["circle", { cx: 16, cy: 14, r: 3.5 }],
             ["path", { d: "M11.5 13h1M4.5 12L3 10.5M19.5 12L21 10.5" }],
             ["path", { d: "M8 6.5c.8-1.6 1.7-1.6 2 0s1.2 1.6 2 0 1.2-1.6 2 0 1.2 1.6 2 0", a: 1 }]], /* coil */
    cls_scrapper:[ /* candidate A: bat + taped fist */
             ["path", { d: "M20.8 2.6l-1.2 5.4-3.4 3.4-2.9-2.9 3.4-3.4z" }],
             ["path", { d: "M13.3 8.5L7.6 14.2" }],
             ["path", { d: "M3 15.5c0-1.4 1-2.3 2.3-2.3h3.4c1.4 0 2.3 1 2.3 2.4v3.2c0 1.6-1.2 2.7-2.8 2.7H5.6c-1.5 0-2.6-1.1-2.6-2.6z" }],
             ["path", { d: "M3.2 17.2h7.6M3.2 19.2h7.4", a: 1 }]],
    cls_medic:[["rect", { x: 3, y: 9, width: 7, height: 5, rx: 1.5 }],                    /* paddles */
             ["rect", { x: 14, y: 9, width: 7, height: 5, rx: 1.5 }],
             ["path", { d: "M6.5 9V6.5M17.5 9V6.5M6.5 14c0 5.5 11 5.5 11 0" }],              /* handles + lead */
             ["path", { d: "M4.5 11.5h4M15.5 11.5h4", a: 1 }]],                           /* hi-vis stripe */
    /* --- combat icons (self-authored replacements) --- */
    rivet_gun:[["path", { d: "M3 8h11l2 2v3h-4l-1 2H8l1-2H3z" }],                               /* chunky receiver + muzzle */
             ["circle", { cx: 9, cy: 10.5, r: 2.2 }],                                           /* rivet drum */
             ["path", { d: "M16 11.5h3.5M14 15c0 3 1 4.5 3 5.5", a: 1 }]],                     /* rivet + coil cable */
    medic_overcharge:[["rect", { x: 2.5, y: 11, width: 6.5, height: 4.5, rx: 1.3 }],            /* paddles */
             ["rect", { x: 15, y: 11, width: 6.5, height: 4.5, rx: 1.3 }],
             ["path", { d: "M5.75 11V8.5M18.25 11V8.5M5.75 15.5c0 4.5 12.5 4.5 12.5 0" }],
             ["path", { d: "M13 2.5l-3 5h3.5l-2.5 4.5", a: 1 }]],                              /* amber charge bolt */
    /* --- prompts (bell stays emoji by policy; this is an optional drawn twin) --- */
    talk:   [["path", { d: "M4 5h16v10H9l-5 4z" }],
             ["path", { d: "M8 10h8", a: 1 }]],
    brazier:[["path", { d: "M5 13h14l-2 4H7z" }],
             ["path", { d: "M8 17l-1 4M16 17l1 4" }],
             ["path", { d: "M12 4c2 2.5 3 4 3 6a3 3 0 0 1-6 0c0-2 1-3.5 3-6z", a: 1 }]],
    lock:   [["rect", { x: 5, y: 11, width: 14, height: 9, rx: 1.5 }],
             ["path", { d: "M8 11V8a4 4 0 0 1 8 0v3" }]]
  };

  /* Minimap markers: shape carries meaning, colour is secondary (colour-blind safe). */
  var MARKERS = {
    player:     [["path", { d: "M12 3l6 16-6-4-6 4z", fill: "paper" }]],                 /* chevron, rotate to heading */
    quest:      [["path", { d: "M12 2l8 10-8 10-8-10z", fill: "amber" }]],                /* amber diamond */
    helper:     [["circle", { cx: 12, cy: 12, r: 7, stroke: "paper", sw: 2.5 }],
                 ["circle", { cx: 12, cy: 12, r: 2.5, fill: "paper" }]],                 /* ring */
    enemy:      [["path", { d: "M12 3l9 17H3z", fill: "red" }]],                          /* triangle */
    beacon:     [["path", { d: "M12 3c3 4 5 6 5 9.5a5 5 0 0 1-10 0C7 9 9 7 12 3z", fill: "amber" }],
                 ["path", { d: "M8 21h8", stroke: "paper", sw: 2 }]],                    /* flame on base */
    stronghold: [["rect", { x: 4, y: 4, width: 16, height: 16, stroke: "slate", sw: 2.5 }],
                 ["path", { d: "M8 12h8", stroke: "red", sw: 2.5 }]],                    /* ink square + stamp bar */
    shop:       [["path", { d: "M4 9l2-5h12l2 5z", stroke: "paper", sw: 2 }],
                 ["path", { d: "M6 9v11h12V9", stroke: "paper", sw: 2 }]],
    chalk:      [["path", { d: "M5 19L19 5", stroke: "paper", sw: 2, dash: "3 2" }]]
  };

  function esc(v) { return String(v).replace(/"/g, "&quot;"); }
  function attrs(o, skip) {
    var s = "";
    for (var k in o) if (!skip || skip.indexOf(k) < 0) s += " " + k + "=\"" + esc(o[k]) + "\"";
    return s;
  }
  function svg(name, opts) {
    opts = opts || {};
    var parts = ICONS[name];
    if (!parts) return "";
    var size = opts.size || 24;
    var body = parts.map(function (p) {
      var a = p[1], col = a.a ? (opts.amber || INK.amber) : "currentColor";
      return "<" + p[0] + attrs(a, ["a"]) + " fill=\"none\" stroke=\"" + col + "\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>";
    }).join("");
    return "<svg class=\"cbi cbi-" + name + (opts.cls ? " " + opts.cls : "") + "\" viewBox=\"0 0 24 24\" width=\"" + size +
      "\" height=\"" + size + "\" aria-hidden=\"true\" focusable=\"false\" style=\"display:inline-block;vertical-align:-0.2em\">" + body + "</svg>";
  }
  function col(c) { return INK[c] || c || "none"; }
  function marker(kind) {
    var parts = MARKERS[kind];
    if (!parts) return "";
    var body = parts.map(function (p) {
      var a = p[1];
      return "<" + p[0] + attrs(a, ["fill", "stroke", "sw", "dash"]) +
        " fill=\"" + (a.fill ? col(a.fill) : "none") + "\" stroke=\"" + (a.stroke ? col(a.stroke) : "none") +
        "\" stroke-width=\"" + (a.sw || 1.5) + "\"" + (a.dash ? " stroke-dasharray=\"" + a.dash + "\"" : "") + " stroke-linejoin=\"round\"/>";
    }).join("");
    return "<svg class=\"cbi-marker cbi-m-" + kind + "\" viewBox=\"0 0 24 24\" aria-hidden=\"true\">" + body + "</svg>";
  }

  /* Canvas versions for the #map22 minimap (canvas cannot use currentColor cheaply).
     markers: [{kind, x, z, heading}] in world coords; project: function(x,z) -> [px,py].
     Draw order puts the quest diamond last so it is never hidden under a helper. */
  var ORDER = ["stronghold", "shop", "chalk", "beacon", "enemy", "helper", "player", "quest"];
  function drawMarker(c, kind, x, y, s, heading) {
    c.save(); c.translate(x, y); c.lineJoin = "round";
    if (kind === "player") {
      c.rotate(heading || 0);
      c.fillStyle = "#f4efe2"; c.strokeStyle = "#0d1216"; c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(0, -s); c.lineTo(s * .75, s * .8); c.lineTo(0, s * .35); c.lineTo(-s * .75, s * .8); c.closePath(); c.fill(); c.stroke();
    } else if (kind === "quest") {
      c.fillStyle = INK.amber; c.strokeStyle = "#0d1216"; c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(0, -s * 1.2); c.lineTo(s * .9, 0); c.lineTo(0, s * 1.2); c.lineTo(-s * .9, 0); c.closePath(); c.fill(); c.stroke();
    } else if (kind === "helper") {
      c.strokeStyle = INK.paper; c.lineWidth = 2.5;
      c.beginPath(); c.arc(0, 0, s * .8, 0, Math.PI * 2); c.stroke();
      c.fillStyle = INK.paper; c.beginPath(); c.arc(0, 0, s * .28, 0, Math.PI * 2); c.fill();
    } else if (kind === "enemy") {
      c.fillStyle = INK.red; c.strokeStyle = "#0d1216"; c.lineWidth = 1.2;
      c.beginPath(); c.moveTo(0, -s); c.lineTo(s * .9, s * .7); c.lineTo(-s * .9, s * .7); c.closePath(); c.fill(); c.stroke();
    } else if (kind === "beacon") {
      c.fillStyle = INK.amber;
      c.beginPath(); c.moveTo(0, -s * 1.1); c.quadraticCurveTo(s * .8, 0, s * .55, s * .5); c.quadraticCurveTo(0, s * 1.1, -s * .55, s * .5); c.quadraticCurveTo(-s * .8, 0, 0, -s * 1.1); c.fill();
    } else if (kind === "stronghold") {
      c.strokeStyle = INK.slate; c.lineWidth = 2.5; c.strokeRect(-s * .8, -s * .8, s * 1.6, s * 1.6);
      c.strokeStyle = INK.red; c.beginPath(); c.moveTo(-s * .45, 0); c.lineTo(s * .45, 0); c.stroke();
    } else if (kind === "shop") {
      c.strokeStyle = INK.paper; c.lineWidth = 2;
      c.strokeRect(-s * .7, -s * .2, s * 1.4, s * 1.0);
      c.beginPath(); c.moveTo(-s * .9, -s * .2); c.lineTo(-s * .6, -s * .8); c.lineTo(s * .6, -s * .8); c.lineTo(s * .9, -s * .2); c.closePath(); c.stroke();
    } else if (kind === "chalk") {
      c.strokeStyle = INK.paper; c.lineWidth = 2; c.setLineDash([3, 2]);
      c.beginPath(); c.moveTo(-s * .7, s * .7); c.lineTo(s * .7, -s * .7); c.stroke();
    }
    c.restore();
  }
  function paintMinimap(c, markers, project, size) {
    var s = size || 7;
    ORDER.forEach(function (k) {
      (markers || []).forEach(function (m) {
        if (m.kind !== k) return;
        var p = project(m.x, m.z);
        drawMarker(c, k, p[0], p[1], s, m.heading);
      });
    });
  }

  root.CBIcons = {
    version: "cb-icons-v1-proposal",
    licence: "Self-authored SVG, Crusade Britain project (CC0 by us). No third-party paths.",
    palette: INK,
    names: function () { return Object.keys(ICONS); },
    markerKinds: function () { return Object.keys(MARKERS); },
    svg: svg,
    marker: marker,
    paintMinimap: paintMinimap
  };
})(typeof window !== "undefined" ? window : globalThis);

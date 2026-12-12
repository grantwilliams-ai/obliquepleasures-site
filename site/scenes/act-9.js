(() => {
  "use strict";
  const clamp = value => Math.max(0, Math.min(1, value));
  const smooth = value => {
    const x = clamp(value);
    return x * x * (3 - 2 * x);
  };
  let cleanUp = () => {};
  registerScene({
    act: 9,
    title: "A Lemon In The Limelight",
    length: "4:47",
    initialLightPosition: .5,
    initialFigurePosition: 0,
    description: "On a black night stage, a whole upright painted lemon with leaves stands on a low plinth. It is a black silhouette in the dark and becomes full colour at the edge of the follow-spot; the full beam opens it into the painted lemon slice. Broad yellow and cream chevrons appear on the back wall only inside the beam. A fan woman, a parasol woman, and a horse and rider wait as small white silhouettes in the wings. The second control makes the slice bow; at the deepest bow the company emerges into photographs for the curtain call. On narrow stages the parasol woman is omitted to keep both lemons legible.",
    link: { text: "Buy the album on Bandcamp", href: "https://op-art.bandcamp.com/album/the-final-act" },
    credits: [
      "Painting: French 19th Century, Melon and Lemon, c. 1900, National Gallery of Art, Washington, public domain.",
      "Painting detail: Jan Davidsz de Heem, Still Life with a Glass and Oysters, ca. 1640, oil on wood, The Metropolitan Museum of Art, 71.78, public domain.",
      "Photograph: Eadweard Muybridge, [Woman with a Fan], 1883–1886, printed 1887, collotype, The Metropolitan Museum of Art, 44.34.2, public domain.",
      "Photograph: Eadweard Muybridge, Woman Opening Parasol, 1883–1886, printed 1887, collotype, The Metropolitan Museum of Art, 38.82.1, public domain.",
      "Photograph: Eadweard Muybridge, [Horse and Rider Galloping], 1883–1886, printed 1887, collotype, The Metropolitan Museum of Art, 1991.1135.9.69, public domain."
    ],
    mount(stage, api) {
      api.setStageOptions({ dark: true });
      stage.innerHTML = `
        <svg class="scenery" viewBox="0 0 900 600" preserveAspectRatio="none" aria-hidden="true">
          <rect width="900" height="600" fill="#11110f"/>
          <g id="act9-op-art" fill="none" stroke-width="38" stroke-linejoin="miter">
            <path d="M110 80 450 290 790 80" stroke="#f4d91f"/>
            <path d="M110 180 450 390 790 180" stroke="#fffaf0"/>
            <path d="M110 280 450 490 790 280" stroke="#f4d91f"/>
          </g>
          <path d="M0 0H154L112 600H0ZM900 0H746L788 600H900Z" fill="#11110f" stroke="#f4d91f" stroke-width="5"/>
          <path d="M0 88H116M784 88H900M0 502H900" fill="none" stroke="#fffaf0" stroke-width="4"/>
          <path d="M174 502 116 600M726 502 784 600" fill="none" stroke="#f4d91f" stroke-width="4"/>
          <g class="act9-halo" fill="#f4d91f">
            <path d="M329 171 337 194 362 194 342 209 350 233 329 218 308 233 316 209 296 194 321 194Z"/>
            <path d="M574 143 582 166 607 166 587 181 595 205 574 190 553 205 561 181 541 166 566 166Z"/>
            <path d="M473 91 480 110 501 110 484 123 490 143 473 131 456 143 462 123 445 110 466 110Z"/>
          </g>
          <path d="M278 414H622L590 448H310Z" fill="#f4d91f" stroke="#fffaf0" stroke-width="5"/>
          <path d="M310 448H590V520H310Z" fill="#11110f" stroke="#fffaf0" stroke-width="5"/>
          <path d="M335 472H565" stroke="#f4d91f" stroke-width="5"/>
          <ellipse cx="450" cy="552" rx="82" ry="19" fill="none" stroke="#f4d91f" stroke-width="5"/>
          <path d="M412 552H488M450 538V566" stroke="#f4d91f" stroke-width="5"/>
          <path d="M52 510H198M704 510H850" stroke="#f4d91f" stroke-width="5"/>
        </svg>`;
      const fan = api.createSprite(
        { src: "assets/fan-sprite.webp", columns: 5, rows: 2, frames: 10, width: 313, height: 501 },
        { x: 10, y: 84, width: 13, frame: 8, blend: 0, zIndex: 2 }
      );
      const parasol = api.createSprite(
        { src: "assets/parasol-sprite.webp", columns: 6, rows: 2, frames: 12, width: 470, height: 506 },
        { x: 25, y: 84, width: 17, frame: 8, blend: 0, zIndex: 2 }
      );
      const rider = api.createSprite(
        { src: "assets/rider-sprite.webp", columns: 6, rows: 2, frames: 12, width: 480, height: 351 },
        { x: 84, y: 84, width: 25, frame: 5, blend: 0, zIndex: 2 }
      );
      const company = [fan, parasol, rider];
      company.forEach(member => {
        member.silhouette.style.filter = "brightness(0) invert(1)";
      });
      const wholeSource = { src: "assets/lemon-whole.webp", width: 465, height: 600 };
      const wholeShadow = api.createImage(wholeSource, { x: 50, y: 70, width: 19, zIndex: 3 });
      wholeShadow.photo.style.filter = "brightness(0) drop-shadow(0 0 1px #f4d91f)";
      const wholePaint = api.createImage(wholeSource, { x: 50, y: 70, width: 19, zIndex: 4 });
      const lemon = api.createImage(
        { src: "assets/lemon-colour.webp", width: 500, height: 308 },
        { x: 50, y: 70, width: 24, zIndex: 5, transformOrigin: "12% 82%" }
      );
      const halo = stage.querySelector(".act9-halo");
      const opArt = stage.querySelector("#act9-op-art");
      const narrow = window.matchMedia("(max-width: 600px)");
      api.setLightSampler((x, y, position) => {
        const lampX = 12 + position * 76;
        return clamp(1 - Math.abs(x - lampX) / 20);
      });
      api.setLightAppearance({
        track: { style: { background: "#fffaf0" } },
        cone: { style: { width: "38%", background: "rgba(244, 217, 31, .17)" } },
        pool: { style: { width: "34%", background: "rgba(244, 217, 31, .28)" } },
        lamp: {
          html: `<svg viewBox="0 0 70 66" aria-hidden="true" style="display:block;width:100%;height:100%;overflow:visible">
            <path d="M35 0V15" stroke="#fffaf0" stroke-width="4"/>
            <path d="M17 17H53L63 51H7Z" fill="#f4d91f" stroke="#fffaf0" stroke-width="4"/>
            <path d="M12 51H58" stroke="#11110f" stroke-width="6"/>
          </svg>`
        }
      });
      api.setControls({
        light: {
          label: "Move the follow-spot", min: 0, max: 100, step: 1,
          ends: ["House left", "House right"],
          valueText: position => {
            const light = api.getLightAt(50, 58);
            const state = light > .9 ? "the lemon slice is revealed" : light > .12 ? "the whole lemon is in colour" : "the whole lemon is a black silhouette";
            return `Follow-spot at ${Math.round(position * 100)} percent; ${state}`;
          }
        },
        figure: {
          label: "Make the lemon slice take a bow", min: 0, max: 52, step: 1,
          ends: ["Upright", "Deep bow"],
          valueText: position => `Lemon slice bowing ${Math.round(position * 52)} degrees${position > .72 ? "; the company joins the curtain call" : ""}`
        }
      });
      function draw() {
        const position = api.getLightPosition();
        const lampX = 12 + position * 76;
        const light = api.getLightAt(50, 58);
        const bow = api.getFigurePosition();
        const wholeReveal = smooth((light - .06) / .5);
        const sliceReveal = smooth((light - .58) / .34);
        wholeShadow.setOpacity(1 - sliceReveal);
        wholePaint.setOpacity(wholeReveal * (1 - sliceReveal));
        lemon.setOpacity(sliceReveal);
        lemon.setTransform(`rotate(${bow * 52}deg)`);
        opArt.style.clipPath = `polygon(${lampX - 3}% 10%, ${lampX + 3}% 10%, ${lampX + 20}% 92%, ${lampX - 20}% 92%)`;
        halo.style.opacity = String(smooth(light));
        company.forEach(member => member.setBlend(smooth((bow - .72) / .28)));
      }
      function layout() {
        wholeShadow.setPosition({ width: narrow.matches ? 27 : 19 });
        wholePaint.setPosition({ width: narrow.matches ? 27 : 19 });
        lemon.setPosition({ width: narrow.matches ? 38 : 24 });
        fan.setPosition({ x: narrow.matches ? 9 : 10, width: narrow.matches ? 17 : 13 });
        parasol.setHidden(narrow.matches);
        parasol.setPosition({ x: narrow.matches ? 23 : 25, width: narrow.matches ? 18 : 17 });
        rider.setPosition({ x: narrow.matches ? 87 : 84, width: narrow.matches ? 30 : 25 });
        draw();
      }
      const stopLight = api.onLightChange(draw);
      const stopFigure = api.onFigureChange(draw);
      narrow.addEventListener("change", layout);
      layout();
      cleanUp = () => {
        stopLight();
        stopFigure();
        narrow.removeEventListener("change", layout);
        api.setLightSampler(null);
      };
    },
    unmount() {
      cleanUp();
      cleanUp = () => {};
    }
  });
})();

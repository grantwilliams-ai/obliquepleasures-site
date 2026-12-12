(() => {
  "use strict";
  const clamp = value => Math.max(0, Math.min(1, value));
  const smooth = value => {
    const x = clamp(value);
    return x * x * (3 - 2 * x);
  };
  let cleanUp = () => {};
  registerScene({
    act: 1,
    title: "The Final Act",
    length: "5:34",
    initialLightPosition: .72,
    initialFigurePosition: .06,
    description: "A lemon-yellow theatre within the theatre, with a bold black zigzag backcloth. The dazzle ship ARGUS crosses the inner stage as the footlights rise, changing from a black silhouette into the grey photograph against the bars. A photographic woman with a fan walks from the small upstage opening towards the footlights, growing as she approaches and changing from black paper into the original photograph. As she reaches the front, a second curtain closes behind her and over the ship.",
    credits: [
      "Photograph: Eadweard Muybridge, [Woman with a Fan], 1883–1886, printed 1887, collotype, The Metropolitan Museum of Art, 44.34.2, public domain.",
      "Photograph: Bain News Service, ARGUS, [1918]. Library of Congress, Prints and Photographs Division, LC-B2- 4991-9 [P&P]; LC-DIG-ggbain-29186. https://www.loc.gov/pictures/item/2014709344/ . Rights: No known restrictions on publication. For more information, see George Grantham Bain Collection - Rights and Restrictions Information https://www.loc.gov/rr/print/res/274_bain.html",
      "Print: Hermann von Helmholtz, Handbuch der physiologischen Optik, Fig. 179, printed page 566 (figure cropped from scan leaf n583), 1867. University of California Libraries (scan hosted on Internet Archive), Internet Archive identifier handbuchderphysi00helm. https://archive.org/details/handbuchderphysi00helm/page/n583/mode/1up . Rights: NOT_IN_COPYRIGHT (the 'Possible copyright status' given on the Internet Archive record for this University of California Libraries scan)"
    ],
    mount(stage, api) {
      stage.innerHTML = `
        <style>
          .act1-inner-stage {
            position: absolute;
            z-index: 1;
            left: 25.5%;
            top: 19%;
            width: 49%;
            height: 51.5%;
            overflow: hidden;
            border-bottom: 6px solid #11110f;
            background: #fffaf0;
            pointer-events: none;
          }
          .act1-bars {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
          .act1-ship-layer { position: absolute; inset: 0; }
          .act1-inner-curtain {
            position: absolute;
            inset: 0;
            z-index: 3;
            overflow: hidden;
            background: #f4d91f;
            pointer-events: none;
          }
          .act1-inner-curtain span {
            position: absolute;
            top: 0;
            bottom: 0;
            width: 13%;
            background: #11110f;
            opacity: .17;
          }
          .act1-inner-curtain span:nth-child(1) { left: 5%; }
          .act1-inner-curtain span:nth-child(2) { left: 25%; }
          .act1-inner-curtain span:nth-child(3) { left: 45%; }
          .act1-inner-curtain span:nth-child(4) { left: 65%; }
          .act1-inner-curtain span:nth-child(5) { left: 85%; }
          .act1-foreground { z-index: 5; pointer-events: none; }
        </style>
        <svg class="scenery" viewBox="0 0 900 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="900" height="600" fill="#f4d91f"/>
          <path d="M72 520V126Q72 50 148 50H752Q828 50 828 126V520Z" fill="#fffaf0" stroke="#11110f" stroke-width="10"/>
          <path d="M116 493V143Q116 91 168 91H732Q784 91 784 143V493" fill="none" stroke="#11110f" stroke-width="4"/>
          <path d="M225 425V181Q225 110 296 110H604Q675 110 675 181V425Z" fill="#11110f"/>
          <path d="M225 425V181Q225 110 296 110H604Q675 110 675 181V425" fill="none" stroke="#11110f" stroke-width="12"/>
          <path d="M231 117H669V158Q630 181 591 158Q552 181 513 158Q474 181 435 158Q396 181 357 158Q318 181 279 158Q255 172 231 158Z" fill="#f4d91f" stroke="#11110f" stroke-width="5"/>
          <path id="act1-light-wash" d="M132 552 288 164H612L768 552Z" fill="#fffaf0" opacity=".4"/>
          <path d="M0 450H900V600H0Z" fill="#f4d91f"/>
          <path d="M0 450H900" stroke="#11110f" stroke-width="8"/>
          <path d="M450 450 324 600M450 450 576 600M102 524H798" fill="none" stroke="#11110f" stroke-width="3" opacity=".28"/>
          <path d="M0 0H67V600H0ZM833 0H900V600H833Z" fill="#11110f"/>
          <path d="M68 50H190L157 225 198 450H68ZM832 50H710L743 225 702 450H832Z" fill="#11110f"/>
          <path d="M68 50H102V450H68ZM798 50H832V450H798Z" fill="#fffaf0" opacity=".2"/>
          <path d="M181 450H719" stroke="#11110f" stroke-width="9"/>
        </svg>
        <div class="act1-inner-stage" aria-hidden="true">
          <img class="act1-bars" src="assets/round2/bars-grey.webp" alt="" />
          <div class="act1-ship-layer"></div>
          <div class="act1-inner-curtain">
            <span></span><span></span><span></span><span></span><span></span>
          </div>
        </div>
        <svg class="scenery act1-foreground" viewBox="0 0 900 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <path d="M176 570H724" stroke="#11110f" stroke-width="12"/>
          <g fill="#11110f">
            <path d="M197 574 207 540H247L257 574Z"/><path d="M277 574 287 540H327L337 574Z"/>
            <path d="M357 574 367 540H407L417 574Z"/><path d="M437 574 447 540H487L497 574Z"/>
            <path d="M517 574 527 540H567L577 574Z"/><path d="M597 574 607 540H647L657 574Z"/>
            <path d="M677 574 687 540H727L737 574Z"/>
          </g>
          <g id="act1-bulbs" fill="#fffaf0" stroke="#11110f" stroke-width="4">
            <circle cx="227" cy="545" r="13"/><circle cx="307" cy="545" r="13"/>
            <circle cx="387" cy="545" r="13"/><circle cx="467" cy="545" r="13"/>
            <circle cx="547" cy="545" r="13"/><circle cx="627" cy="545" r="13"/>
            <circle cx="707" cy="545" r="13"/>
          </g>
        </svg>`;
      api.setLightAppearance({
        lamp: { hidden: true },
        cone: { hidden: true },
        pool: { hidden: true },
        track: { hidden: true }
      });
      const innerCurtain = stage.querySelector(".act1-inner-curtain");
      const lightWash = stage.querySelector("#act1-light-wash");
      const bulbs = stage.querySelector("#act1-bulbs");
      const ship = api.createSprite(
        { src: "assets/round2/argus-grey.webp", columns: 1, rows: 1, frames: 1, width: 736, height: 106 },
        { parent: stage.querySelector(".act1-ship-layer"), x: 65, y: 69, width: 88, blend: 0, zIndex: 2 }
      );
      const performer = api.createSprite(
        { src: "assets/fan-sprite.webp", columns: 5, rows: 2, frames: 10, width: 313, height: 501 },
        { x: 50, y: 66, width: 17, frame: 3, blend: 0, zIndex: 4 }
      );
      api.setLightSampler((x, y, position) => smooth(position) * (.72 + .28 * clamp(y / 100)));
      api.setControls({
        light: {
          label: "Raise the footlights and cross the ship", min: 0, max: 100, step: 1,
          ends: ["Lights out", "Full light"],
          valueText: position => {
            const light = smooth(position);
            return `Footlights at ${Math.round(position * 100)} percent; ship crossing ${position < .4 ? "left" : position > .6 ? "right" : "centre"} stage; performer ${light > .85 ? "in full light" : light > .08 ? "partly lit" : "in silhouette"}`;
          }
        },
        figure: {
          label: "Bring the performer downstage", min: 0, max: 9, step: 1,
          ends: ["Upstage", "Downstage"],
          valueText: position => position > .9 ? "Performer at the front; inner curtain closed" : position > .25 ? "Performer walking towards the footlights" : "Performer in the small upstage opening"
        }
      });
      function draw() {
        const light = api.getLightPosition();
        const figure = api.getFigurePosition();
        const curtainClosed = smooth((figure - .45) / .45);
        innerCurtain.style.clipPath = `inset(0 0 ${100 - curtainClosed * 100}% 0)`;
        lightWash.setAttribute("opacity", String(.14 + smooth(light) * .42));
        bulbs.setAttribute("opacity", String(.2 + smooth(light) * .8));
        ship.setPosition({ x: 15 + light * 70 });
        ship.setBlend(smooth((light - .15) / .85));
        performer.setPosition({ x: 50, y: 66 + figure * 28, width: 17 + figure * 15 });
        performer.setFrame(3 + Math.round(figure * 6));
        performer.setBlend(api.getLightAt(50, 66 + figure * 28));
      }
      const stopLight = api.onLightChange(draw);
      const stopFigure = api.onFigureChange(draw);
      draw();
      cleanUp = () => {
        stopLight();
        stopFigure();
        api.setLightSampler(null);
      };
    },
    unmount() {
      cleanUp();
      cleanUp = () => {};
    }
  });
})();

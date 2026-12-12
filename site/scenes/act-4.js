let cleanUpAct4 = () => {};
registerScene({
  act: 4,
  title: "The Magic Hour",
  length: "4:46",
  initialLightPosition: .72,
  initialFigurePosition: 2 / 11,
  description: "A lemon-yellow paper stage with black cut-out flats. A large cropped strobic rosette forms a low sun behind the performer and turns as the light moves. A photographic woman opens a parasol as she crosses the stage. The moving lamp blends her between a black paper silhouette and the original photograph.",
  credits: [
    "Photograph: Eadweard Muybridge, Woman Opening Parasol, 1883–1886, printed 1887, collotype, The Metropolitan Museum of Art, 38.82.1, public domain.",
    "Print: Silvanus P. Thompson, Light visible and invisible, Figs. 60 and 61, printed page 96 (figures cropped from scan leaf n115), 1897. Gerstein Science Information Centre, University of Toronto (scan hosted on Internet Archive), Internet Archive identifier lightvisibleinvi00thomuoft. https://archive.org/details/lightvisibleinvi00thomuoft/page/n115/mode/1up . Rights: NOT_IN_COPYRIGHT (the 'Possible copyright status' given on the Internet Archive record for this University of Toronto scan)"
  ],
  mount(stage, api) {
    stage.innerHTML = `
      <svg class="scenery" viewBox="0 0 900 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="900" height="600" fill="#f4d91f"/>
        <path d="M114 470V174Q114 92 196 92H704Q786 92 786 174V470" fill="#fffaf0" stroke="#11110f" stroke-width="9"/>
        <path d="M145 470V189Q145 124 210 124H690Q755 124 755 189V470" fill="#f4d91f" stroke="#11110f" stroke-width="4"/>
        <path d="M198 470V223Q198 164 257 164H643Q702 164 702 223V470" fill="#fffaf0" stroke="#11110f" stroke-width="5"/>
        <path d="M0 482 450 412 900 482V600H0Z" fill="#f4d91f" stroke="#11110f" stroke-width="6"/>
        <path d="M450 414 340 600M450 414 560 600M120 500H780M42 552H858" fill="none" stroke="#11110f" stroke-width="3" opacity=".32"/>
        <path d="M28 476V284H128V476Z" fill="#11110f"/>
        <path d="M12 284 78 204 144 284Z" fill="#11110f"/>
        <path d="M51 476V337H105V476Z" fill="#f4d91f"/>
        <path d="M772 476V327H872V476Z" fill="#11110f"/>
        <path d="M822 327V269" fill="none" stroke="#11110f" stroke-width="12"/>
        <circle cx="822" cy="241" r="45" fill="#11110f"/>
        <path d="M18 477H152M748 477H888" fill="none" stroke="#11110f" stroke-width="10"/>
        <path d="M247 420Q322 375 397 420" fill="none" stroke="#11110f" stroke-width="4"/>
        <path d="M260 420V459H384V420" fill="#f4d91f" stroke="#11110f" stroke-width="4"/>
      </svg>
      <style>
        .act4-sun-window {
          position: absolute;
          z-index: 1;
          left: 62.777%;
          top: 52%;
          width: 34%;
          aspect-ratio: 1;
          overflow: hidden;
          border-radius: 50%;
          background: #f4d91f;
          transform: translate(-50%, -50%);
          pointer-events: none;
        }
        @media (max-width: 600px) {
          .act4-sun-window { width: 70%; }
        }
      </style>
      <div class="act4-sun-window" aria-hidden="true"></div>`;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sun = api.createImage(
      { src: "assets/round2/strobic-rosette-grey.webp", width: 625, height: 683 },
      {
        parent: stage.querySelector(".act4-sun-window"),
        x: 50, y: 50, width: 180, anchorY: .5, zIndex: 1,
        transformOrigin: "50% 50%"
      }
    );
    const sprite = { src: "assets/parasol-sprite.webp", columns: 6, rows: 2, frames: 12, width: 470, height: 506 };
    function draw() {
      const light = api.getLightPosition();
      const patternPosition = reducedMotion.matches ? Math.round(light * 10) / 10 : light;
      sun.setTransform(`rotate(${(patternPosition - .5) * 120}deg)`);
      api.placeSprite(sprite, Math.round(api.getFigurePosition() * (sprite.frames - 1)));
    }
    api.setControls({
      light: {
        label: "Move the light and turn the strobic sun", min: 0, max: 100, step: 1,
        ends: ["House left", "House right"],
        valueText: position => {
          const visiblePosition = reducedMotion.matches ? Math.round(position * 10) / 10 : position;
          return `Light at ${Math.round(position * 100)} percent; strobic sun turned ${Math.round((visiblePosition - .5) * 120)} degrees`;
        }
      },
      figure: { label: "Move the paper figure", min: 0, max: 11, step: 1, ends: ["Stage left", "Stage right"] }
    });
    const stopLight = api.onLightChange(draw);
    const stopFigure = api.onFigureChange(draw);
    reducedMotion.addEventListener("change", draw);
    draw();
    cleanUpAct4 = () => {
      stopLight();
      stopFigure();
      reducedMotion.removeEventListener("change", draw);
      stage.replaceChildren();
    };
  },
  unmount() {
    cleanUpAct4();
    cleanUpAct4 = () => {};
  }
});

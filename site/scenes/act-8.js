(() => {
  "use strict";
  const clamp = value => Math.max(0, Math.min(1, value));
  let cleanUp = () => {};
  registerScene({
    act: 8,
    title: "Polyurethane",
    length: "4:19",
    initialLightPosition: .5,
    initialFigurePosition: .5,
    description: "A lemon-yellow shop window with five black paper mannequins in identical poses on a wide stage, and three on a narrow stage. The moving light re-centres a broad yellow and cream sunburst of radiating wedges on the back wall. Only the woman in the centre becomes a photograph when the light reaches her. Her control changes her pose while the others stay rigid. At the last pose she steps through the window frame and out in front of the glass.",
    credits: "Photograph: Eadweard Muybridge, [Woman with a Fan], 1883–1886, printed 1887, collotype, The Metropolitan Museum of Art, 44.34.2, public domain.",
    mount(stage, api) {
      stage.innerHTML = `
        <svg class="scenery" viewBox="0 0 900 600" preserveAspectRatio="none" aria-hidden="true">
          <rect width="900" height="600" fill="#f4d91f"/>
          <path d="M0 0H900V82H0Z" fill="#11110f"/>
          <path d="M45 0H180L150 82H15ZM315 0H450V82H285ZM585 0H720L750 82H615ZM855 0H900V82H885Z" fill="#fffaf0"/>
          <path d="M0 82H900V112H0Z" fill="#f4d91f" stroke="#11110f" stroke-width="8"/>
          <rect x="28" y="112" width="844" height="402" fill="#fffaf0" stroke="#11110f" stroke-width="10"/>
          <defs><clipPath id="act8-window-clip"><rect x="36" y="120" width="828" height="364"/></clipPath></defs>
          <g clip-path="url(#act8-window-clip)"><g id="act8-optical" fill="#f4d91f"></g></g>
          <path d="M45 484H855V514H45Z" fill="#f4d91f"/>
          <path d="M0 514H900V600H0Z" fill="#11110f"/>
          <path d="M75 546H825M175 514 120 600M450 514V600M725 514 780 600" fill="none" stroke="#f4d91f" stroke-width="5"/>
          <path d="M6 112H28V514H6ZM872 112H894V514H872Z" fill="#11110f"/>
        </svg>
        <svg class="act8-glazing" viewBox="0 0 900 600" preserveAspectRatio="none" aria-hidden="true">
          <g fill="none" stroke="#11110f" stroke-width="9">
            <rect x="28" y="112" width="844" height="402"/>
            <path d="M28 190H872M28 492H872"/>
          </g>
          <g class="act8-wide-panes" fill="none" stroke="#11110f" stroke-width="7">
            <path d="M208 112V492M388 112V492M568 112V492M748 112V492"/>
          </g>
          <g class="act8-narrow-panes" fill="none" stroke="#11110f" stroke-width="7">
            <path d="M328 112V492M628 112V492"/>
          </g>
          <path d="M12 514H888V538H12Z" fill="#f4d91f" stroke="#11110f" stroke-width="8"/>
          <path d="M50 538H850L880 565H20Z" fill="#fffaf0" stroke="#11110f" stroke-width="8"/>
        </svg>
        <style>
          .act8-glazing { position: absolute; inset: 0; z-index: 3; width: 100%; height: 100%; pointer-events: none; }
          .act8-narrow-panes { display: none; }
          @media (max-width: 600px) {
            .act8-wide-panes { display: none; }
            .act8-narrow-panes { display: block; }
          }
        </style>`;
      const optical = stage.querySelector("#act8-optical");
      const wedges = Array.from({ length: 6 }, () => {
        const wedge = document.createElementNS("http://www.w3.org/2000/svg", "path");
        optical.appendChild(wedge);
        return wedge;
      });
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
      const sprite = { src: "assets/fan-sprite.webp", columns: 5, rows: 2, frames: 10, width: 313, height: 501 };
      const positions = [10, 30, 50, 70, 90];
      const figures = positions.map(x => api.createSprite(sprite, {
        x, y: 78, width: 18, frame: 6, blend: 0, zIndex: 2
      }));
      const real = figures[2];
      const narrow = window.matchMedia("(max-width: 600px)");
      api.setLightSampler((x, y, position) => {
        const lampX = 12 + position * 76;
        return clamp(1 - Math.abs(x - lampX) / 12);
      });
      api.setLightAppearance({
        cone: { style: { width: "20%", background: "rgba(244, 217, 31, .48)" } },
        pool: { style: { width: "18%", background: "rgba(244, 217, 31, .58)" } }
      });
      api.setControls({
        light: {
          label: "Move the light along the window", min: 0, max: 100, step: 1,
          ends: ["Window left", "Window right"],
          valueText: position => {
            const light = api.getLightAt(50, 60);
            const state = light > .85 ? "the real woman is in full light" : light > .08 ? "the real woman is partly lit" : "all the figures are black silhouettes";
            return `Window light at ${Math.round(position * 100)} percent; ${state}`;
          }
        },
        figure: {
          label: "Change the real woman's pose", min: 0, max: 6, step: 1,
          ends: ["Step down", "Step out"],
          valueText: (position, frame) => `Real woman: pose ${Math.round(position * 6) + 1} of 7${position > .94 ? "; she steps through the glass" : "; the other figures stay rigid"}`
        }
      });
      function draw() {
        const light = api.getLightPosition();
        const patternPosition = reducedMotion.matches ? Math.round(light * 10) / 10 : light;
        const lampX = 12 + patternPosition * 76;
        const centreX = lampX * 9;
        const centreY = 292;
        const point = (radius, angle) => [centreX + Math.cos(angle) * radius, centreY + Math.sin(angle) * radius];
        wedges.forEach((wedge, index) => {
          const start = -Math.PI / 2 + index * Math.PI / 3 - Math.PI / 12;
          const end = start + Math.PI / 6;
          const innerStart = point(130, start);
          const outerStart = point(500, start);
          const outerEnd = point(500, end);
          const innerEnd = point(130, end);
          wedge.setAttribute("d", `M${innerStart.join(" ")}L${outerStart.join(" ")}A500 500 0 0 1 ${outerEnd.join(" ")}L${innerEnd.join(" ")}A130 130 0 0 0 ${innerStart.join(" ")}Z`);
        });
        const figure = api.getFigurePosition();
        const steppingOut = figure > .94;
        real.setFrame(3 + Math.round(figure * 6));
        real.setBlend(api.getLightAt(50, 60));
        real.setPosition({
          x: 50,
          y: narrow.matches ? (steppingOut ? 87 : 81) : (steppingOut ? 83 : 78),
          width: narrow.matches ? (steppingOut ? 29 : 25) : (steppingOut ? 21 : 18),
          zIndex: steppingOut ? 5 : 2
        });
      }
      function layout() {
        figures.forEach((mannequin, index) => {
          const visible = !narrow.matches || index > 0 && index < 4;
          mannequin.setHidden(!visible);
          mannequin.setPosition({
            x: narrow.matches ? [0, 100 / 6, 50, 500 / 6, 100][index] : positions[index],
            width: narrow.matches ? 28 : 18
          });
        });
        draw();
      }
      const stopLight = api.onLightChange(draw);
      const stopFigure = api.onFigureChange(draw);
      narrow.addEventListener("change", layout);
      reducedMotion.addEventListener("change", draw);
      layout();
      cleanUp = () => {
        stopLight();
        stopFigure();
        narrow.removeEventListener("change", layout);
        reducedMotion.removeEventListener("change", draw);
        api.setLightSampler(null);
      };
    },
    unmount() {
      cleanUp();
      cleanUp = () => {};
    }
  });
})();

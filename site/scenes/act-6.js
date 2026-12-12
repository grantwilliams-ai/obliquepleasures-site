(() => {
  "use strict";
  const clamp = value => Math.max(0, Math.min(1, value));
  const smooth = value => {
    const x = clamp(value);
    return x * x * (3 - 2 * x);
  };
  let cleanUp = () => {};
  registerScene({
    act: 6,
    title: "Fifth Column",
    length: "3:43",
    initialLightPosition: .64,
    initialFigurePosition: 0,
    description: "Five tall Piranesi columns stand in a row above a bold black-and-cream checkerboard floor. Moving the light reveals their etched stone, swings their shadows, and re-centres a broad bulge in the checkerboard. Four shadows are architectural; the right-hand column inexplicably casts a woman's shadow. Moving the figure brings a photographic woman with a fan out of that column and back into line.",
    credits: [
      "Etching: Giovanni Battista Piranesi, The Arch of Septimius Severus, ca. 1759, The Metropolitan Museum of Art, 37.45.3(63), public domain.",
      "Photograph: Eadweard Muybridge, [Woman with a Fan], 1883–1886, printed 1887, collotype, The Metropolitan Museum of Art, 44.34.2, public domain."
    ],
    mount(stage, api) {
      stage.innerHTML = `
        <svg class="scenery" viewBox="0 0 900 600" preserveAspectRatio="none" aria-hidden="true">
          <rect width="900" height="600" fill="#f4d91f"/>
          <path d="M0 0H900V94H0Z" fill="#11110f"/>
          <path d="M0 82H900V112H0Z" fill="#fffaf0" stroke="#11110f" stroke-width="6"/>
          <path d="M0 112H900V132H0Z" fill="#11110f"/>
          <path d="M0 450H900V600H0Z" fill="#f4d91f"/>
          <path d="M0 450H900" stroke="#11110f" stroke-width="9"/>
          <g id="act6-op-floor"></g>
          <g id="act6-column-shadows" fill="#11110f">
            <path/><path/><path/><path/>
          </g>
          <path d="M0 594H900V600H0Z" fill="#11110f"/>
        </svg>
        <style>
          .act6-column, .act6-woman, .act6-human-shadow { width: auto !important; }
          .act6-column { aspect-ratio: 149 / 900 !important; }
          .act6-woman, .act6-human-shadow { aspect-ratio: 313 / 501 !important; }
          .act6-human-shadow { pointer-events: none; }
          .act6-lamp { display: block; width: 100%; height: 100%; overflow: visible; }
        </style>`;
      api.setLightAppearance({
        cone: { hidden: true },
        pool: { hidden: true },
        track: { hidden: true },
        lamp: {
          style: { top: "15%", width: "4.25rem", height: "4.25rem", overflow: "visible" },
          html: `<svg class="act6-lamp" viewBox="0 0 80 80" aria-hidden="true">
            <circle cx="40" cy="40" r="19" fill="#fffaf0" stroke="#11110f" stroke-width="5"/>
            <path d="M40 2V14M40 66V78M2 40H14M66 40H78M13 13 22 22M58 58 67 67M13 67 22 58M58 22 67 13" stroke="#11110f" stroke-width="5"/>
          </svg>`
        }
      });
      const floor = stage.querySelector("#act6-op-floor");
      const floorCells = Array.from({ length: 24 }, (_, index) => {
        const cell = document.createElementNS("http://www.w3.org/2000/svg", "path");
        cell.setAttribute("fill", (Math.floor(index / 8) + index % 8) % 2 ? "#11110f" : "#fffaf0");
        floor.appendChild(cell);
        return cell;
      });
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
      const fan = { src: "assets/fan-sprite.webp", columns: 5, rows: 2, frames: 10, width: 313, height: 501 };
      const shadow = api.createSprite(fan, {
        x: 82, y: 75, width: 18, height: 43, zIndex: 2,
        className: "act6-human-shadow", frame: 8, blend: 0,
        transformOrigin: "50% 100%"
      });
      shadow.setOpacity(.28);
      const positions = [18, 34, 50, 66, 82];
      const columns = positions.map((x, index) => {
        const placement = { x, y: 75, width: 8, height: 65, zIndex: 4, className: "act6-column" };
        const cream = api.createImage(
          { src: "assets/monuments/column-shape.webp", width: 149, height: 900 },
          placement
        );
        cream.photo.style.filter = "brightness(0) invert(1)";
        const black = api.createImage(
          { src: "assets/monuments/column-shape.webp", width: 149, height: 900 },
          { ...placement, zIndex: 5 }
        );
        const ink = api.createImage(
          { src: "assets/monuments/column-ink.webp", width: 149, height: 900 },
          { ...placement, zIndex: 6 }
        );
        return { x, index, cream, black, ink };
      });
      const woman = api.createSprite(fan, {
        x: 82, y: 88, width: 18, height: 45, zIndex: 8,
        className: "act6-woman", frame: 8, blend: 0, hidden: true
      });
      const shadowPaths = [...stage.querySelectorAll("#act6-column-shadows path")];
      api.setControls({
        light: {
          label: "Move the light and cast the shadows", min: 0, max: 100, step: 1,
          ends: ["House left", "House right"],
          valueText: position => `Light at ${Math.round(position * 100)} percent; four column shadows and one human shadow`
        },
        figure: {
          label: "Step the woman out of the fifth column", min: 0, max: 100, step: 1,
          ends: ["In the row", "Out of the row"],
          valueText: position => position < .05 ? "Woman hidden in the fifth column; her shadow remains" : position > .95 ? "Woman fully out of the fifth column" : `Woman ${Math.round(position * 100)} percent out of the fifth column`
        }
      });
      function draw() {
        const lightPosition = api.getLightPosition();
        const figure = api.getFigurePosition();
        const emergence = smooth(figure);
        const lampX = 12 + lightPosition * 76;
        const patternPosition = reducedMotion.matches ? Math.round(lightPosition * 10) / 10 : lightPosition;
        const patternCentre = (12 + patternPosition * 76) * 9;
        const point = (column, row) => {
          const t = row / 3;
          const baseX = column * 112.5;
          const influence = Math.exp(-(((baseX - patternCentre) / 240) ** 2)) * Math.sin(t * Math.PI);
          return [
            baseX + (patternCentre - baseX) * influence * .28,
            450 + t * 150 + influence * 26
          ];
        };
        floorCells.forEach((cell, index) => {
          const column = index % 8;
          const row = Math.floor(index / 8);
          const corners = [point(column, row), point(column + 1, row), point(column + 1, row + 1), point(column, row + 1)];
          cell.setAttribute("d", `M${corners.map(corner => corner.map(value => value.toFixed(2)).join(" ")).join("L")}Z`);
        });
        columns.forEach((column, index) => {
          const light = clamp(1 - Math.abs(column.x - lampX) / 25);
          column.black.setOpacity(1 - light);
          column.ink.setOpacity(light);
          if (index === 4) {
            column.cream.setOpacity(1 - emergence);
            column.black.setOpacity((1 - light) * (1 - emergence));
            column.ink.setOpacity(light * (1 - emergence));
          }
          if (index < 4) {
            const x = column.x * 9;
            const direction = Math.sign(column.x - lampX) || (index < 2 ? -1 : 1);
            const length = 58 + Math.abs(column.x - lampX) * 1.3;
            const end = x + direction * length;
            const path = shadowPaths[index];
            path.setAttribute("d", `M${x - 24} 452H${x + 24}L${end + 38} 555H${end - 38}Z`);
            path.setAttribute("opacity", String(.12 + (1 - light) * .13));
          }
        });
        const womanX = 82 - emergence * 22;
        const womanY = 75 + emergence * 13;
        woman.setHidden(figure < .005);
        woman.setOpacity(emergence);
        woman.setPosition({ x: womanX, y: womanY });
        woman.setFrame(5 + Math.round(figure * 4));
        woman.setBlend(clamp(1 - Math.abs(womanX - lampX) / 27));
        const direction = Math.sign(womanX - lampX) || 1;
        shadow.setPosition({ x: womanX, y: womanY });
        shadow.setFrame(woman.frame);
        shadow.setTransform(`translateX(${direction * 12}%) skewX(${-direction * 57}deg) scaleY(.31)`);
        shadow.setOpacity(.2 + (1 - clamp(1 - Math.abs(womanX - lampX) / 27)) * .12);
      }
      const stopLight = api.onLightChange(draw);
      const stopFigure = api.onFigureChange(draw);
      reducedMotion.addEventListener("change", draw);
      draw();
      cleanUp = () => {
        stopLight();
        stopFigure();
        reducedMotion.removeEventListener("change", draw);
      };
    },
    unmount() {
      cleanUp();
      cleanUp = () => {};
    }
  });
})();

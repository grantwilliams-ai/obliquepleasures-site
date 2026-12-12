(() => {
  "use strict";
  const clamp = value => Math.max(0, Math.min(1, value));
  let cleanUp = () => {};
  registerScene({
    act: 3,
    title: "11 Stars (feat. Martin Dupont)",
    length: "5:35",
    initialLightPosition: .5,
    initialFigurePosition: .18,
    description: "A black night stage beneath a pale planet. A large central paper lantern hangs from a visible cord and has exactly eleven star-shaped holes. Turning it sweeps eleven soft star-shaped pools across the wall and floor and over a small photographic horse and rider, who cross the stage when the figure control moves.",
    note: "Guests: Brigitte Balian and Alain Seghir of Martin Dupont.",
    credits: "Photograph: Eadweard Muybridge, [Horse and Rider Galloping], 1883–1886, printed 1887, collotype, The Metropolitan Museum of Art, 1991.1135.9.69, public domain.",
    mount(stage, api) {
      api.setStageOptions({ dark: true });
      stage.innerHTML = `
        <svg class="scenery" viewBox="0 0 900 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="900" height="600" fill="#11110f"/>
          <circle cx="735" cy="168" r="205" fill="#fffaf0"/>
          <circle cx="665" cy="118" r="205" fill="#11110f"/>
          <path d="M0 360Q225 302 450 354T900 340V600H0Z" fill="#11110f" stroke="#fffaf0" stroke-width="3"/>
          <path d="M52 354V174Q52 106 120 106H318M848 344V174Q848 106 780 106H660" fill="none" stroke="#fffaf0" stroke-width="4" opacity=".36"/>
          <path d="M450 356 292 600M450 356 608 600M96 476H804M32 556H868" fill="none" stroke="#f4d91f" stroke-width="3" opacity=".24"/>
          <path d="M0 358H900" stroke="#fffaf0" stroke-width="5"/>
        </svg>
        <style>
          .act3-star {
            position: absolute;
            width: 8.25%;
            aspect-ratio: 1;
            clip-path: polygon(50% 0, 61% 35%, 98% 35%, 68% 57%, 79% 94%, 50% 72%, 20% 94%, 31% 57%, 2% 35%, 39% 35%);
            background: #f4d91f;
            filter: blur(2.4px);
            pointer-events: none;
            transition: left 220ms ease, top 220ms ease, transform 220ms ease, opacity 220ms ease;
          }
          .act3-star:nth-child(3n) { background: #fffaf0; }
          .act3-lantern { display: block; width: 100%; height: 100%; overflow: visible; }
          .act3-lantern-body { transform-origin: 60px 28px; transition: transform 220ms ease; }
        </style>
        <div class="act3-star-field" aria-hidden="true">
          ${Array.from({ length: 11 }, () => '<span class="act3-star"></span>').join("")}
        </div>`;
      api.setLightAppearance({
        cone: { hidden: true },
        pool: { hidden: true },
        track: { hidden: true },
        lamp: {
          style: {
            top: "0%",
            left: "50%",
            width: "clamp(5.25rem, 16vw, 9rem)",
            height: "clamp(6.5rem, 19vw, 10.5rem)",
            overflow: "visible"
          },
          html: `<svg class="act3-lantern" viewBox="0 0 120 150" aria-hidden="true">
            <defs><path id="act3-hole-shape" d="M0-5 1.5-1.6 5-1.6 2.2.8 3.2 4.5 0 2.3-3.2 4.5-2.2.8-5-1.6-1.5-1.6Z"/></defs>
            <path d="M60-80V25" stroke="#fffaf0" stroke-width="2.5"/>
            <circle cx="60" cy="27" r="5" fill="#11110f" stroke="#fffaf0" stroke-width="2.5"/>
            <g class="act3-lantern-body">
              <path d="M45 33H75L81 42H39Z" fill="#11110f" stroke="#fffaf0" stroke-width="3"/>
              <circle cx="60" cy="80" r="45" fill="#11110f" stroke="#fffaf0" stroke-width="3"/>
              <path d="M28 108H92L82 124H38Z" fill="#11110f" stroke="#fffaf0" stroke-width="3"/>
              <path d="M60 36V124M30 51Q60 80 30 109M90 51Q60 80 90 109" fill="none" stroke="#fffaf0" stroke-width="1.5" opacity=".32"/>
              <g fill="#f4d91f">
                <use class="act3-hole" href="#act3-hole-shape" transform="translate(45 58)"/>
                <use class="act3-hole" href="#act3-hole-shape" transform="translate(60 53)"/>
                <use class="act3-hole" href="#act3-hole-shape" transform="translate(75 58)"/>
                <use class="act3-hole" href="#act3-hole-shape" transform="translate(38 75)"/>
                <use class="act3-hole" href="#act3-hole-shape" transform="translate(53 71)"/>
                <use class="act3-hole" href="#act3-hole-shape" transform="translate(68 71)"/>
                <use class="act3-hole" href="#act3-hole-shape" transform="translate(83 75)"/>
                <use class="act3-hole" href="#act3-hole-shape" transform="translate(45 90)"/>
                <use class="act3-hole" href="#act3-hole-shape" transform="translate(60 86)"/>
                <use class="act3-hole" href="#act3-hole-shape" transform="translate(75 90)"/>
                <use class="act3-hole" href="#act3-hole-shape" transform="translate(60 104)"/>
              </g>
            </g>
          </svg>`
        }
      });
      const starElements = [...stage.querySelectorAll(".act3-star")];
      const lantern = stage.parentElement.querySelector(".act3-lantern-body");
      const lamp = stage.parentElement.querySelector("#lamp");
      const origins = [
        [8, 28], [23, 18], [39, 30], [56, 16], [72, 28], [88, 19],
        [16, 55], [34, 68], [51, 50], [68, 65], [85, 53]
      ];
      const projected = origins.map(() => ({ x: 0, y: 0 }));
      const rider = api.createSprite(
        { src: "assets/rider-sprite.webp", columns: 6, rows: 2, frames: 12, width: 480, height: 351 },
        { x: 28, y: 84, width: 30, blend: 0, zIndex: 5 }
      );
      api.setLightSampler((x, y) => projected.reduce((strongest, star) => {
        const distance = Math.hypot((x - star.x) / 12, (y - star.y) / 15);
        return Math.max(strongest, clamp(1 - distance));
      }, 0));
      api.setControls({
        light: {
          label: "Turn the lantern", min: -55, max: 55, step: 1,
          ends: ["Turn left", "Turn right"],
          valueText: position => `Lantern turned ${Math.round((position - .5) * 110)} degrees; eleven stars move`
        },
        figure: {
          label: "Move the horse and rider", min: 0, max: 100, step: 1,
          ends: ["Stage left", "Stage right"],
          valueText: position => `Horse and rider at ${Math.round(position * 100)} percent across the stage`
        }
      });
      function draw() {
        const light = api.getLightPosition();
        const figure = api.getFigurePosition();
        const turn = light - .5;
        lamp.style.left = "50%";
        lantern.style.transform = `rotate(${turn * 110}deg)`;
        origins.forEach(([originX, originY], index) => {
          const x = originX + turn * (42 + index % 3 * 8);
          const y = originY + Math.sin((light + index / 11) * Math.PI * 2) * 4 + Math.abs(turn) * (index > 5 ? 9 : 3);
          projected[index].x = x;
          projected[index].y = y;
          const scaleX = .58 + .35 * (.5 + .5 * Math.sin(light * Math.PI * 2 + index));
          const scaleY = 1.12 - scaleX * .35;
          const star = starElements[index];
          star.style.left = `${x}%`;
          star.style.top = `${y}%`;
          star.style.opacity = String(.5 + .35 * (.5 + .5 * Math.cos(light * Math.PI * 2 + index * .7)));
          star.style.transform = `translate(-50%, -50%) rotate(${turn * 220 + index * 19}deg) scale(${scaleX}, ${scaleY})`;
        });
        const riderX = 15 + figure * 70;
        rider.setPosition({ x: riderX, y: 84, width: 30 });
        rider.setFrame(Math.min(11, Math.floor(figure * 12)));
        rider.setBlend(api.getLightAt(riderX, 70));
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

(() => {
  "use strict";
  const clamp = value => Math.max(0, Math.min(1, value));
  const smooth = value => {
    const x = clamp(value);
    return x * x * (3 - 2 * x);
  };
  let cleanUp = () => {};
  registerScene({
    act: 7,
    title: "Hardscape",
    length: "4:27",
    initialLightPosition: 0,
    initialFigurePosition: .12,
    description: "A changing paper skyline of seven enormous Piranesi monuments overlaps in three depth layers behind one clear horizon. The monuments rise from the ground and fold back below it as the sun makes a seamless circuit, black against the lemon sky at dawn and ink on cream in direct light. In the foreground a medieval Wheel of Fortune turns with the figure control. As it turns, four marble and bronze statues take their turns: Apollo Belvedere, Augustus of Prima Porta, the head of Athena and the head of Constantine. One tips over and sinks while the next rises.",
    credits: [
      "Etching: Giovanni Battista Piranesi, The Pyramid of Gaius Cestius, ca. 1756, The Metropolitan Museum of Art, 37.17.7, public domain.",
      "Etching: Giovanni Battista Piranesi, The Arch of Septimius Severus, ca. 1759, The Metropolitan Museum of Art, 37.45.3(63), public domain.",
      "Etching: Giovanni Battista Piranesi, The Colosseum, 1776, The Metropolitan Museum of Art, 59.570.426, public domain.",
      "Etching: Giovanni Battista Piranesi, The Arch of Titus, ca. 1760, The Metropolitan Museum of Art, 64.521.4, public domain.",
      "Etching: Giovanni Battista Piranesi, The Theatre of Marcellus, ca. 1757, The Metropolitan Museum of Art, 37.45.3(51), public domain.",
      "Photograph: Marie-Lan Nguyen (Jastrow), Apollo Belvedere, Vatican Museums, 2009. Wikimedia Commons, public domain.",
      "Photograph: anonymous, Augustus of Prima Porta, ca. 1860–1900. Rijksmuseum, RP-F-F01143-CK, CC0.",
      "Photograph: The Metropolitan Museum of Art, Marble head of Athena (the so-called Athena Medici), 2007.293, CC0.",
      "Photograph: Wilfredo Rodriguez, Head of Constantine I, Musei Capitolini. Wikimedia Commons, CC0.",
      "Wheel of Fortune, Carmina Burana manuscript, ca. 1220. Wikimedia Commons, public domain."
    ],
    mount(stage, api) {
      stage.innerHTML = `
        <svg class="scenery" viewBox="0 0 900 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="900" height="600" fill="#f4d91f"/>
          <path d="M0 336H900V600H0Z" fill="#f4d91f"/>
          <path d="M0 336H900" stroke="#11110f" stroke-width="9"/>
          <path d="M450 336 20 600M450 336 205 600M450 336 355 600M450 336 545 600M450 336 695 600M450 336 880 600" fill="none" stroke="#11110f" stroke-width="5"/>
          <path d="M0 392H900M0 465H900M0 558H900" fill="none" stroke="#11110f" stroke-width="6"/>
        </svg>
        <style>
          .act7-skyline { position: absolute; inset: 0 0 44%; overflow: hidden; pointer-events: none; }
          .act7-monument { position: absolute; bottom: 0; pointer-events: none; transition: transform 240ms ease; }
          .act7-sun { display: block; width: 100%; height: 100%; overflow: visible; }
        </style>
        <div class="act7-skyline" aria-hidden="true"></div>`;
      api.setLightAppearance({
        cone: { hidden: true },
        pool: { hidden: true },
        track: { hidden: true },
        lamp: {
          style: { width: "clamp(2.75rem, 8vw, 5rem)", height: "clamp(2.75rem, 8vw, 5rem)", overflow: "visible" },
          html: `<svg class="act7-sun" viewBox="0 0 100 100" aria-hidden="true">
            <g stroke="#11110f" stroke-width="5">
              <path d="M50 2V15M50 85V98M2 50H15M85 50H98M16 16 25 25M75 75 84 84M16 84 25 75M75 25 84 16"/>
            </g>
            <circle cx="50" cy="50" r="29" fill="#f4d91f" stroke="#11110f" stroke-width="5"/>
          </svg>`
        }
      });
      const definitions = [
        { name: "pyramid", width: 800, height: 645, x: 17, size: 40, phase: 0, layer: 2 },
        { name: "column", width: 149, height: 900, x: 47, size: 6.5, phase: 1 / 7, layer: 3 },
        { name: "arch-severus", width: 800, height: 552, x: 69, size: 34, phase: 2 / 7, layer: 1 },
        { name: "church", width: 593, height: 860, x: 88, size: 22, phase: 3 / 7, layer: 2 },
        { name: "colosseum", width: 900, height: 561, x: 25, size: 47, phase: 4 / 7, layer: 1 },
        { name: "arch-titus", width: 546, height: 800, x: 51, size: 22, phase: 5 / 7, layer: 3 },
        { name: "theatre-marcellus", width: 880, height: 607, x: 80, size: 43, phase: 6 / 7, layer: 2 }
      ];
      const skyline = stage.querySelector(".act7-skyline");
      const monuments = definitions.map(definition => {
        const slot = document.createElement("div");
        slot.className = "act7-monument";
        slot.dataset.monument = definition.name;
        slot.style.left = `${definition.x - definition.size / 2}%`;
        slot.style.width = `${definition.size}%`;
        slot.style.aspectRatio = `${definition.width} / ${definition.height}`;
        slot.style.zIndex = String(definition.layer);
        skyline.appendChild(slot);
        const image = { src: `assets/monuments/${definition.name}-shape.webp`, width: definition.width, height: definition.height };
        const placement = { parent: slot, x: 0, y: 100, width: 100, anchorX: 0, anchorY: 1 };
        const cream = api.createImage(image, placement);
        cream.photo.style.filter = "brightness(0) invert(1)";
        const black = api.createImage(image, placement);
        const ink = api.createImage(
          { src: `assets/monuments/${definition.name}-ink.webp`, width: definition.width, height: definition.height },
          placement
        );
        return { definition, slot, black, ink };
      });
      const statueDefs = [
        { name: "apollo-belvedere", label: "Apollo Belvedere", width: 549, height: 900, x: 18, w: 25, wNarrow: 30, side: -1 },
        { name: "augustus-prima-porta", label: "Augustus of Prima Porta", width: 473, height: 900, x: 82, w: 22, wNarrow: 26, side: 1 },
        { name: "athena-medici", label: "the head of Athena", width: 734, height: 800, x: 18, w: 25, wNarrow: 30, side: -1 },
        { name: "constantine-head", label: "the head of Constantine", width: 558, height: 900, x: 82, w: 24, wNarrow: 28, side: 1 }
      ];
      function makeSlot(width, aspect, bottom, zIndex, origin) {
        const slot = document.createElement("div");
        slot.style.cssText = `position:absolute;bottom:${bottom}%;width:${width}%;aspect-ratio:${aspect};z-index:${zIndex};pointer-events:none;transform-origin:${origin};`;
        stage.appendChild(slot);
        return slot;
      }
      const wheelSlot = makeSlot(60, "1 / 1", -12, 8, "50% 50%");
      const wheelImage = { src: "assets/statues/wheel-shape.webp", width: 900, height: 900 };
      const wheelPlacement = { parent: wheelSlot, x: 0, y: 100, width: 100, anchorX: 0, anchorY: 1 };
      const wheelCream = api.createImage(wheelImage, wheelPlacement);
      wheelCream.photo.style.filter = "brightness(0) invert(1)";
      const wheelBlack = api.createImage(wheelImage, wheelPlacement);
      const wheelInk = api.createImage({ src: "assets/statues/wheel-ink.webp", width: 900, height: 900 }, wheelPlacement);
      const statues = statueDefs.map((def, index) => {
        const slot = makeSlot(def.w, `${def.width} / ${def.height}`, 5, 10 + index, def.side < 0 ? "0% 100%" : "100% 100%");
        const sprite = api.createSprite(
          { src: `assets/statues/${def.name}-grey.webp`, columns: 1, rows: 1, frames: 1, width: def.width, height: def.height },
          { parent: slot, x: 0, y: 100, width: 100, anchorX: 0, anchorY: 1, blend: 0 }
        );
        return { def, slot, sprite };
      });
      const narrow = window.matchMedia("(max-width: 600px)");
      const sun = stage.parentElement.querySelector(".act7-sun");
      const lamp = stage.parentElement.querySelector("#lamp");
      function sunlight(x, position) {
        const sunX = 12 + position * 76;
        const elevation = Math.sin(position * Math.PI);
        const height = smooth((elevation - .16) / .58);
        const reach = smooth(1 - Math.abs(x - sunX) / 62);
        return smooth((height * reach - .08) / .84);
      }
      api.setLightSampler((x, y, position) => sunlight(x, position));
      api.setControls({
        light: {
          label: "Move the sun through one circuit", min: 0, max: 360, step: 1,
          ends: ["First dawn", "Next dawn"],
          valueText: position => `Sun at ${Math.round(position * 360)} degrees of 360; monuments rise and fold`
        },
        figure: {
          label: "Turn the wheel of fortune", min: 0, max: 100, step: 1,
          ends: ["I will reign", "Without a kingdom"],
          valueText: position => `Wheel turned ${Math.round(position * 270)} degrees; ${statueDefs[Math.round(position * 3)].label} stands`
        }
      });
      function draw() {
        const position = api.getLightPosition();
        lamp.style.top = `${39 - Math.sin(position * Math.PI) * 29}%`;
        sun.style.transform = `rotate(${position * 90}deg)`;
        monuments.forEach(({ definition, slot, black, ink }) => {
          const distance = Math.abs(((position - definition.phase + 1.5) % 1) - .5);
          const rise = smooth((.285 - distance) / .09);
          slot.style.transform = `translateY(${(1 - rise) * 100}%)`;
          const light = sunlight(definition.x, position);
          black.setOpacity(1 - light);
          ink.setOpacity(light);
        });
        const figure = api.getFigurePosition();
        const u = figure * 3;
        statues.forEach(({ def, slot, sprite }, index) => {
          const rise = index === 0 ? 1 : smooth((u - (index - .6)) / .5);
          const fall = index === statues.length - 1 ? 0 : smooth((u - (index + .6)) / .5);
          slot.style.transform = `translateY(${(1 - rise) * 105 + fall * 22}%) rotate(${def.side * fall * 80}deg)`;
          slot.style.opacity = String(1 - smooth((fall - .75) / .25));
          slot.style.visibility = rise < .002 || fall > .998 ? "hidden" : "visible";
          sprite.setBlend(api.getLightAt(def.x, 70));
        });
        wheelSlot.style.transform = `rotate(${figure * 270}deg)`;
        const wheelLight = api.getLightAt(50, 80);
        wheelBlack.setOpacity(1 - wheelLight);
        wheelInk.setOpacity(wheelLight);
      }
      function layout() {
        statues.forEach(({ def, slot }) => {
          const width = narrow.matches ? def.wNarrow : def.w;
          slot.style.width = `${width}%`;
          slot.style.left = `${def.x - width / 2}%`;
        });
        wheelSlot.style.width = narrow.matches ? "78%" : "60%";
        wheelSlot.style.left = narrow.matches ? "11%" : "20%";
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

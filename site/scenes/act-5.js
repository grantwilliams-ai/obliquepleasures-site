(() => {
  "use strict";
  const clamp = value => Math.max(0, Math.min(1, value));
  const smooth = value => {
    const x = clamp(value);
    return x * x * (3 - 2 * x);
  };
  let cleanUp = () => {};
  registerScene({
    act: 5,
    title: "Dystopian Custodian",
    length: "5:45",
    initialLightPosition: .34,
    initialFigurePosition: .12,
    description: "Piranesi's ornate church and triumphal arches stand almost invisible in a dark hall until the moving light crosses them and brings their etched stonework up in cream. The light also finds Loie Fuller dancing among the architecture with white wings of cloth spread; she is invisible outside the beam. A tiny outlined black paper custodian works on in the dark, sweeping a lasting trail of clean cream paper across the floor. At the far right, the last sweep uncovers a tiny paper crown.",
    credits: [
      "Etching: Giovanni Battista Piranesi, The Arch of Septimius Severus, ca. 1759, The Metropolitan Museum of Art, 37.45.3(63), public domain.",
      "Photograph: B. J. Falk, New York (photographer), [Dancer and actress Loie Fuller, full-length portrait, standing, facing front, with arms outstretched, in front of tree stump], [1896]. Library of Congress, Prints and Photographs Division, BIOG FILE - Fuller, Loie [item] [P&P]; LC-DIG-ds-14966. https://www.loc.gov/pictures/item/2022636284/ . Rights: No known restrictions on publication."
    ],
    mount(stage, api) {
      api.setStageOptions({ dark: true });
      stage.innerHTML = `
        <svg class="scenery" viewBox="0 0 900 600" preserveAspectRatio="none" aria-hidden="true">
          <rect width="900" height="600" fill="#11110f"/>
          <path id="act5-hall-light" fill="#fffaf0" opacity=".1"/>
          <path d="M0 0H108V426H0ZM792 0H900V426H792Z" fill="#11110f" stroke="#fffaf0" stroke-width="3" opacity=".28"/>
          <path d="M20 405V174Q20 96 86 96M880 405V174Q880 96 814 96" fill="none" stroke="#fffaf0" stroke-width="8" opacity=".2"/>
          <path d="M116 408V154Q116 62 208 62H692Q784 62 784 154V408" fill="none" stroke="#fffaf0" stroke-width="9" opacity=".16"/>
          <path d="M137 408V165Q137 85 217 85H683Q763 85 763 165V408" fill="none" stroke="#fffaf0" stroke-width="4" opacity=".18"/>
          <path d="M0 408H900V600H0Z" fill="#11110f"/>
          <path d="M0 408H900" stroke="#fffaf0" stroke-width="6" opacity=".22"/>
          <g fill="none" stroke="#fffaf0" stroke-width="4" opacity=".16">
            <path d="M450 408 60 600M450 408 270 600M450 408 630 600M450 408 840 600"/>
            <path d="M0 464H900M0 548H900"/>
          </g>
          <g fill="none" stroke="#fffaf0" stroke-width="5" stroke-linecap="round" opacity=".2">
            <path d="M39 493h24M101 563h31M188 449h19M251 526h28M352 477h20M489 566h34M575 452h25M681 515h30M791 474h22M840 574h25"/>
          </g>
          <path id="act5-floor-light" fill="#fffaf0" opacity=".22"/>
          <path id="act5-clean-floor" fill="#fffaf0"/>
        </svg>
        <style>
          .act5-architecture { width: auto !important; }
          .act5-arch-severus { aspect-ratio: 800 / 552 !important; }
          .act5-church { aspect-ratio: 593 / 860 !important; }
          .act5-worker, .act5-crown { position: absolute; pointer-events: none; }
          .act5-loie { width: auto !important; aspect-ratio: 789 / 700 !important; }
          .act5-worker { bottom: 6%; width: 20%; height: 27%; z-index: 6; overflow: visible; transform: translateX(-50%); filter: drop-shadow(0 0 1px #fffaf0); }
          .act5-crown { left: 84%; bottom: 7%; width: 9%; height: 11%; z-index: 5; overflow: visible; transform: translateX(-50%) rotate(-7deg); }
          .act5-lamp { display: block; width: 100%; height: 100%; overflow: visible; }
        </style>
        <svg class="act5-worker" viewBox="0 0 180 210" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
          <g fill="#11110f">
            <circle cx="75" cy="30" r="19"/>
            <path d="M57 51Q75 43 94 55L108 120 96 150H49L43 112Z"/>
            <path d="M52 139 73 139 65 197H43ZM79 139 99 139 113 197H91Z"/>
            <path d="M38 194H68V203H32Q29 198 38 194ZM94 194H119Q130 198 124 203H96Z"/>
          </g>
          <g class="act5-upper" fill="#11110f">
            <path d="M52 61Q40 67 38 88L48 127 62 123 55 91 67 76Z"/>
            <path d="M91 59Q105 61 116 79L134 107 123 117 101 91 88 79Z"/>
            <circle cx="55" cy="128" r="10"/>
            <circle cx="130" cy="112" r="10"/>
          </g>
          <g class="act5-broom" fill="#11110f">
            <path d="M126 105 133 103 154 184 147 186Z"/>
            <path d="M137 177 163 171 180 199 143 205 130 197Z"/>
            <path d="M140 184 176 179" fill="none" stroke="#f4d91f" stroke-width="3"/>
          </g>
        </svg>
        <svg class="act5-crown" viewBox="0 0 100 80" aria-hidden="true">
          <path d="M12 62 5 17 33 39 50 6 67 39 95 17 88 62Z" fill="#11110f"/>
          <path d="M18 55H82V70H18Z" fill="#11110f"/>
          <path d="M23 57H77V63H23Z" fill="#f4d91f"/>
          <circle cx="50" cy="43" r="6" fill="#f4d91f"/>
        </svg>`;
      api.setLightAppearance({
        cone: { hidden: true },
        pool: { hidden: true },
        lamp: {
          style: { top: ".45rem", width: "4.5rem", height: "4.5rem", overflow: "visible" },
          html: `<svg class="act5-lamp" viewBox="0 0 80 80" aria-hidden="true">
            <path d="M40 0V17" stroke="#11110f" stroke-width="4"/>
            <path d="M20 20H60L69 51H11Z" fill="#11110f"/>
            <path d="M15 51H65L59 60H21Z" fill="#fffaf0" stroke="#11110f" stroke-width="3"/>
            <path d="M27 62 12 79M53 62 68 79" stroke="#fffaf0" stroke-width="5"/>
          </svg>`
        }
      });
      const monuments = [];
      function monument(name, dimensions, x, ground, height, zIndex) {
        const placement = { x, y: ground, width: 30, height, zIndex, className: `act5-architecture act5-${name}` };
        const cream = api.createImage(
          { src: `assets/monuments/${name}-shape.webp`, ...dimensions },
          placement
        );
        cream.photo.style.filter = "brightness(0) invert(1)";
        const ink = api.createImage(
          { src: `assets/monuments/${name}-ink.webp`, ...dimensions },
          { ...placement, zIndex: zIndex + 1 }
        );
        monuments.push({ x, cream, ink });
      }
      monument("arch-severus", { width: 800, height: 552 }, 17, 70, 31, 1);
      monument("arch-severus", { width: 800, height: 552 }, 83, 70, 31, 1);
      monument("church", { width: 593, height: 860 }, 50, 70, 63, 3);
      const loie = api.createSprite(
        { src: "assets/round2/loie-fuller-grey.webp", columns: 1, rows: 1, frames: 1, width: 789, height: 700 },
        { x: 65, y: 70, width: 30, height: 44, zIndex: 3, className: "act5-loie", blend: 0, opacity: 0 }
      );
      const hallLight = stage.querySelector("#act5-hall-light");
      const floorLight = stage.querySelector("#act5-floor-light");
      const cleanFloor = stage.querySelector("#act5-clean-floor");
      const worker = stage.querySelector(".act5-worker");
      const upperBody = stage.querySelector(".act5-upper");
      const broom = stage.querySelector(".act5-broom");
      const crown = stage.querySelector(".act5-crown");
      let cleanedMin = 0;
      let cleanedMax = api.getFigurePosition();
      api.setControls({
        light: {
          label: "Sweep light across the dark hall", min: 0, max: 100, step: 1,
          ends: ["Hall left", "Hall right"],
          valueText: position => {
            const lampX = 12 + position * 76;
            return `Light at ${Math.round(position * 100)} percent across the hall; ${Math.abs(65 - lampX) < 24 ? "Loie Fuller's white cloth wings appear among the architecture" : "etched architecture appears in its path"}`;
          }
        },
        figure: {
          label: "Move the custodian and sweep the floor", min: 0, max: 100, step: 1,
          ends: ["Left wing", "Right wing"],
          valueText: position => `Custodian at ${Math.round(position * 100)} percent across the floor${position > .84 ? "; crown uncovered" : ""}`
        }
      });
      function draw() {
        const light = api.getLightPosition();
        const figure = api.getFigurePosition();
        cleanedMin = Math.min(cleanedMin, figure);
        cleanedMax = Math.max(cleanedMax, figure);
        const lampX = 12 + light * 76;
        const lightTop = lampX * 9;
        hallLight.setAttribute("d", `M${lightTop - 18} 0H${lightTop + 18}L${lightTop + 128} 408H${lightTop - 128}Z`);
        floorLight.setAttribute("d", `M${lightTop - 24} 410H${lightTop + 24}L${lightTop + 142} 600H${lightTop - 142}Z`);
        monuments.forEach(({ x, cream, ink }) => {
          const revealed = smooth(1 - Math.abs(x - lampX) / 30);
          cream.setOpacity(.03 + revealed * .97);
          ink.setOpacity(revealed);
        });
        const loieLight = smooth(1 - Math.abs(65 - lampX) / 24);
        loie.setBlend(loieLight);
        loie.setOpacity(loieLight);
        const left = 14 + cleanedMin * 72;
        const right = 14 + cleanedMax * 72;
        const topLeft = 450 + (left * 9 - 450) * .86;
        const topRight = 450 + (right * 9 - 450) * .86;
        cleanFloor.setAttribute("d", `M${topLeft} 410H${topRight}L${right * 9 + 38} 600H${left * 9 - 38}Z`);
        worker.style.left = `${14 + figure * 72}%`;
        upperBody.style.transform = `rotate(${Math.sin(figure * Math.PI * 6) * 5}deg)`;
        upperBody.style.transformOrigin = "78px 105px";
        broom.style.transform = `rotate(${Math.sin(figure * Math.PI * 8) * 16}deg)`;
        broom.style.transformOrigin = "128px 110px";
        crown.style.opacity = String(smooth((cleanedMax - .8) / .07));
      }
      const stopLight = api.onLightChange(draw);
      const stopFigure = api.onFigureChange(draw);
      draw();
      cleanUp = () => {
        stopLight();
        stopFigure();
      };
    },
    unmount() {
      cleanUp();
      cleanUp = () => {};
    }
  });
})();

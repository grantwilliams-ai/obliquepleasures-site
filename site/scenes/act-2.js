(() => {
  "use strict";
  let cleanUp = () => {};
  registerScene({
    act: 2,
    title: "Sensitive Material",
    length: "5:26",
    initialLightPosition: .5,
    initialFigurePosition: 0,
    description: "A peep show with three tall black paper screens across a bold concentric-square back wall. Three grey burlesque dancers change screens at seven parade stops. Every upper opening frames a feathered hat, face and shoulders; every lower opening frames stockinged legs and shoes. The dancers remain dim but recognisable on the yellow wall until the broad searching beam brings them and the concentric squares to full strength.",
    credits: [
      "Print: Courier Litho. Co., Buffalo, N.Y., [Three women in tights and feathers], c1899. Library of Congress, Prints and Photographs Division, POS - TH - BUR .U9, no. 1 (C size) [P&P]; LC-USZC4-8947. https://www.loc.gov/pictures/item/2014635678/ . Rights: No known restrictions on publication.",
      "Print: Courier Litho. Co., Buffalo, N.Y., [Women wearing brief costumes, holding veils, with feathers in her hair], c1899. Library of Congress, Prints and Photographs Division, POS - TH - BUR .U9, no. 4 (C size) [P&P]; LC-USZC4-10766. https://www.loc.gov/pictures/item/2014635681/ . Rights: No known restrictions on publication.",
      "Print: Courier Litho. Co., Buffalo, N.Y., [Woman wearing brief costume, blue tights, pink cape with feathers in her hair], c1899. Library of Congress, Prints and Photographs Division, POS - TH - BUR .U9, no. 5 (C size) [P&P]. https://www.loc.gov/pictures/item/2014635682/ . Rights: No known restrictions on publication."
    ],
    mount(stage, api) {
      stage.innerHTML = `
        <style>
          .act2-search-beam, .act2-slots, .act2-actor-beam {
            position: absolute;
            inset: 0;
            pointer-events: none;
          }
          .act2-search-beam { z-index: 1; background: #fffaf0; opacity: .58; }
          .act2-op-art {
            position: absolute;
            inset: 0;
            z-index: 1;
            width: 100%;
            height: 100%;
            pointer-events: none;
          }
          .act2-actor-beam { z-index: 3; }
          .act2-slots > :not(.act2-actor-beam) { filter: brightness(.3) contrast(1.15); }
          .act2-slots {
            z-index: 3;
            clip-path: polygon(
              0% 0%, 7.778% 10%, 30% 10%, 30% 45.833%, 7.778% 45.833%, 7.778% 10%, 0% 0%, 9.444% 53.333%, 28.333% 53.333%, 28.333% 86.667%, 9.444% 86.667%, 9.444% 53.333%, 0% 0%, 41.111% 10%, 61.111% 10%, 61.111% 45.833%, 41.111% 45.833%, 41.111% 10%, 0% 0%, 41.111% 53.333%, 61.111% 53.333%, 61.111% 86.667%, 41.111% 86.667%, 41.111% 53.333%, 0% 0%, 74.444% 10%, 93.333% 10%, 93.333% 45.833%, 74.444% 45.833%, 74.444% 10%, 0% 0%, 75% 53.333%, 92.778% 53.333%, 92.778% 86.667%, 75% 86.667%, 75% 53.333%, 0% 0%
            );
          }
          .act2-screens { z-index: 4; pointer-events: none; }
          .act2-searchlamp { display: block; width: 100%; height: 100%; overflow: visible; }
        </style>
        <svg class="scenery" viewBox="0 0 900 600" preserveAspectRatio="none" aria-hidden="true">
          <rect width="900" height="600" fill="#f4d91f"/>
          <path d="M0 526H900V600H0Z" fill="#fffaf0"/>
          <path d="M0 526H900" stroke="#11110f" stroke-width="8"/>
          <path d="M450 526 300 600M450 526 600 600M90 566H810" fill="none" stroke="#11110f" stroke-width="3" opacity=".3"/>
          <path d="M0 0H30V600H0ZM870 0H900V600H870Z" fill="#11110f"/>
        </svg>
        <div class="act2-search-beam" aria-hidden="true"></div>
        <svg class="act2-op-art" viewBox="0 0 900 600" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#11110f" fill-opacity=".34" fill-rule="evenodd" d="M100 55H800V545H100Z M155 110H745V490H155Z M210 165H690V435H210Z M265 220H635V380H265Z M320 275H580V325H320Z M375 288H525V312H375Z"/>
        </svg>
        <div class="act2-slots" aria-hidden="true"><div class="act2-actor-beam"></div></div>
        <svg class="scenery act2-screens" viewBox="0 0 900 600" preserveAspectRatio="none" aria-hidden="true">
          <g fill="#11110f" fill-rule="evenodd">
            <path d="M35 40H305V526H35Z M70 60H270V275H70Z M85 320H255V520H85Z"/>
            <path d="M335 40H585V526H335Z M370 60H550V275H370Z M370 320H550V520H370Z"/>
            <path d="M635 40H875V526H635Z M670 60H840V275H670Z M675 320H835V520H675Z"/>
          </g>
          <g fill="none" stroke="#fffaf0" stroke-width="4">
            <path d="M70 60H270V275H70ZM85 320H255V520H85Z"/>
            <path d="M370 60H550V275H370ZM370 320H550V520H370Z"/>
            <path d="M670 60H840V275H670ZM675 320H835V520H675Z"/>
          </g>
          <g fill="#11110f">
            <path d="M55 526H91V552H55ZM242 526H278V552H242Z"/>
            <path d="M348 526H384V552H348ZM526 526H562V552H526Z"/>
            <path d="M638 526H674V552H638ZM816 526H852V552H816Z"/>
            <path d="M154 18H180V40H154ZM443 18H469V40H443ZM734 18H760V40H734Z"/>
          </g>
          <path d="M305 48V518M585 48V518M875 48V518" stroke="#fffaf0" stroke-width="4" opacity=".32"/>
        </svg>`;
      api.setLightAppearance({
        cone: { hidden: true },
        pool: { hidden: true },
        track: { hidden: true },
        lamp: {
          style: { top: "4%", width: "3.75rem", height: "3.75rem", overflow: "visible" },
          html: `<svg class="act2-searchlamp" viewBox="0 0 70 70" aria-hidden="true">
            <path d="M18 13H52L60 47H10Z" fill="#11110f" stroke="#fffaf0" stroke-width="3"/>
            <ellipse cx="35" cy="47" rx="25" ry="9" fill="#fffaf0" stroke="#11110f" stroke-width="4"/>
            <ellipse cx="35" cy="47" rx="13" ry="4" fill="#f4d91f"/>
          </svg>`
        }
      });
      const searchBeam = stage.querySelector(".act2-search-beam");
      const slotsElement = stage.querySelector(".act2-slots");
      const actorBeam = stage.querySelector(".act2-actor-beam");
      const opArt = stage.querySelector(".act2-op-art");
      const slots = [
        { x: 18.9, halfWidth: 11.2, name: "the left hat and shoulders" },
        { x: 18.9, halfWidth: 11.2, name: "the left stockings and shoes" },
        { x: 51.1, halfWidth: 10.1, name: "the centre hat and shoulders" },
        { x: 51.1, halfWidth: 10.1, name: "the centre stockings and shoes" },
        { x: 83.9, halfWidth: 9.5, name: "the right hat and shoulders" },
        { x: 83.9, halfWidth: 9.5, name: "the right stockings and shoes" }
      ];
      const screens = [
        { x: 18.9, name: "left screen" },
        { x: 51.1, name: "centre screen" },
        { x: 83.9, name: "right screen" }
      ];
      const dancerData = [
        { src: "assets/round2/dancer-feathers-1-grey.webp", width: 207, height: 700, name: "feathered dancer" },
        { src: "assets/round2/dancer-veil-2-grey.webp", width: 285, height: 700, name: "veiled dancer" },
        { src: "assets/round2/dancer-cape-grey.webp", width: 357, height: 700, name: "caped dancer" }
      ];
      const prints = screens.map(screen => dancerData.map(data => {
        const placement = { x: screen.x, y: 88, width: data.width * .08, height: 84, zIndex: 2 };
        return {
          dim: api.createImage(data, { ...placement, parent: slotsElement }),
          bright: api.createImage(data, { ...placement, parent: actorBeam })
        };
      }));
      function beamAt(position) {
        return { centre: 12 + position * 76, halfWidth: 17 };
      }
      function foundDetails(position) {
        const beam = beamAt(position);
        return slots.filter(slot => Math.abs(slot.x - beam.centre) + slot.halfWidth <= beam.halfWidth).map(slot => slot.name);
      }
      function lineupAt(position) {
        const stop = Math.round(position * 6);
        return screens.map((screen, index) => `${screen.name}: ${dancerData[(index + stop) % dancerData.length].name}`).join("; ");
      }
      api.setLightSampler((x, y, position) => {
        const beam = beamAt(position);
        return Math.abs(x - beam.centre) <= beam.halfWidth ? 1 : 0;
      });
      api.setControls({
        light: {
          label: "Sweep the searching beam", min: 0, max: 100, step: 1,
          ends: ["House left", "House right"],
          valueText: position => {
            const found = foundDetails(position);
            return `Search beam at ${Math.round(position * 100)} percent; ${found.length ? `fully lights ${found.join(", ")}` : "no whole opening lit"}; the other dancers wait in shadow`;
          }
        },
        figure: {
          label: "Change the dancers at seven parade stops", min: 0, max: 6, step: 1,
          ends: ["Previous lineup", "Next lineup"],
          valueText: position => `Parade stop ${Math.round(position * 6) + 1} of 7; ${lineupAt(position)}`
        }
      });
      function draw() {
        const light = api.getLightPosition();
        const stop = Math.round(api.getFigurePosition() * 6);
        const beam = beamAt(light);
        const beamPolygon = `polygon(${beam.centre - beam.halfWidth}% 6%, ${beam.centre + beam.halfWidth}% 6%, ${beam.centre + beam.halfWidth}% 90%, ${beam.centre - beam.halfWidth}% 90%)`;
        searchBeam.style.clipPath = beamPolygon;
        actorBeam.style.clipPath = beamPolygon;
        opArt.style.clipPath = beamPolygon;
        prints.forEach((screenPrints, screenIndex) => {
          const selected = (screenIndex + stop) % dancerData.length;
          screenPrints.forEach((print, dancerIndex) => {
            const visible = dancerIndex === selected;
            print.dim.setHidden(!visible);
            print.bright.setHidden(!visible);
          });
        });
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

(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.AbcSoundIllustrations = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const drawings = Object.freeze({
    apple: '<path fill="#e85d5d" d="M120 68c-38-20-72 8-67 53 5 49 39 84 67 84s62-35 67-84c5-45-29-73-67-53Z"/><path fill="#61a85b" d="M122 67c15-31 45-27 57-16-20 16-39 20-57 16Z"/><path stroke="#714538" stroke-width="10" stroke-linecap="round" d="M119 70c-2-17 4-29 14-38"/>',
    ball: '<circle cx="120" cy="126" r="74" fill="#fff" stroke="#4a8fb5" stroke-width="8"/><path fill="#f4776f" d="m120 84 36 26-14 42H98l-14-42 36-26Z"/><path stroke="#f4bd4f" stroke-width="10" fill="none" d="M120 52v32M50 113l34-3m106 3-34-3M76 188l22-36m66 36-22-36"/>',
    cat: '<path fill="#e7a65b" d="m60 91 12-48 38 28c7-2 13-2 20 0l38-28 12 48c13 18 14 56-4 78-27 34-85 34-112 0-18-22-17-60-4-78Z"/><circle cx="92" cy="120" r="8" fill="#47332e"/><circle cx="148" cy="120" r="8" fill="#47332e"/><path stroke="#47332e" stroke-width="7" stroke-linecap="round" fill="none" d="m110 145 10 8 10-8m-10 8v11"/><path stroke="#fff3df" stroke-width="7" d="M72 143H38m38 17-32 9m124-26h34m-38 17 32 9"/>',
    dog: '<path fill="#c98b57" d="M66 83c-24 4-31 25-23 52 6 21 22 31 38 22 10 31 68 31 78 0 16 9 32-1 38-22 8-27 1-48-23-52-25-42-83-42-108 0Z"/><ellipse cx="120" cy="145" rx="23" ry="19" fill="#fff3df"/><circle cx="92" cy="119" r="8" fill="#47332e"/><circle cx="148" cy="119" r="8" fill="#47332e"/><circle cx="120" cy="140" r="8" fill="#47332e"/>',
    egg: '<ellipse cx="120" cy="132" rx="61" ry="79" fill="#fffdf8" stroke="#e2c994" stroke-width="8"/><ellipse cx="101" cy="105" rx="16" ry="24" fill="#fff" opacity=".75"/>',
    fish: '<path fill="#65c4e8" d="M50 126c34-48 94-50 129-10l35-30-5 45 5 43-36-26c-37 39-95 35-128-22Z"/><circle cx="93" cy="112" r="7" fill="#3b3b43"/><path stroke="#fff" stroke-width="7" stroke-linecap="round" d="M72 144c22 13 43 13 64 0"/>',
    goat: '<path fill="#fff4dc" d="M72 99c7-43 89-43 96 0l-9 68c-13 40-65 40-78 0l-9-68Z"/><path fill="none" stroke="#d5a15f" stroke-width="12" stroke-linecap="round" d="M79 94C48 77 53 42 73 39m88 55c31-17 26-52 6-55"/><circle cx="96" cy="124" r="7" fill="#46342d"/><circle cx="144" cy="124" r="7" fill="#46342d"/><path fill="#d5a15f" d="m120 198-21-41h42l-21 41Z"/>',
    hat: '<ellipse cx="120" cy="165" rx="92" ry="24" fill="#65c4e8"/><path fill="#3f91b2" d="M67 153 79 74c2-18 80-18 82 0l12 79H67Z"/><path fill="#f4776f" d="M72 126h96l4 27H68l4-27Z"/>',
    igloo: '<path fill="#dff5ff" stroke="#65c4e8" stroke-width="7" d="M38 178c3-75 38-122 88-122s85 47 88 122H38Z"/><path fill="none" stroke="#9dd7eb" stroke-width="5" d="M56 118h140M44 150h172M86 70l12 108m49-108-8 108"/><path fill="#4a7890" d="M92 178v-31c0-34 56-34 56 0v31H92Z"/>',
    juice: '<path fill="#fff" stroke="#65c4e8" stroke-width="7" d="m70 73 16 126h68l16-126H70Z"/><path fill="#f4a24f" d="m81 113 10 76h58l10-76H81Z"/><path stroke="#f4776f" stroke-width="9" stroke-linecap="round" d="m139 117 20-80"/><circle cx="112" cy="146" r="12" fill="#ffd86a"/>',
    kite: '<path fill="#f4776f" stroke="#c94f49" stroke-width="6" d="m120 35 62 70-62 58-62-58 62-70Z"/><path fill="#65c4e8" d="m120 35 62 70-62 1V35Z"/><path stroke="#6d4b40" stroke-width="5" fill="none" d="M120 163c8 30 36 18 25 48"/><path fill="#f4bd4f" d="m137 190 17-10 4 19-21-9Zm7 28 18-9 2 20-20-11Z"/>',
    lion: '<circle cx="120" cy="124" r="88" fill="#e39a43"/><circle cx="120" cy="126" r="60" fill="#f5c46a"/><circle cx="96" cy="116" r="8" fill="#49342d"/><circle cx="144" cy="116" r="8" fill="#49342d"/><ellipse cx="120" cy="145" rx="24" ry="18" fill="#fff2d8"/><path stroke="#49342d" stroke-width="7" stroke-linecap="round" d="m110 146 10 8 10-8"/>',
    moon: '<path fill="#f4bd4f" d="M171 174c-55 24-111-15-111-74 0-38 26-70 61-79-12 15-19 34-19 54 0 47 38 85 85 85-5 5-10 10-16 14Z"/><circle cx="160" cy="56" r="8" fill="#65c4e8"/><circle cx="190" cy="94" r="5" fill="#f4776f"/>',
    nest: '<path fill="none" stroke="#a86c3d" stroke-width="11" stroke-linecap="round" d="M45 137c33 8 117 8 150 0m-137 24c36 13 88 13 124 0m-105 23c28 11 58 11 86 0"/><ellipse cx="94" cy="123" rx="22" ry="31" fill="#dff5ff"/><ellipse cx="139" cy="119" rx="22" ry="34" fill="#fff3d4"/>',
    octopus: '<path fill="#b982d6" d="M67 119c0-46 23-75 53-75s53 29 53 75v41c0 31-23 38-36 17-8 28-29 28-37 0-13 21-36 14-36-17l3-41Z"/><circle cx="99" cy="110" r="8" fill="#382c40"/><circle cx="141" cy="110" r="8" fill="#382c40"/><path stroke="#fff" stroke-width="7" stroke-linecap="round" d="M103 139c11 9 23 9 34 0"/>',
    pig: '<circle cx="120" cy="124" r="72" fill="#f7a6b5"/><path fill="#f7a6b5" d="M65 84 42 55l8 50m125-21 23-29-8 50"/><ellipse cx="120" cy="149" rx="32" ry="24" fill="#ef8297"/><circle cx="96" cy="116" r="7" fill="#49342d"/><circle cx="144" cy="116" r="7" fill="#49342d"/><circle cx="109" cy="149" r="5" fill="#9e5260"/><circle cx="131" cy="149" r="5" fill="#9e5260"/>',
    queen: '<path fill="#f4bd4f" stroke="#d8952d" stroke-width="7" d="m48 77 40 36 32-70 32 70 40-36-14 91H62L48 77Z"/><circle cx="120" cy="43" r="10" fill="#65c4e8"/><circle cx="48" cy="77" r="10" fill="#f4776f"/><circle cx="192" cy="77" r="10" fill="#f4776f"/><rect x="61" y="168" width="118" height="24" rx="10" fill="#65c4e8"/>',
    rabbit: '<ellipse cx="91" cy="68" rx="25" ry="53" fill="#fff" stroke="#d9c5c0" stroke-width="7" transform="rotate(-10 91 68)"/><ellipse cx="149" cy="68" rx="25" ry="53" fill="#fff" stroke="#d9c5c0" stroke-width="7" transform="rotate(10 149 68)"/><circle cx="120" cy="137" r="62" fill="#fff" stroke="#d9c5c0" stroke-width="7"/><circle cx="97" cy="128" r="7" fill="#49342d"/><circle cx="143" cy="128" r="7" fill="#49342d"/><path fill="#f47791" d="m120 143 10 8-10 9-10-9 10-8Z"/>',
    sun: '<g stroke="#f4bd4f" stroke-width="12" stroke-linecap="round"><path d="M120 25v27m0 136v27M25 120h27m136 0h27M53 53l20 20m94 94 20 20M187 53l-20 20m-94 94-20 20"/></g><circle cx="120" cy="120" r="58" fill="#ffd65c"/><circle cx="98" cy="111" r="7" fill="#60462f"/><circle cx="142" cy="111" r="7" fill="#60462f"/><path fill="none" stroke="#60462f" stroke-width="7" stroke-linecap="round" d="M96 139c15 17 33 17 48 0"/>',
    tiger: '<circle cx="120" cy="126" r="73" fill="#ee9b45"/><path fill="#ee9b45" d="M68 85 48 48l45 23m79 14 20-37-45 23"/><path stroke="#543b32" stroke-width="9" stroke-linecap="round" d="M92 68l12 27m44-27-12 27m-62 13 24 9m68-9-24 9"/><circle cx="95" cy="126" r="7"/><circle cx="145" cy="126" r="7"/><ellipse cx="120" cy="151" rx="25" ry="18" fill="#fff0d1"/>',
    umbrella: '<path fill="#65c4e8" stroke="#2488af" stroke-width="7" d="M32 117c8-51 43-82 88-82s80 31 88 82c-20-13-40-13-59 0-20-13-39-13-58 0-20-13-40-13-59 0Z"/><path stroke="#6d4b40" stroke-width="9" stroke-linecap="round" fill="none" d="M120 38v125c0 42 49 42 49 4"/><path fill="#f4776f" d="M91 117c3-47 13-75 29-82 16 7 26 35 29 82-20-13-39-13-58 0Z"/>',
    van: '<path fill="#65c4e8" stroke="#2488af" stroke-width="7" d="M37 89h112l45 45v48H37V89Z"/><path fill="#dff5ff" d="M132 101h13l31 32h-44v-32Zm-75 0h60v32H57v-32Z"/><circle cx="76" cy="184" r="22" fill="#4a494d"/><circle cx="165" cy="184" r="22" fill="#4a494d"/><circle cx="76" cy="184" r="9" fill="#f4bd4f"/><circle cx="165" cy="184" r="9" fill="#f4bd4f"/>',
    whale: '<path fill="#65c4e8" d="M31 137c25-43 77-62 125-39 16 8 31 8 47-8-2 18-9 32-23 42 12 7 20 19 25 35-20-9-39-10-56-2-46 22-97 6-118-28Z"/><circle cx="83" cy="119" r="7" fill="#344c59"/><path fill="none" stroke="#65c4e8" stroke-width="8" stroke-linecap="round" d="M139 88c-8-26 2-42 18-53m-9 57c11-24 27-31 43-28"/>',
    'x-ray': '<rect x="48" y="32" width="144" height="176" rx="20" fill="#315b79" stroke="#65c4e8" stroke-width="8"/><g stroke="#e6fbff" stroke-width="10" stroke-linecap="round"><path d="M120 180v-75m0 5-27-33m27 33 1-54m0 54 25-40m-25 70-34-9m34 9 35-9"/><circle cx="120" cy="111" r="12" fill="#e6fbff" stroke="none"/></g>',
    yoyo: '<circle cx="112" cy="138" r="55" fill="#f4776f" stroke="#c94f49" stroke-width="8"/><circle cx="112" cy="138" r="19" fill="#f4bd4f"/><path fill="none" stroke="#4a6c7d" stroke-width="6" stroke-linecap="round" d="M112 83c3-38 34-57 58-39 24 18 10 54-17 43-16-7-17-28-4-42"/>',
    zebra: '<path fill="#fff" stroke="#494047" stroke-width="7" d="M71 91c8-48 90-48 98 0l-9 79c-16 39-64 39-80 0l-9-79Z"/><path fill="#494047" d="m78 77 27 14-30 13m85-27-27 14 30 13m-82 20 32 9-34 15m82-24-32 9 34 15m-66-94 11 43h24l11-43"/><circle cx="98" cy="122" r="7" fill="#302a2e"/><circle cx="142" cy="122" r="7" fill="#302a2e"/><ellipse cx="120" cy="161" rx="28" ry="19" fill="#d9c5c0"/>',
  });

  function escapeAttribute(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    })[character]);
  }

  function markup(key, alt) {
    if (!Object.prototype.hasOwnProperty.call(drawings, key)) return '';
    return `<svg class="word-illustration" viewBox="0 0 240 240" role="img" aria-label="${escapeAttribute(alt)}"><circle cx="120" cy="120" r="112" fill="#fff8ec"/>${drawings[key]}</svg>`;
  }

  return Object.freeze({ keys: Object.freeze(Object.keys(drawings)), markup });
});

const NOTE_NAMES = ["C", "C#", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B"];
const ENHARMONICS = {
  Db: "C#",
  "D#": "Eb",
  Gb: "F#",
  "G#": "Ab",
  "A#": "Bb",
  "E#": "F",
  "B#": "C",
  Cb: "B",
  Fb: "E"
};

const KEYS = [
  { label: "C major", root: "C" },
  { label: "G major", root: "G" },
  { label: "D major", root: "D" },
  { label: "A major", root: "A" },
  { label: "E major", root: "E" },
  { label: "F major", root: "F" },
  { label: "Bb major", root: "Bb" },
  { label: "A minor", root: "A" },
  { label: "E minor", root: "E" },
  { label: "D minor", root: "D" },
  { label: "G minor", root: "G" },
  { label: "C minor", root: "C" }
];

const PROGRESSIONS = [
  {
    name: "Pop anthem",
    pattern: ["I", "V", "vi", "IV"],
    description: "A bright pop progression that balances lift and resolution."
  },
  {
    name: "Singer-songwriter",
    pattern: ["vi", "IV", "I", "V"],
    description: "Starts with a wistful minor color before landing in a strong chorus shape."
  },
  {
    name: "Folk lift",
    pattern: ["I", "IV", "V", "I"],
    description: "Simple, open, and direct. Great for practicing clean chord changes."
  },
  {
    name: "50s doo-wop",
    pattern: ["I", "vi", "IV", "V"],
    description: "A classic loop for ballads, oldies, and early rock songs."
  },
  {
    name: "Jazz turnaround",
    pattern: ["ii", "V", "I", "vi"],
    description: "A compact progression for hearing tension resolve back home."
  },
  {
    name: "Bluesy loop",
    pattern: ["I", "bVII", "IV", "I"],
    description: "Borrowed-flat-seven motion gives this loop a rootsy rock feel."
  },
  {
    name: "Minor cinematic",
    pattern: ["i", "bVI", "bVII", "i"],
    description: "Dark, dramatic, and easy to loop for soundtrack-style practice."
  },
  {
    name: "Minor walk",
    pattern: ["i", "iv", "bVII", "bVI"],
    description: "A descending minor-color progression with a moody modal sound."
  }
];

const TOKEN_MAP = {
  I: { interval: 0, quality: "major" },
  i: { interval: 0, quality: "minor" },
  ii: { interval: 2, quality: "minor" },
  II: { interval: 2, quality: "major" },
  iii: { interval: 4, quality: "minor" },
  III: { interval: 3, quality: "major" },
  IV: { interval: 5, quality: "major" },
  iv: { interval: 5, quality: "minor" },
  V: { interval: 7, quality: "major" },
  v: { interval: 7, quality: "minor" },
  vi: { interval: 9, quality: "minor" },
  VI: { interval: 8, quality: "major" },
  "vii°": { interval: 11, quality: "dim" },
  bVI: { interval: 8, quality: "major" },
  bVII: { interval: 10, quality: "major" }
};

const QUALITY_INTERVALS = {
  major: [0, 4, 7],
  minor: [0, 3, 7],
  dim: [0, 3, 6]
};

const INSTRUMENTS = {
  guitar: {
    label: "Guitar",
    strings: ["E", "A", "D", "G", "B", "e"],
    description: "Standard tuning, shown low E to high e in diagrams and high e to low E in tablature.",
    shapes: {
      C: ["x", 3, 2, 0, 1, 0],
      "C#": ["x", 4, 6, 6, 6, 4],
      D: ["x", "x", 0, 2, 3, 2],
      Eb: ["x", 6, 8, 8, 8, 6],
      E: [0, 2, 2, 1, 0, 0],
      F: [1, 3, 3, 2, 1, 1],
      "F#": [2, 4, 4, 3, 2, 2],
      G: [3, 2, 0, 0, 0, 3],
      Ab: [4, 6, 6, 5, 4, 4],
      A: ["x", 0, 2, 2, 2, 0],
      Bb: ["x", 1, 3, 3, 3, 1],
      B: ["x", 2, 4, 4, 4, 2],
      Cm: ["x", 3, 5, 5, 4, 3],
      "C#m": ["x", 4, 6, 6, 5, 4],
      Dm: ["x", "x", 0, 2, 3, 1],
      Ebm: ["x", 6, 8, 8, 7, 6],
      Em: [0, 2, 2, 0, 0, 0],
      Fm: [1, 3, 3, 1, 1, 1],
      "F#m": [2, 4, 4, 2, 2, 2],
      Gm: [3, 5, 5, 3, 3, 3],
      Abm: [4, 6, 6, 4, 4, 4],
      Am: ["x", 0, 2, 2, 1, 0],
      Bbm: ["x", 1, 3, 3, 2, 1],
      Bm: ["x", 2, 4, 4, 3, 2]
    }
  },
  ukulele: {
    label: "Ukulele",
    strings: ["G", "C", "E", "A"],
    description: "Standard G-C-E-A tuning with compact chord shapes and ukulele-style tablature.",
    shapes: {
      C: [0, 0, 0, 3],
      "C#": [1, 1, 1, 4],
      D: [2, 2, 2, 0],
      Eb: [3, 3, 3, 1],
      E: [4, 4, 4, 2],
      F: [2, 0, 1, 0],
      "F#": [3, 1, 2, 1],
      G: [0, 2, 3, 2],
      Ab: [5, 3, 4, 3],
      A: [2, 1, 0, 0],
      Bb: [3, 2, 1, 1],
      B: [4, 3, 2, 2],
      Cm: [0, 3, 3, 3],
      "C#m": [1, 1, 0, 4],
      Dm: [2, 2, 1, 0],
      Ebm: [3, 3, 2, 1],
      Em: [0, 4, 3, 2],
      Fm: [1, 0, 1, 3],
      "F#m": [2, 1, 2, 0],
      Gm: [0, 2, 3, 1],
      Abm: [1, 3, 4, 2],
      Am: [2, 0, 0, 0],
      Bbm: [3, 1, 1, 1],
      Bm: [4, 2, 2, 2]
    }
  },
  piano: {
    label: "Piano",
    description: "Chord tones are highlighted across two octaves so you can choose comfortable left- or right-hand voicings."
  }
};

const state = {
  keyIndex: 0,
  progressionIndex: 0,
  instrument: "guitar"
};

const keySelect = document.querySelector("#keySelect");
const progressionSelect = document.querySelector("#progressionSelect");
const instrumentSelect = document.querySelector("#instrumentSelect");
const currentProgression = document.querySelector("#currentProgression");
const heroProgression = document.querySelector("#heroProgression");
const romanProgression = document.querySelector("#romanProgression");
const progressionDescription = document.querySelector("#progressionDescription");
const instrumentMeta = document.querySelector("#instrumentMeta");
const chordGrid = document.querySelector("#chordGrid");
const tabButtons = document.querySelectorAll(".tab-button");

function normalizeNote(note) {
  return ENHARMONICS[note] || note;
}

function noteIndex(note) {
  return NOTE_NAMES.indexOf(normalizeNote(note));
}

function transpose(root, semitones) {
  const start = noteIndex(root);
  return NOTE_NAMES[(start + semitones + 120) % NOTE_NAMES.length];
}

function chordSuffix(quality) {
  if (quality === "minor") {
    return "m";
  }
  if (quality === "dim") {
    return "dim";
  }
  return "";
}

function getChordName(root, quality) {
  return `${root}${chordSuffix(quality)}`;
}

function getProgressionChords() {
  const selectedKey = KEYS[state.keyIndex];
  const progression = PROGRESSIONS[state.progressionIndex];

  return progression.pattern.map((token) => {
    const definition = TOKEN_MAP[token];
    const root = transpose(selectedKey.root, definition.interval);
    const notes = QUALITY_INTERVALS[definition.quality].map((interval) => transpose(root, interval));

    return {
      token,
      root,
      notes,
      quality: definition.quality,
      name: getChordName(root, definition.quality)
    };
  });
}

function populateSelects() {
  keySelect.innerHTML = KEYS.map((key, index) => `<option value="${index}">${key.label}</option>`).join("");
  progressionSelect.innerHTML = PROGRESSIONS.map((progression, index) => {
    const roman = progression.pattern.join(" - ");
    return `<option value="${index}">${progression.name} (${roman})</option>`;
  }).join("");
}

function setActiveInstrument(instrument) {
  state.instrument = instrument;
  instrumentSelect.value = instrument;
  tabButtons.forEach((button) => {
    const isActive = button.dataset.instrument === instrument;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });
}

function render() {
  const progression = PROGRESSIONS[state.progressionIndex];
  const chords = getProgressionChords();
  const chordNames = chords.map((chord) => chord.name).join(" • ");

  currentProgression.textContent = chordNames;
  heroProgression.textContent = chordNames;
  romanProgression.textContent = progression.pattern.join(" - ");
  progressionDescription.textContent = progression.description;

  renderInstrument(chords);
}

function renderInstrument(chords) {
  const instrument = INSTRUMENTS[state.instrument];
  instrumentMeta.textContent = instrument.description;
  chordGrid.innerHTML = chords.map((chord) => {
    if (state.instrument === "piano") {
      return renderPianoCard(chord);
    }

    return renderFrettedCard(chord, instrument);
  }).join("");
}

function renderFrettedCard(chord, instrument) {
  const frets = instrument.shapes[chord.name];
  const shape = frets ? renderStringShape(instrument.strings, frets) : renderMissingShape();
  const tab = frets ? renderTab(instrument.strings, frets) : "No compact beginner shape available yet.";

  return `
    <article class="chord-card">
      ${renderChordTitle(chord)}
      ${shape}
      <pre class="tab-code" aria-label="${instrument.label} tab for ${chord.name}">${tab}</pre>
      ${renderNotePills(chord.notes)}
    </article>
  `;
}

function renderStringShape(strings, frets) {
  const numberedFrets = frets.filter((fret) => typeof fret === "number");
  const maxFret = Math.max(4, ...numberedFrets);

  return `
    <div class="shape" aria-label="Chord shape">
      ${strings.map((stringName, index) => {
        const fret = frets[index];
        const muted = fret === "x";
        const left = muted ? 0 : Math.min(82, Math.max(0, (Number(fret) / maxFret) * 78));
        const label = muted ? "x" : String(fret);

        return `
          <div class="string-row">
            <span class="string-name">${stringName}</span>
            <span class="fret-track">
              <span class="fret-value ${muted ? "muted" : ""}" style="margin-left: ${left}%">${label}</span>
            </span>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function renderMissingShape() {
  return `
    <div class="shape">
      <p class="instrument-meta">Try a movable barre shape for this chord, then match the chord tones below.</p>
    </div>
  `;
}

function renderTab(strings, frets) {
  return strings
    .map((stringName, index) => ({ stringName, fret: frets[index] }))
    .reverse()
    .map(({ stringName, fret }) => `${stringName.padStart(2, " ")}|--${fret}--|`)
    .join("\n");
}

function renderPianoCard(chord) {
  return `
    <article class="chord-card">
      ${renderChordTitle(chord)}
      ${renderNotePills(chord.notes)}
      ${renderPiano(chord.notes)}
    </article>
  `;
}

function renderChordTitle(chord) {
  return `
    <div class="chord-title">
      <h3>${chord.name}</h3>
      <span class="chord-degree">${chord.token}</span>
    </div>
  `;
}

function renderNotePills(notes) {
  return `
    <div class="notes" aria-label="Chord tones">
      ${notes.map((note) => `<span class="note-pill">${note}</span>`).join("")}
    </div>
  `;
}

function renderPiano(activeNotes) {
  const active = activeNotes.map(normalizeNote);
  const whiteKeys = ["C", "D", "E", "F", "G", "A", "B", "C", "D", "E", "F", "G", "A", "B"];
  const blackKeys = [
    { note: "C#", afterWhite: 0 },
    { note: "Eb", afterWhite: 1 },
    { note: "F#", afterWhite: 3 },
    { note: "Ab", afterWhite: 4 },
    { note: "Bb", afterWhite: 5 },
    { note: "C#", afterWhite: 7 },
    { note: "Eb", afterWhite: 8 },
    { note: "F#", afterWhite: 10 },
    { note: "Ab", afterWhite: 11 },
    { note: "Bb", afterWhite: 12 }
  ];

  return `
    <div class="piano" aria-label="Piano keys">
      ${whiteKeys.map((note) => {
        const isActive = active.includes(normalizeNote(note));
        return `<span class="white-key ${isActive ? "active" : ""}">${note}</span>`;
      }).join("")}
      ${blackKeys.map((key) => {
        const left = ((key.afterWhite + 0.68) / 14) * 100;
        const isActive = active.includes(normalizeNote(key.note));
        return `<span class="black-key ${isActive ? "active" : ""}" style="left: ${left}%">${key.note}</span>`;
      }).join("")}
    </div>
  `;
}

keySelect.addEventListener("change", (event) => {
  state.keyIndex = Number(event.target.value);
  render();
});

progressionSelect.addEventListener("change", (event) => {
  state.progressionIndex = Number(event.target.value);
  render();
});

instrumentSelect.addEventListener("change", (event) => {
  setActiveInstrument(event.target.value);
  render();
});

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setActiveInstrument(button.dataset.instrument);
    render();
  });
});

populateSelects();
setActiveInstrument(state.instrument);
render();

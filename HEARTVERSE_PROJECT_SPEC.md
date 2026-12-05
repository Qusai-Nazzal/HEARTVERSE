# HEARTVERSE — Project Specification & Implementation Roadmap

> **Project:** HEARTVERSE — A Journey Through the Human Heart  
> **Tagline:** Explore. Understand. Experiment.  
> **Arabic tagline:** جرّب. افهم. استكشف.  
> **Audience:** School-level educational project  
> **Primary language:** Arabic, with English scientific terms alongside Arabic  
> **Deliverable:** A complete, responsive, deployable interactive website — not a static mockup  
> **Primary stack:** HTML, CSS, JavaScript, Three.js / WebGL, Chart.js (or equivalent)

---

## 1. Mission and product vision

Build HEARTVERSE as an interactive virtual heart laboratory. The learner should be able to:

- Explore the heart's external and internal anatomy using rotatable 3D models.
- Understand the cardiac cycle by watching chamber motion, valve states, and blood flow.
- Follow a red blood cell through pulmonary and systemic circulation.
- Explore the cardiac electrical conduction system and ECG.
- Change physiological variables in a virtual laboratory and see calculated results and charts update immediately.
- Listen to educational heart-sound examples and relate S1/S2 to valve events.
- Compare selected heart conditions with normal anatomy and flow.
- Test their knowledge through interactive challenges.
- Understand how electrical, mechanical, hemodynamic, and acoustic events combine into one heartbeat.

This is a school project, so prioritize **scientific clarity, reliability, accessibility, and a polished experience** over unnecessary production infrastructure. Do not build a backend, authentication system, database, admin panel, or complex deployment pipeline unless a later requirement genuinely needs one.

### Non-negotiable product rules

1. This must be a working website. No dead buttons, fake controls, decorative controls pretending to work, or unfinished pages presented as complete.
2. Use actual interactive 3D scenes wherever the specification asks for rotatable 3D models. A static image is not an acceptable substitute for those scenes.
3. If a scientifically accurate 3D asset cannot be sourced or built, clearly label the affected scene as a simplified educational model and document the limitation. Do not imply that a primitive approximation is anatomically exact.
4. All scientific content must be consistent with the facts and event order in this specification. Do not invent medical values, diagnoses, or physiological relationships.
5. Clearly label simulated values, sounds, and models as educational. Nothing on the site is a diagnostic or clinical tool.
6. The entire site must share one visual design system and one navigation system.
7. Build in small, testable phases. Keep the project runnable after every phase.

---

## 2. Scope and site map

Build the following pages/routes. Use a shared header, footer, design tokens, and reusable components.

| Route | Page | Main purpose |
|---|---|---|
| `/` | Home | Introduce HEARTVERSE and guide users into the learning journey |
| `/explore` | Explore the Heart | Interactive 3D anatomy and clickable structures |
| `/cardiac-cycle` | The Living Heart | Animated 3D cardiac-cycle simulation |
| `/blood-cell-journey` | Follow a Red Blood Cell | Interactive journey through pulmonary and systemic circulation |
| `/electrical-heart` | The Electrical Heart | Conduction system, signal propagation, and ECG |
| `/cardiolab` | CardioLab | Four interactive physiology experiments |
| `/heart-sounds` | Heart Sounds | S1/S2 sound library, waveforms, and valve timing |
| `/heart-conditions` | Heart Conditions | Educational comparisons of five heart conditions |
| `/challenge` | Heart Challenge | Interactive quizzes, scoring, levels, and badges |
| `/one-heartbeat` | One Heartbeat, Many Systems | Synchronized view of electrical, mechanical, hemodynamic, and acoustic events |
| `/references` | Scientific References | List sources used for scientific content and assets |

A page may be implemented as a route or as a clearly addressable section if the chosen lightweight routing approach requires it. Every page must still have a unique URL or working in-page navigation target.

### Shared navigation

- Home
- Explore the Heart
- Cardiac Cycle
- Red Blood Cell Journey
- Electrical Heart
- CardioLab
- Heart Sounds
- Heart Conditions
- Heart Challenge
- One Heartbeat
- References

On desktop, use a compact horizontal navigation or a clean dropdown/mega-menu if needed. On mobile, use an accessible menu button and a collapsible navigation panel. Indicate the active page.

---

## 3. Technology and architecture

### Recommended implementation

Use a lightweight frontend-only application:

- **Vite** for local development and production builds.
- **HTML** for semantic page structure.
- **CSS** (plain CSS or organized CSS modules) for responsive styling and design tokens.
- **Vanilla JavaScript ES modules** for application logic.
- **Three.js** for actual WebGL 3D scenes, model loading, animation, raycasting, and camera controls.
- **OrbitControls** for rotate, pan, and zoom.
- **Chart.js** for interactive charts where appropriate.
- **Web Audio API / HTMLAudioElement** for playback and waveform visualization.
- **GLTF/GLB** as the preferred 3D model format.

Do not introduce React, a backend, a database, or a large state-management framework unless there is a clear implementation reason. Keep the stack understandable and maintainable for a school project.

### Suggested folder structure

```text
heartverse/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   ├── models/
│   │   ├── heart-external.glb
│   │   ├── heart-cutaway.glb
│   │   ├── red-blood-cell.glb
│   │   ├── conduction-system.glb
│   │   ├── cardiac-muscle-cell.glb
│   │   ├── blood-vessel.glb
│   │   └── valve-comparisons/
│   ├── audio/
│   │   ├── s1-educational.*
│   │   ├── s2-educational.*
│   │   └── murmur-educational.*
│   ├── textures/
│   └── icons/
├── src/
│   ├── main.js
│   ├── app/
│   │   ├── router.js
│   │   ├── navigation.js
│   │   └── page-loader.js
│   ├── styles/
│   │   ├── tokens.css
│   │   ├── global.css
│   │   ├── layout.css
│   │   ├── components.css
│   │   └── pages/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Footer.js
│   │   ├── PageIntro.js
│   │   ├── InfoPanel.js
│   │   ├── ModelViewer.js
│   │   ├── SimulationControls.js
│   │   ├── Timeline.js
│   │   ├── ChartPanel.js
│   │   └── AudioPlayer.js
│   ├── data/
│   │   ├── anatomy.js
│   │   ├── cardiacCycle.js
│   │   ├── bloodJourney.js
│   │   ├── conductionSystem.js
│   │   ├── heartConditions.js
│   │   ├── quizQuestions.js
│   │   └── references.js
│   ├── scenes/
│   │   ├── createRenderer.js
│   │   ├── loadModel.js
│   │   ├── anatomyScene.js
│   │   ├── cardiacCycleScene.js
│   │   ├── bloodJourneyScene.js
│   │   ├── conductionScene.js
│   │   ├── vesselScene.js
│   │   └── sceneUtils.js
│   ├── simulations/
│   │   ├── cardiacCycle.js
│   │   ├── bloodJourney.js
│   │   ├── electricalSignal.js
│   │   ├── heartRate.js
│   │   ├── cardiacOutput.js
│   │   ├── flowResistance.js
│   │   └── synchronizedHeartbeat.js
│   ├── pages/
│   │   ├── home.js
│   │   ├── explore.js
│   │   ├── cardiac-cycle.js
│   │   ├── blood-cell-journey.js
│   │   ├── electrical-heart.js
│   │   ├── cardiolab.js
│   │   ├── heart-sounds.js
│   │   ├── heart-conditions.js
│   │   ├── challenge.js
│   │   ├── one-heartbeat.js
│   │   └── references.js
│   └── utils/
│       ├── math.js
│       ├── dom.js
│       ├── accessibility.js
│       └── performance.js
└── README.md
```

This is a suggested structure, not a requirement to create empty files for every item immediately. Create files when their implementation phase begins. Keep modules focused and avoid giant page files.

### Architecture rules

- Keep scientific content in data modules, not duplicated throughout UI code.
- Keep simulation calculations separate from rendering and DOM updates.
- Keep each Three.js scene independently mountable and disposable.
- Dispose of geometries, materials, textures, renderers, event listeners, and animation loops when leaving a page.
- Use shared controls where behavior is the same, but do not force unrelated simulations into one complicated abstraction.
- Use named constants for scientific values and simulation settings.
- Avoid magic numbers in simulation logic.
- Do not use `setInterval` for frame animation. Use `requestAnimationFrame` and delta time.
- Pause animation when the page is hidden or the scene is off-screen where practical.
- Handle missing WebGL support and model-loading errors with a clear fallback message. Do not silently replace required 3D with a still image.
- Lazy-load heavy 3D models and audio files when their page or section is opened.
- Use compressed GLB assets and reasonable texture sizes.
- Provide loading indicators and a retry action for failed model loads.

---

## 4. Visual design system

### Art direction

The visual identity must feel like a calm, premium, modern medical learning laboratory. Use **soft powder blue**, not a dark navy/black overall theme.

Suggested tokens (adjust carefully during visual implementation):

```css
:root {
  --color-page: #EAF4FA;
  --color-surface: #F8FCFF;
  --color-surface-blue: #DCEEF8;
  --color-glass: rgba(255, 255, 255, 0.72);
  --color-text: #17324A;
  --color-muted: #60798D;
  --color-border: rgba(70, 120, 155, 0.18);
  --color-oxygen-rich: #E45D68;
  --color-oxygen-low: #397DB8;
  --color-electrical: #42C8E8;
  --color-accent: #4D91B8;
  --shadow-soft: 0 16px 42px rgba(43, 91, 125, 0.10);
}
```

### Design requirements

- Use a pale blue page background, white/icy-blue surfaces, navy-blue text, coral red for oxygen-rich blood, medium blue for less oxygenated blood, and cyan for electrical activity.
- Use restrained glassmorphism on selected cards and panels. Keep text contrast high.
- Use soft shadows, subtle gradients, generous whitespace, rounded corners, and consistent spacing.
- Use one coherent 3D render style across all scenes: soft medical studio lighting, subtle shadows, consistent material quality, and a pale blue environment.
- Do not mix cartoon anatomy, photorealistic anatomy, flat clip-art, and unrelated stock illustrations.
- Use a readable Arabic font with correct RTL shaping. English scientific terms should remain legible and correctly ordered.
- Use `dir="rtl"` for Arabic content and handle mixed Arabic/English labels deliberately.
- Use consistent card, button, tab, tooltip, modal, slider, and control styles.
- Provide visible hover, focus, active, disabled, and loading states.
- Avoid visual clutter, oversized paragraphs, and excessive animation.
- Respect `prefers-reduced-motion`.

### Shared page layout

Each learning page should generally include:

1. Breadcrumb or section label.
2. Page title in Arabic with English name.
3. Short introduction.
4. Main interactive area (3D scene, simulation, chart, or audio).
5. Contextual explanation panel.
6. Controls relevant to that experience.
7. “Continue learning” links to related pages.
8. Optional “Learn more” expandable details for advanced information.

---

## 5. Global components and behaviors

Implement these shared components before building all pages:

### Header and navigation
- Responsive navigation.
- Active page indication.
- Mobile menu open/close behavior.
- Keyboard accessible.
- Logo returns to Home.

### Footer
- HEARTVERSE branding.
- Short educational disclaimer.
- Links to all major pages and References.

### 3D Model Viewer
- Real Three.js canvas, not an image.
- Rotate 360° using pointer/touch.
- Zoom in/out and pan where appropriate.
- Reset camera button.
- Optional auto-rotate toggle.
- Optional part-selection mode.
- Loading, error, and unsupported-WebGL states.
- Mobile-friendly touch controls.
- Clear instruction hint: drag to rotate, scroll/pinch to zoom.

### Information panel
- Arabic and English structure name.
- Short function description.
- Location / connected structures.
- Blood-flow context where relevant.
- Related learning link.
- Close/collapse behavior on small screens.

### Simulation controls
- Play/Pause.
- Restart.
- Timeline or phase selector.
- Speed selector.
- Current phase label.
- All controls must change the actual simulation state.

### Accessibility
- Semantic buttons and headings.
- Keyboard operation for navigation, tabs, quiz answers, and controls.
- Visible focus styles.
- Accessible names for icon-only buttons.
- Do not rely on color alone to communicate blood oxygenation or open/closed states.
- Provide text labels and legends.
- Ensure adequate contrast and responsive text sizing.

---

# 6. Page-by-page requirements and implementation tasks

## Page 1 — Home (`/`)

### Purpose
Create a memorable first impression and make it obvious that this is an interactive heart-learning experience.

### Hero section
- HEARTVERSE wordmark.
- Subtitle: “A Journey Through the Human Heart”.
- Arabic headline: “اكتشف. تعلّم. جرّب.”
- Short description explaining the interactive journey.
- Primary CTA: **ابدأ رحلتك — Start Your Journey**. It must navigate to Explore the Heart or the learning journey overview.
- Secondary CTA: Explore the sections.
- Main visual: a real rotatable 3D anatomical heart model, softly lit in coral red and blue.
- Add subtle ECG-inspired background detail only if it does not distract.
- The heart may have a subtle idle animation, but it must not be a simple scale-up/scale-down image effect.

### Home sections
- A short “What you will explore” introduction.
- Featured section cards for Anatomy, Cardiac Cycle, Blood Journey, Electrical Heart, CardioLab, Heart Sounds, Conditions, Challenge, and One Heartbeat.
- A visual “One heartbeat, many systems” teaser.
- A clear educational disclaimer.
- Footer.

### Tasks
- [ ] Build responsive hero layout.
- [ ] Load and display the external heart GLB in Three.js.
- [ ] Add drag-to-rotate and reset-view controls.
- [ ] Add CTA navigation.
- [ ] Build section cards with real working links.
- [ ] Add responsive mobile navigation.
- [ ] Verify Arabic typography and RTL layout.

### Acceptance criteria
- The hero model is a working 3D scene.
- CTA and all section cards navigate correctly.
- No button is decorative or dead.
- The page works on mobile and desktop.

---

## Page 2 — Explore the Heart (`/explore`)

### Purpose
Teach the anatomy of the human heart through a rotatable, selectable 3D model.

### Main 3D model
Use an anatomically appropriate cutaway/open-heart GLB model that exposes the four chambers and valves. The model must be rotatable 360° and zoomable.

### Selectable structures

1. Right Atrium — الأذين الأيمن
2. Left Atrium — الأذين الأيسر
3. Right Ventricle — البطين الأيمن
4. Left Ventricle — البطين الأيسر
5. Tricuspid Valve — الصمام ثلاثي الشرفات
6. Mitral Valve — الصمام التاجي
7. Pulmonary Valve — الصمام الرئوي
8. Aortic Valve — الصمام الأبهري
9. Aorta — الشريان الأبهر
10. Pulmonary Artery — الشريان الرئوي
11. Pulmonary Veins — الأوردة الرئوية
12. Superior and Inferior Vena Cava — الوريدان الأجوفان العلوي والسفلي
13. Interatrial and Interventricular Septa — الحاجزان بين الأذينين والبطينين
14. Myocardium — عضلة القلب

### Interaction
- Use Three.js raycasting or named GLB mesh selection.
- On selecting a structure, highlight it with a subtle emissive outline/tint.
- Open an information panel with Arabic and English names, function, position, and blood-flow relationship.
- Provide a “Show this in the cardiac cycle” link where relevant.
- Provide a “Follow the blood from here” link where relevant.
- Allow the user to clear selection.
- Provide reset camera and auto-rotate controls.

### Heart wall layers
Provide a separate layer-exploration mode:
- Pericardium — التامور
- Myocardium — عضلة القلب
- Endocardium — الشغاف

Each layer must be independently shown/hidden if the model asset supports it. Explain its role. If separate meshes are unavailable, use a dedicated layered educational model rather than pretending arbitrary parts of the heart can be hidden accurately.

### Tasks
- [ ] Integrate a cutaway heart GLB with meaningful mesh names.
- [ ] Create a mapping from mesh names/IDs to anatomy data.
- [ ] Implement selection, highlighting, and information panel.
- [ ] Implement camera controls and reset.
- [ ] Implement layer visibility controls using separate model meshes.
- [ ] Add cross-links to cardiac cycle and blood journey.
- [ ] Test selection on desktop and touch devices.

### Acceptance criteria
- User can rotate and zoom the model.
- At least all listed structures have accessible information.
- Where the GLB supports selectable meshes, clicking the model selects the correct structure.
- If any structure is not individually selectable because of asset limitations, provide a clearly labeled anatomy list selection; do not misidentify a mesh.
- Layer controls genuinely show/hide the corresponding model layers.

---

## Page 3 — The Living Heart / Cardiac Cycle (`/cardiac-cycle`)

### Purpose
Show the cardiac cycle as a coordinated physiological sequence using a 3D heart, chamber motion, valve states, and directional blood flow.

### Four teaching phases

#### 1. Complete Cardiac Diastole — الانبساط العام
- Atria and ventricles are relaxed.
- Blood returns from the veins to the atria.
- Most blood flows passively into the ventricles.
- Mitral and tricuspid valves are open.
- Aortic and pulmonary valves are closed.

#### 2. Atrial Systole — الانقباض الأذيني
- Both atria contract.
- Remaining blood is pushed into the ventricles.
- Mitral and tricuspid valves remain open.

#### 3. Ventricular Systole — الانقباض البطيني
- Ventricles begin contracting and their pressure rises.
- Mitral and tricuspid valves close to prevent backflow into the atria.
- When ventricular pressure exceeds pressure in the connected arteries, the pulmonary and aortic valves open.
- Blood is ejected into the pulmonary artery and aorta.

#### 4. Ventricular Diastole — الانبساط البطيني
- Ventricles relax and pressure falls.
- Aortic and pulmonary valves close to prevent arterial backflow.
- When ventricular pressure falls below atrial pressure, the AV valves open and ventricular filling begins again.

### 3D animation requirements
- Use a 3D heart model with separate chamber/valve meshes or a suitable rig.
- Animate chamber contraction/relaxation and valve opening/closing as distinct motions.
- Animate blood-flow particles and directional arrows through the correct path.
- Clearly distinguish contracting and relaxed chambers.
- Clearly label open and closed valves.
- Do not simulate the entire heart by scaling one static heart mesh larger and smaller.
- If a full anatomical rig is not available, use a transparent, clearly explained educational approximation with independently animated chamber and valve components. Document the limitation.

### Controls
- Play/Pause.
- Restart cycle.
- Timeline/phase scrubber.
- Speed control (for example 0.5×, 1×, 1.5×, 2×).
- Current phase name.
- Phase-specific scientific explanation.
- Valve-state legend.
- Chamber-state legend.
- Blood-flow direction indicators.

### Tasks
- [ ] Build a deterministic four-phase simulation state machine.
- [ ] Define phase duration weights as educational visualization settings, not clinical constants.
- [ ] Synchronize chamber, valve, particle, arrow, and text states.
- [ ] Implement play/pause/restart/scrubber/speed.
- [ ] Make scrubbing update all visuals and explanation immediately.
- [ ] Add pause/resume behavior when tab is hidden.
- [ ] Test repeated cycles and phase transitions.

### Acceptance criteria
- Every phase has correct valve states and a clear explanation.
- Timeline scrubbing selects the requested phase.
- Speed changes affect the simulation rate.
- Restart returns all model and UI states to the initial phase.
- Blood particles follow the appropriate route for the selected phase.
- Animation does not consist only of global heart scaling.

---

## Page 4 — Follow a Red Blood Cell (`/blood-cell-journey`)

### Purpose
Let the learner follow a red blood cell through pulmonary and systemic circulation.

### 3D cell
- Show a true 3D red blood cell with its biconcave disc shape.
- Allow rotation and zoom for close inspection.
- Place it in a transparent vessel environment.
- Explain the biconcave shape at a student-friendly level.

### Journey order

The route must follow this exact order:

1. Body tissues — أنسجة الجسم
2. Superior and inferior vena cava — الوريدان الأجوفان العلوي والسفلي
3. Right atrium — الأذين الأيمن
4. Tricuspid valve — الصمام ثلاثي الشرفات
5. Right ventricle — البطين الأيمن
6. Pulmonary valve — الصمام الرئوي
7. Pulmonary artery — الشريان الرئوي
8. Lung capillaries — الشعيرات الدموية في الرئتين
9. Pulmonary veins — الأوردة الرئوية
10. Left atrium — الأذين الأيسر
11. Mitral valve — الصمام التاجي
12. Left ventricle — البطين الأيسر
13. Aortic valve — الصمام الأبهري
14. Aorta — الشريان الأبهر
15. Return to body tissues — العودة إلى أنسجة الجسم

### Gas exchange
At the lung capillaries:
- Oxygen diffuses from the alveoli into the blood.
- Carbon dioxide diffuses from the blood into the alveoli and leaves during exhalation.

At body tissues:
- Oxygen diffuses from blood into cells.
- Carbon dioxide moves from cells into the blood.

Use red for oxygen-rich blood and blue for blood with lower oxygen saturation as an educational convention. Display this note prominently:

> اللون الأزرق اصطلاح تعليمي لتمييز الدم الأقل تشبعًا بالأكسجين؛ فالدم البشري ليس أزرق في الحقيقة.

### Interaction
- Play/pause journey.
- Restart journey.
- Speed control.
- Stop at each station.
- Next/previous station controls.
- Station name and explanation update on arrival.
- Direction arrows and moving particles.
- A magnified lung gas-exchange view.
- A clear legend for oxygen-rich and less-oxygenated blood.
- Camera rotation and zoom.

### Tasks
- [ ] Create a 3D red blood cell model.
- [ ] Build a route with 15 ordered stations.
- [ ] Implement station-based playback and scrubbing.
- [ ] Synchronize particle position, arrows, station label, and explanation.
- [ ] Animate oxygen/CO2 exchange at lungs and tissues.
- [ ] Implement magnified gas-exchange view.
- [ ] Add the blue-color scientific note.
- [ ] Test the route order against this specification.

### Acceptance criteria
- The route order is exactly as listed.
- Users can pause at every station.
- Information updates for the current station.
- The lung exchange scene shows oxygen entering blood and carbon dioxide leaving blood.
- The tissue exchange scene shows oxygen leaving blood and carbon dioxide entering blood.
- The red/blue legend and scientific note are visible.

---

## Page 5 — The Electrical Heart (`/electrical-heart`)

### Purpose
Explain how the cardiac electrical signal starts, travels through the conduction system, and leads to mechanical contraction.

### 3D conduction system

Show and label:
- Sinoatrial node (SA Node) — العقدة الجيبية الأذينية
- Atrioventricular node (AV Node) — العقدة الأذينية البطينية
- Bundle of His — حزمة هِس
- Right and left bundle branches — فرعا الحزمة الأيمن والأيسر
- Purkinje fibers — ألياف بوركنجي

Use cyan/blue glowing signal paths within a rotatable 3D heart. The model should communicate the conduction route without implying that the signal is a literal visible beam in the body.

### Scientific sequence
1. The SA node is the natural pacemaker and generates an electrical impulse automatically.
2. The impulse spreads across the atria, causing atrial depolarization and atrial contraction.
3. The signal reaches the AV node, where a short delay allows the ventricles to complete filling.
4. The signal travels through the Bundle of His, bundle branches, and Purkinje fibers.
5. Ventricular depolarization spreads and ventricular contraction follows.

### Interaction
- Click each conduction structure to show its function.
- Play/pause signal propagation.
- Restart signal.
- Speed control.
- Rotate and zoom the 3D model.
- Show the relationship between signal propagation and mechanical response.
- Use a clear highlight for the currently active conduction structure.

### ECG section
Display an animated ECG trace with selectable waveform regions:

- **P wave:** atrial depolarization.
- **QRS complex:** ventricular depolarization.
- **T wave:** ventricular repolarization.

Include this scientific clarification:

> تحدث إعادة الاستقطاب الأذيني أيضًا، لكنها لا تظهر عادة كموجة مستقلة لأنها تتداخل زمنيًا مع مركب QRS.

Clicking P, QRS, or T should show the meaning and relationship to the electrical activity. Do not imply that ECG directly measures mechanical contraction.

### Tasks
- [ ] Integrate or build a 3D conduction-system model.
- [ ] Implement sequential signal highlighting.
- [ ] Implement controls and clickable structure information.
- [ ] Build an ECG trace with selectable P/QRS/T regions.
- [ ] Synchronize the signal sequence with the ECG highlight.
- [ ] Add the atrial-repolarization clarification.
- [ ] Add a visual cue that mechanical contraction follows electrical activation.

### Acceptance criteria
- All listed conduction structures are identified.
- Signal order is correct.
- Playback controls work.
- P, QRS, and T explanations are correct.
- The ECG interaction is synchronized with the conduction animation.

---

## Page 6 — CardioLab (`/cardiolab`)

### Purpose
Create a virtual science laboratory where learners change variables and immediately see calculated results, diagrams, and explanatory text.

The page contains four experiments. Every slider/input must update the displayed output. Label all values as **educational examples**, not diagnostic measurements or universal normal ranges.

### Experiment 1: Heart Rate — معدل ضربات القلب

Show:
- Heart rate in BPM.
- A control to change HR.
- Time between beats.
- A cardiac-cycle animation whose speed changes with HR.

Formula:

\[
T = \frac{60}{HR}
\]

Where:
- `T` = time between beats in seconds.
- `HR` = heart rate in beats per minute.

Example:
- HR = 75 BPM
- T = 60 / 75 = 0.8 seconds

Implementation:
- Use a numeric input and/or slider with a clearly defined educational range.
- Validate values to prevent zero or invalid division.
- Update T immediately.
- Update animation timing based on T.
- Show the formula with the current substituted values.

### Experiment 2: Stroke Volume and Cardiac Output — حجم الضربة والنتاج القلبي

Explain:
- Stroke Volume (SV): volume of blood pumped by one ventricle per beat.
- Cardiac Output (CO): volume pumped by one ventricle per minute.

Formula:

\[
CO = HR \times SV
\]

Example:
- HR = 75 beats/min
- SV = 70 mL/beat
- CO = 5250 mL/min = 5.25 L/min

Implementation:
- HR input.
- SV input.
- Live CO result in mL/min and L/min.
- Chart showing how CO changes as HR or SV changes.
- Show calculation steps and units.
- Keep units explicit to avoid arithmetic ambiguity.

### Experiment 3: Blood Pressure and Flow Resistance — ضغط الدم ومقاومة التدفق

Explain:
- Systolic pressure and diastolic pressure.
- Resistance is affected by vessel radius, vessel length, and blood viscosity.
- Show a 3D blood vessel with an adjustable internal diameter/radius.
- Compare before and after visually.
- Show an educational explanation of how narrowing increases resistance and can reduce flow for a given pressure difference.

Simplified relationship:

\[
Q = \frac{\Delta P}{R}
\]

Where:
- `Q` = flow rate.
- `ΔP` = pressure difference.
- `R` = resistance.

Important:
- State that this is a simplified flow model.
- Do not claim the model predicts a real person's blood pressure.
- Do not fabricate clinical values.
- If the simulation changes only vessel radius and holds other factors constant, explicitly say so.
- The 3D vessel must visibly change its lumen size when the control changes.

### Experiment 4: Electrical Activity and Contraction — العلاقة بين النشاط الكهربائي والانقباض

Show a synchronized composition containing:
- ECG trace.
- 3D heart model.
- Atrial and ventricular contraction states.
- Chamber pressure visualization (qualitative or clearly labeled illustrative values).
- Blood movement.
- S1 and S2 markers/sounds if audio assets are available.

Explain clearly:
- Electrical activation precedes the corresponding mechanical response.
- The ECG is an electrical recording, not a direct pressure or blood-flow measurement.
- S1 is associated mainly with closure of the mitral and tricuspid valves at the beginning of ventricular systole.
- S2 is associated mainly with closure of the aortic and pulmonary valves at the beginning of ventricular diastole.

### Tasks
- [ ] Build a CardioLab overview with four experiment tabs/cards.
- [ ] Implement HR calculation and synchronized cycle speed.
- [ ] Implement CO calculation with unit conversion.
- [ ] Add a live chart for HR/SV/CO relationships.
- [ ] Build a rotatable 3D vessel and adjustable lumen.
- [ ] Implement the simplified flow equation and explanatory output.
- [ ] Synchronize ECG, mechanical phases, pressure illustration, flow, and sounds.
- [ ] Add educational-value and non-diagnostic disclaimers.
- [ ] Validate all inputs and edge cases.

### Acceptance criteria
- Every experiment works without reloading the page.
- Calculations are correct and units are shown.
- Charts update when variables change.
- Vessel lumen visibly changes with its control.
- All simplified assumptions are disclosed.
- No output is described as a clinical reading or diagnosis.

---

## Page 7 — Heart Sounds (`/heart-sounds`)

### Purpose
Teach the main heart sounds and their relationship to valve events.

### Main sounds

#### S1 — First heart sound
- Produced mainly by closure of the mitral and tricuspid valves.
- Occurs at the beginning of ventricular systole.

#### S2 — Second heart sound
- Produced mainly by closure of the aortic and pulmonary valves.
- Occurs at the beginning of ventricular diastole.

### Interface
- Audio player with Play and Stop/Pause controls.
- A visible waveform for each audio example.
- Timeline marker showing where S1 and S2 occur in the cardiac cycle.
- Synchronized valve animation.
- Side-by-side S1 vs S2 comparison.
- Optional replay controls.

### Additional sounds and murmurs
Explain additional heart sounds and heart murmurs. A murmur may result from turbulent blood flow, including in some cases of valve stenosis or incomplete valve closure.

### Audio integrity
- Use properly licensed educational recordings or clearly synthetic educational audio.
- Never describe generated/synthetic audio as a real clinical recording.
- Never call any sound a diagnostic recording.
- Show source/licence information for audio assets on the References page.
- If no valid audio file is available, show a clearly labeled synthetic demonstration only if it is actually generated by the application; do not show a non-functional play button.

### Tasks
- [ ] Add licensed or properly attributed audio assets.
- [ ] Implement audio play/pause/stop.
- [ ] Build waveform visualization from the actual audio data or a clearly labeled illustrative waveform.
- [ ] Add S1/S2 timeline positions.
- [ ] Synchronize valve animation with sound markers.
- [ ] Add educational explanation of murmurs and additional sounds.
- [ ] Add asset credits and audio labels.

### Acceptance criteria
- Audio controls work.
- Waveform is meaningfully associated with the selected sound.
- S1/S2 positions match the explanations.
- Valve animation corresponds to the correct closure events.
- Synthetic and real recordings are never confused.

---

## Page 8 — Heart Conditions (`/heart-conditions`)

### Purpose
Introduce selected heart conditions through visual comparisons. This is an educational page only, not a diagnostic or treatment tool.

### Conditions

#### 1. Valve Stenosis — تضيق الصمامات
- Compare a normal valve with a narrowed valve.
- Show how a narrowed opening obstructs flow and increases the pressure difference across the valve.
- Use an actual 3D model or a clearly labeled 3D educational model.

#### 2. Valve Regurgitation — قصور الصمامات
- Compare a normally closing valve with a valve that does not close tightly.
- Show backward flow into the previous chamber during the appropriate phase.
- Make the direction and phase of regurgitation clear.

#### 3. Arrhythmias — اضطرابات نظم القلب
- Explain abnormal heart rhythm.
- Show educational ECG examples illustrating different rhythm patterns.
- Explain the difference between a change in heart rate and a change in rhythm regularity.
- Avoid presenting an ECG example as a personal diagnostic result.

#### 4. Atherosclerosis — تصلب الشرايين
- Compare a normal artery with one containing plaque in its wall.
- Show how plaque can narrow the lumen and reduce blood flow.
- Use a 3D cross-section or vessel model.

#### 5. Heart Murmur — اللغط القلبي
- Explain that a murmur is an additional sound associated with turbulent blood flow.
- Explain that it may be related to valve changes or altered flow.
- Link to Heart Sounds and Valve Conditions.

### Required structure for every condition
- 3D model or 3D comparison.
- Normal vs condition comparison.
- Cause/mechanism explanation at school-appropriate level.
- Effect on blood flow.
- ECG or sound illustration where relevant.
- Link to related anatomy, CardioLab, or Heart Sounds content.
- Educational disclaimer.

### Tasks
- [ ] Build a condition selector/list.
- [ ] Create normal/condition 3D comparison views.
- [ ] Implement toggles or split-view comparison.
- [ ] Add condition-specific explanations.
- [ ] Add educational ECG/audio/flow visuals where relevant.
- [ ] Add links to related pages.
- [ ] Add non-diagnostic disclaimer.

### Acceptance criteria
- All five conditions are covered.
- Every condition has a visual comparison and explanation.
- The user can distinguish normal and altered flow.
- No diagnosis, treatment recommendation, or personal risk assessment is offered.

---

## Page 9 — Heart Challenge (`/challenge`)

### Purpose
Turn learning into interactive knowledge checks with feedback and progress.

### Challenge types
1. Arrange the blood-flow route in the correct order.
2. Identify chambers and valves on a 3D heart.
3. Identify the cardiac-cycle phase from a visual state.
4. Interpret P, QRS, and T on an ECG.
5. Identify which valves are open or closed in a given phase.
6. Distinguish pulmonary and systemic circulation.
7. Answer questions about ion movement and cardiac electrical activity.

### Game mechanics
- Score points for correct answers.
- Show an explanation after every answer, not just correct/incorrect.
- Track completed challenges during the current browser session.
- Include levels or difficulty labels.
- Award badges for milestones (for example: Anatomy Explorer, Blood Flow Master, Electrical Expert).
- Provide a restart/retry option.
- Show a final summary of score and completed categories.

### Implementation notes
- Store question content in `src/data/quizQuestions.js`.
- Keep answer validation separate from rendering.
- Use accessible drag-and-drop alternatives (up/down controls or selectable ordering) for route ordering.
- If progress is persisted, use localStorage only for non-sensitive game progress. The site does not need accounts.

### Tasks
- [ ] Build challenge landing screen and category selector.
- [ ] Create question data for all seven challenge types.
- [ ] Implement answer selection and explanation feedback.
- [ ] Implement route-ordering interaction.
- [ ] Implement 3D anatomy identification challenge.
- [ ] Implement score, levels, and badges.
- [ ] Implement retry and completion summary.
- [ ] Test keyboard and mobile interactions.

### Acceptance criteria
- All seven challenge types are represented.
- Answers are validated correctly.
- Every answer provides a scientific explanation.
- Score and badges update correctly.
- User can retry without refreshing the entire site.
- Drag-and-drop is not the only way to complete ordering tasks.

---

## Page 10 — One Heartbeat, Many Systems (`/one-heartbeat`)

### Purpose
This is the integrative centerpiece of HEARTVERSE. Show that a heartbeat is the coordinated result of multiple physiological systems.

### Four synchronized tracks

1. **Electrical** — conduction signal and electrical activation.
2. **Mechanical** — atrial/ventricular contraction and relaxation.
3. **Hemodynamic** — pressure changes, chamber filling/ejection, and blood flow.
4. **Acoustic** — S1 and S2 associated with valve closure events.

### Shared timeline
- One timeline controls all four tracks.
- User can play, pause, restart, change speed, and scrub to a selected moment.
- Selecting a moment updates all tracks together.
- Provide a concise explanation of what is happening at the selected moment.
- Show a 3D heart in the same view where possible.
- Make event markers clickable for more information.

### Example: beginning of ventricular systole
At the beginning of ventricular systole:
- Ventricular depolarization is represented in the electrical track.
- The ventricles begin contracting after electrical activation.
- Ventricular pressure rises.
- The AV valves close.
- S1 is associated mainly with closure of the mitral and tricuspid valves.

Ensure the timing is presented as a coordinated sequence, not as all events happening at exactly the same instant if the visualization distinguishes them.

### Tasks
- [ ] Define a single normalized cardiac-cycle time model.
- [ ] Map electrical, mechanical, hemodynamic, and acoustic events to that shared time.
- [ ] Build four synchronized timeline tracks.
- [ ] Connect timeline scrubbing to the 3D heart and all tracks.
- [ ] Add play/pause/restart/speed controls.
- [ ] Add event explanations and cross-links.
- [ ] Validate event ordering and S1/S2 placement.

### Acceptance criteria
- All four tracks respond to one shared timeline.
- Scrubbing one timeline updates every track and the heart scene.
- Event order is physiologically coherent.
- S1/S2 are associated with the appropriate valve closures.
- The page communicates the relationship among systems rather than presenting four unrelated animations.

---

## Page 11 — Scientific References (`/references`)

### Purpose
Show where scientific explanations, 3D models, textures, icons, and audio came from.

### Requirements
- Organize references by topic: anatomy, cardiac cycle, electrical conduction/ECG, hemodynamics, heart sounds, conditions, 3D assets, audio, and software libraries.
- For each source, show title, organization/author, URL, and access date if appropriate.
- Include licence/attribution for each externally sourced model, texture, and audio file.
- Do not invent references or list sources that were not actually consulted.
- Ensure the page is readable in Arabic and English.

### Tasks
- [ ] Create a references data file.
- [ ] Add all scientific sources actually used.
- [ ] Add model/audio/image credits and licences.
- [ ] Add library credits for Three.js and Chart.js.
- [ ] Verify every link.

### Acceptance criteria
- Every third-party asset has a traceable source and licence.
- Scientific claims can be traced to sources.
- No fabricated citation or asset credit appears.

---

# 7. 3D asset plan and quality requirements

The 3D scenes are central to this project. Treat assets as a real production dependency, not an afterthought.

## Required 3D assets

| Asset | Used in | Required properties |
|---|---|---|
| External anatomical heart | Home | Anatomical heart, main vessels, suitable material separation, rotatable |
| Cutaway/open heart | Explore | Four chambers, valves, septa visible; meaningful selectable meshes preferred |
| Cardiac-cycle heart rig | Cardiac Cycle, One Heartbeat | Separate chambers/valves or a rig suitable for independent animation |
| Biconcave red blood cell | Blood Journey | True 3D biconcave disc |
| Conduction-system heart | Electrical Heart | SA node, AV node, His bundle, branches, Purkinje network represented |
| Cardiac muscle cell | Supporting educational section / Electrical Heart | Intercalated discs and connected cell structure |
| Blood vessel | CardioLab, Conditions | Vessel wall and lumen; adjustable lumen or separate normal/narrowed variants |
| Valve comparison models | Conditions | Normal, stenotic, and regurgitant valve states |
| Laboratory scene (optional) | CardioLab intro | Consistent blue/white/coral visual style |

## Asset sourcing rules

- Prefer reputable educational/medical 3D sources with clear licensing.
- Check that the model is anatomically plausible before integrating it.
- Confirm that a model's mesh names and hierarchy match the planned interactions.
- Prefer GLB/GLTF.
- Do not use random images as 3D substitutes.
- Do not use an AI-generated still image as a rotatable model.
- If a model is simplified, label it as a simplified educational model.
- Record source, author, licence, and attribution in References.
- Optimize models using mesh/texture compression where practical, but do not destroy anatomical readability.

## Consistent rendering style

All 3D scenes should share:
- Soft studio lighting.
- Pale powder-blue environment/background.
- Consistent shadow softness.
- Similar material roughness and highlight strength.
- Consistent red/blue/cyan semantics.
- Camera controls and reset behavior.
- Similar visual scale and framing.

## Model interaction conventions

- Drag/pointer movement: rotate.
- Wheel/pinch: zoom.
- Pan gesture or modifier drag: pan if enabled.
- Reset button: restore known default camera.
- Auto-rotate: optional toggle.
- Selected anatomy: subtle highlight and information panel.
- Use touch-friendly controls on phones.

---

# 8. Scientific content and simulation rules

These rules apply to every page and every animation.

## Blood color convention
- Red represents oxygen-rich blood.
- Blue represents blood with lower oxygen saturation.
- Always clarify that blue is an educational convention and human blood is not blue.

## Cardiac cycle
- Keep phase descriptions and valve states consistent with the cardiac-cycle page.
- AV valves: mitral and tricuspid.
- Semilunar valves: aortic and pulmonary.
- Do not show blood flowing backward through a normally functioning closed valve.
- Do not show both AV and semilunar valves open in the normal simplified phase states unless a specifically explained transition is being illustrated.

## Electrical activity
- SA node initiates the normal electrical impulse.
- Atrial depolarization precedes atrial contraction.
- AV nodal delay allows additional ventricular filling.
- The impulse travels through the His bundle, bundle branches, and Purkinje fibers.
- Ventricular depolarization precedes ventricular contraction.
- P = atrial depolarization.
- QRS = ventricular depolarization.
- T = ventricular repolarization.
- Atrial repolarization occurs but is usually obscured by QRS.

## Heart sounds
- S1 is mainly associated with mitral and tricuspid valve closure at the beginning of ventricular systole.
- S2 is mainly associated with aortic and pulmonary valve closure at the beginning of ventricular diastole.
- Murmurs may be associated with turbulent blood flow.
- Never claim an illustrative/synthetic sound is a clinical recording.

## Hemodynamics and calculations
- `T = 60 / HR`, with HR in beats/min and T in seconds.
- `CO = HR × SV`, with units shown and converted correctly.
- `Q = ΔP / R` is a simplified relationship.
- Resistance is influenced by vessel radius, vessel length, and blood viscosity.
- State assumptions whenever a simulation changes one variable while holding others constant.
- Do not present illustrative pressure values as measurements or diagnostic thresholds.

## General scientific quality
- Keep right-heart and left-heart flow directions correct.
- Keep pulmonary and systemic circulation distinct.
- Distinguish electrical activity from mechanical contraction.
- Distinguish pressure, flow, and volume.
- Do not invent numerical physiological data to make an animation look more convincing.
- Add a source for every non-trivial scientific explanation in the References page.
- Include a site-wide educational-only disclaimer.

---

# 9. Navigation and learning connections

The sections should form a connected learning journey, not isolated pages.

Implement contextual links such as:

- Selecting **Left Ventricle** in Explore → “Watch the left ventricle contract” → Cardiac Cycle.
- Selecting a valve → relevant valve state in Cardiac Cycle and relevant condition comparison in Heart Conditions.
- From Cardiac Cycle → “What electrical signal triggers this?” → Electrical Heart.
- From Electrical Heart → “See the mechanical response” → One Heartbeat.
- From CardioLab cardiac output experiment → Explore the ventricles and stroke volume.
- From S1/S2 in Heart Sounds → One Heartbeat timeline at the corresponding event.
- From Valve Stenosis / Regurgitation → Explore the relevant valve.
- From Blood Journey → Cardiac Cycle at the relevant chamber/valve.
- From every page → a “Continue learning” section with two or three relevant destinations.

Use URL query parameters or a small shared navigation state only where helpful, e.g. linking to a selected anatomy part or timeline event. Ensure links still work if parameters are absent.

---

# 10. Performance, responsiveness, and reliability

## Performance
- Lazy-load Three.js scenes and large models.
- Use compressed GLB/GLTF and optimized textures.
- Avoid rendering multiple hidden WebGL canvases simultaneously.
- Cap pixel ratio on high-DPI devices where necessary.
- Pause off-screen animations.
- Dispose of scene resources when a page is destroyed.
- Avoid unnecessary re-render loops and DOM updates.
- Show model loading progress or a clear loading state.
- Avoid loading every model/audio file on the Home page.

## Responsive behavior
Test at:
- Small mobile (~360px wide).
- Typical mobile (~390–430px).
- Tablet (~768px).
- Laptop (~1366px).
- Wide desktop (~1920px).

Requirements:
- No horizontal overflow.
- Controls remain usable on touch screens.
- Side panels become drawers or stacked sections on mobile.
- 3D canvas has a useful height on every screen size.
- Charts remain legible.
- Navigation is accessible on small screens.

## Reliability
- Handle failed model and audio loads.
- Handle no-WebGL environments gracefully.
- Handle invalid slider/input values.
- Prevent multiple animation loops when navigating between pages.
- Avoid console errors and unhandled promise rejections.
- Ensure every interactive element has a real action.
- Provide reset/retry behavior for simulations and quizzes.

---

# 11. Testing and quality assurance

Create and maintain a manual QA checklist. Add automated tests for pure calculations and important state logic where practical.

## Functional tests
- [ ] Every navigation link opens the correct page.
- [ ] Mobile menu opens and closes.
- [ ] 3D models rotate, zoom, and reset.
- [ ] Anatomy selection highlights the correct part or uses the corresponding anatomy list entry.
- [ ] Layer visibility toggles work.
- [ ] Cardiac-cycle play/pause/restart/scrubbing/speed work.
- [ ] Valve states are correct in each phase.
- [ ] Blood route follows the exact order.
- [ ] Blood journey can pause at every station.
- [ ] Gas exchange explanations and visuals are correct.
- [ ] Electrical signal sequence and controls work.
- [ ] ECG P/QRS/T selections show correct explanations.
- [ ] HR formula and output are correct.
- [ ] CO formula and unit conversion are correct.
- [ ] Vessel diameter changes the actual 3D lumen.
- [ ] Flow explanation updates with the selected settings.
- [ ] Heart-sound controls play and stop the correct assets.
- [ ] S1/S2 timing and valve animation are aligned.
- [ ] Condition comparisons work.
- [ ] All challenge types accept and validate answers.
- [ ] Explanations, points, and badges update correctly.
- [ ] One Heartbeat timeline synchronizes all four tracks.
- [ ] Reference links open and asset credits are present.

## Scientific review
Ask a biology/health-science teacher or another qualified reviewer to check:
- [ ] Anatomy labels and locations.
- [ ] Blood-flow route.
- [ ] Valve states.
- [ ] Cardiac-cycle explanations.
- [ ] Conduction-system sequence.
- [ ] ECG wave explanations.
- [ ] S1/S2 descriptions.
- [ ] Cardiac output and heart-rate calculations.
- [ ] Simplified flow model assumptions.
- [ ] Condition explanations.

## Accessibility and usability
- [ ] Keyboard navigation works.
- [ ] Focus indicators are visible.
- [ ] Controls have accessible labels.
- [ ] Color is not the only way to convey meaning.
- [ ] Arabic text direction is correct.
- [ ] Reduced-motion preference is respected.
- [ ] Mobile touch targets are large enough.

---

# 12. Implementation phases and task order

**Important for Codex/OpenCode:** Do not attempt to implement the entire project in one giant change. Work phase by phase. At the end of each phase, run the app, test it, fix errors, and update the README. Do not move on while the current phase is broken.

## Phase 0 — Repository inspection and project setup

Tasks:
- [ ] Inspect the existing repository before changing anything.
- [ ] Preserve existing useful work and report the current structure.
- [ ] Initialize Vite if the project is not already configured.
- [ ] Configure scripts: `dev`, `build`, and `preview`.
- [ ] Add Three.js and Chart.js only if needed.
- [ ] Create the initial folder structure.
- [ ] Add a basic README with setup and run commands.
- [ ] Confirm the development server and production build work.

Deliverable: a clean, runnable project foundation.

## Phase 1 — Design system and shared shell

Tasks:
- [ ] Define color, spacing, typography, radius, shadow, and breakpoint tokens.
- [ ] Build global RTL-aware layout and typography.
- [ ] Build shared header, responsive navigation, footer, buttons, cards, tabs, sliders, modals, and information panels.
- [ ] Add page routing/navigation.
- [ ] Create responsive page templates.
- [ ] Add reduced-motion support and focus states.

Deliverable: all routes can render a consistent shared shell, even if page content is still being implemented.

## Phase 2 — Home page and 3D viewer foundation

Tasks:
- [ ] Build the Home page hero and section cards.
- [ ] Implement reusable Three.js viewer.
- [ ] Implement GLB loading, loading state, error state, camera controls, and cleanup.
- [ ] Integrate the external heart model.
- [ ] Add hero CTA and section navigation.
- [ ] Verify mobile rendering.

Deliverable: polished Home page with a real rotatable 3D heart.

## Phase 3 — Explore the Heart

Tasks:
- [ ] Integrate cutaway heart model.
- [ ] Map selectable meshes to anatomy data.
- [ ] Implement raycast selection and highlighting.
- [ ] Implement anatomy information panel.
- [ ] Add list-based selection fallback for any non-selectable structures.
- [ ] Implement heart wall layer visibility if model supports separate layers.
- [ ] Add contextual links to related pages.

Deliverable: complete interactive anatomy explorer.

## Phase 4 — Cardiac Cycle simulation

Tasks:
- [ ] Build the four-phase state machine.
- [ ] Integrate an appropriately rigged heart model.
- [ ] Animate chambers independently where asset supports it.
- [ ] Animate valve states.
- [ ] Add blood-flow particles and arrows.
- [ ] Add phase explanation and status labels.
- [ ] Implement play/pause/restart/timeline/speed.
- [ ] Verify valve states and phase transitions.

Deliverable: functional cardiac-cycle simulation.

## Phase 5 — Red Blood Cell Journey

Tasks:
- [ ] Integrate 3D biconcave red blood cell.
- [ ] Build the 15-station route in the exact specified order.
- [ ] Implement route playback, pause, speed, and station navigation.
- [ ] Animate blood-flow direction.
- [ ] Add lung and tissue gas-exchange views.
- [ ] Add oxygenation color legend and scientific note.

Deliverable: interactive red blood cell journey.

## Phase 6 — Electrical Heart and ECG

Tasks:
- [ ] Integrate conduction-system model.
- [ ] Implement signal propagation animation.
- [ ] Add selectable conduction structures.
- [ ] Implement playback controls.
- [ ] Build animated ECG trace.
- [ ] Add P/QRS/T selectable explanations.
- [ ] Synchronize signal and ECG states.
- [ ] Add mechanical-response explanation.

Deliverable: interactive electrical conduction and ECG learning page.

## Phase 7 — CardioLab

Tasks:
- [ ] Build experiment navigation and shared lab layout.
- [ ] Implement HR and beat-interval calculator.
- [ ] Connect HR to cardiac-cycle animation speed.
- [ ] Implement stroke-volume/cardiac-output calculator.
- [ ] Add responsive live chart.
- [ ] Integrate adjustable 3D vessel model.
- [ ] Implement simplified flow calculation/explanation.
- [ ] Implement synchronized ECG/mechanics/pressure/flow/sound experiment.
- [ ] Validate calculations and assumptions.

Deliverable: four functional experiments.

## Phase 8 — Heart Sounds

Tasks:
- [ ] Source licensed educational audio.
- [ ] Implement audio player.
- [ ] Implement waveform display.
- [ ] Add S1/S2 timeline.
- [ ] Synchronize valve animation.
- [ ] Add murmur/additional-sound explanations.
- [ ] Add audio citations and licences.

Deliverable: functional heart-sound learning library.

## Phase 9 — Heart Conditions

Tasks:
- [ ] Build condition selector and comparison layout.
- [ ] Add stenosis model/comparison.
- [ ] Add regurgitation model/comparison.
- [ ] Add educational arrhythmia ECG examples.
- [ ] Add normal/plaque artery comparison.
- [ ] Add murmur explanation and related links.
- [ ] Add educational-only disclaimer.

Deliverable: five condition modules with visual comparisons.

## Phase 10 — Heart Challenge

Tasks:
- [ ] Create question bank.
- [ ] Implement blood-flow ordering challenge.
- [ ] Implement 3D anatomy identification.
- [ ] Implement cardiac-cycle phase questions.
- [ ] Implement ECG questions.
- [ ] Implement valve-state questions.
- [ ] Implement pulmonary/systemic circulation questions.
- [ ] Implement ion/electrical activity questions.
- [ ] Implement scoring, levels, badges, explanations, and retry.

Deliverable: complete interactive quiz section.

## Phase 11 — One Heartbeat, Many Systems

Tasks:
- [ ] Define shared cycle time model.
- [ ] Map electrical events.
- [ ] Map mechanical events.
- [ ] Map hemodynamic events.
- [ ] Map acoustic events.
- [ ] Build four synchronized tracks.
- [ ] Connect timeline to 3D heart and all tracks.
- [ ] Add event detail panels and related links.
- [ ] Validate S1/S2 and event timing.

Deliverable: integrated synchronized heartbeat experience.

## Phase 12 — References, scientific review, polish, and deployment

Tasks:
- [ ] Complete scientific references.
- [ ] Complete model/audio/icon attribution and licences.
- [ ] Review all scientific statements.
- [ ] Test every page and interaction.
- [ ] Fix responsive issues.
- [ ] Optimize models and loading performance.
- [ ] Remove dead links, placeholder text, and unused assets.
- [ ] Verify production build.
- [ ] Deploy to a static hosting provider such as GitHub Pages, Netlify, or Vercel.
- [ ] Test the deployed public URL on desktop and mobile.
- [ ] Update README with deployment instructions and known limitations.

Deliverable: a complete public website with documented sources and tested interactions.

---

# 13. Working instructions for Codex / OpenCode

Follow these instructions throughout implementation:

1. **Inspect first.** Before editing, inspect the repository, package files, existing pages, and assets. Do not overwrite existing work blindly.
2. **Plan before coding.** For each phase, list the files to create/change and the expected behavior.
3. **Implement only the current phase.** Do not scaffold every future feature with fake content just to make the site look complete.
4. **Keep the app runnable.** Run the development server and production build after meaningful changes.
5. **Use real interactions.** Every visible control must have a working event handler and a visible result.
6. **No fake 3D.** Use Three.js/WebGL for requested 3D models. A flat image inside a canvas is not a 3D model.
7. **No fake scientific claims.** If the model is illustrative or simplified, say so in the UI.
8. **No invented assets.** Do not reference GLB/audio files that do not exist. If assets are missing, create an asset checklist and implement the loader/error state while identifying exactly what is needed.
9. **No giant files.** Keep pages, simulation logic, data, and 3D scenes in separate modules.
10. **Use clear naming.** Prefer descriptive names over cryptic abbreviations.
11. **Keep Arabic first.** Arabic is the primary language; add English scientific terms beside it.
12. **Preserve RTL.** Test Arabic and mixed Arabic/English content.
13. **Check accessibility.** Use semantic HTML, keyboard support, focus states, and labels.
14. **Check performance.** Dispose Three.js resources, avoid duplicate render loops, lazy-load assets, and test on mobile.
15. **Document limitations.** If a feature cannot be completed because an accurate rigged model or licensed recording is unavailable, explain the exact limitation and leave a clear, usable extension point. Do not silently replace it with a static image.
16. **At the end of each phase, report:** files changed, features completed, commands run, test/build results, missing assets, known limitations, and the next recommended phase.
17. **Do not claim completion when tests/build fail.** Fix failures before marking a phase complete.

### First prompt to give Codex/OpenCode

```text
Read the complete HEARTVERSE_PROJECT_SPEC.md before making changes.

First inspect the existing repository and report:
1. Current project structure and stack.
2. Existing working features and assets.
3. Missing dependencies or configuration.
4. Any risks or conflicts with this specification.

Do not implement the whole project yet. Start with Phase 0 only:
- preserve useful existing work,
- establish or repair the Vite project setup,
- create the agreed modular structure,
- add the required dependencies,
- add a useful README,
- run the development server and production build.

After Phase 0, report exactly what changed, the commands run, build/test results, and any blockers. Wait for my approval before starting Phase 1.
```

### Prompt template for each later phase

```text
Continue HEARTVERSE using HEARTVERSE_PROJECT_SPEC.md as the source of truth.

Implement Phase [PHASE NUMBER] only. Before coding, inspect the current implementation and list:
- what already exists,
- what this phase needs,
- files you plan to change,
- assets required.

Implement the phase completely without breaking earlier phases. All visible controls must work. Keep Arabic/RTL support and the shared visual design. Do not use static images as substitutes for required interactive 3D models.

After implementation:
1. Run the app and production build.
2. Test the phase's acceptance criteria.
3. Fix all errors you can reproduce.
4. Update README and the phase checklist.
5. Report changed files, completed behavior, test results, missing assets, and known limitations.

Do not start the next phase until I approve.
```

---

# 14. Definition of done

HEARTVERSE is ready to present when:

- [ ] All eleven routes/pages are accessible and navigable.
- [ ] Home has a working 3D heart.
- [ ] Explore has a rotatable 3D anatomy model and useful part information.
- [ ] Cardiac Cycle has working 3D phase animation and controls.
- [ ] Red Blood Cell Journey follows the exact circulation route and explains gas exchange.
- [ ] Electrical Heart shows the conduction system and interactive ECG.
- [ ] CardioLab has four working experiments with live calculations/visualizations.
- [ ] Heart Sounds has functioning audio controls, waveform, and S1/S2 explanations.
- [ ] Heart Conditions covers all five requested conditions with comparisons.
- [ ] Heart Challenge includes all seven challenge types, explanations, and scoring.
- [ ] One Heartbeat synchronizes all four physiological tracks.
- [ ] References lists real scientific sources and asset licences.
- [ ] All pages share the same visual identity.
- [ ] Arabic RTL layout works correctly.
- [ ] Website is responsive and usable on mobile, tablet, and desktop.
- [ ] No dead buttons or fake controls remain.
- [ ] Production build succeeds.
- [ ] Public deployment works.
- [ ] Scientific limitations and educational-only disclaimers are visible.

---

## 15. Final project principle

**HEARTVERSE should teach the learner to see one heartbeat as the coordinated result of anatomy, electrical activation, muscle movement, blood flow, pressure, and sound.**

The goal is not simply to display a beautiful heart model. The goal is to let the learner explore, manipulate, observe, compare, and understand how the systems work together — through accurate, usable, and genuinely interactive experiences.

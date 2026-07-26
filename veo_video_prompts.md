# Veo Video Generation Prompts — Full-Body Anatomical 3D Human

> **Goal**: Generate a seamless, high-definition anatomical 3D human video that covers **all 7 disease categories** across the entire body (head → torso → pelvis → legs), with clearly visible **floating holographic labels** on each organ/system. The video will be used as an interactive medical atlas — when users hover on a category card, the app zooms into the labeled body region.

---

## Resolution & Format Specification

| Setting | Value | Rationale |
|:---|:---|:---|
| **Resolution** | **1080 × 1920** (9:16 Portrait) | The 3D viewer container is a tall right-side panel (`45vw × 100vh`). Portrait orientation fills the full height without cropping. At 1080px wide, even a 125% CSS zoom yields crisp pixels. |
| **Frame Rate** | 24 fps | Smooth cinematic motion, smaller file size |
| **Duration per clip** | 10 seconds | Veo's max per generation |
| **Total clips needed** | **5 clips** (50 seconds total, chained sequentially) |
| **Background** | Solid pure black `#000000` or very dark navy `#0A0E1A` | Blends with the app's gradient overlay |
| **Style** | Photorealistic liquid-glass translucent anatomy, soft cyan/teal bioluminescent glow, cinematic medical visualization |

---

## Complete Disease Category → Body Region Mapping

### 7 Categories (17 Existing Conditions + 13 Mock Conditions = 30 Total)

| # | Category | Body Zone | Existing Conditions | Mock Conditions to Add |
|:--|:---|:---|:---|:---|
| 1 | **Neurology & Brain** | 🧠 Cranium, Brain, Spinal Cord | Epilepsy, Alzheimer's, Parkinson's | Multiple Sclerosis (MS), Migraine, ALS |
| 2 | **Mental Health & Psychiatry** | 💡 Prefrontal Cortex, Limbic System | Treatment-Resistant Depression | PTSD, Bipolar Disorder, OCD |
| 3 | **Respiratory** | 🫁 Lungs, Bronchi, Trachea | Asthma, COPD | Pulmonary Fibrosis, Cystic Fibrosis |
| 4 | **Cardiovascular & Metabolic** | 🫀 Heart, Arteries, Pancreas | Heart Failure, CAD, Type 2 Diabetes | Hypertension, Atrial Fibrillation |
| 5 | **Oncology (Cancer)** | 🎗️ Breast, Lung, Colon, Prostate | Breast Cancer, Colorectal Cancer, Lung Cancer, Prostate Cancer | Liver Cancer, Pancreatic Cancer |
| 6 | **Immunology & Autoimmune** | 🛡️ Lymph Nodes, Joints, Skin | Lupus, Rheumatoid Arthritis | Crohn's Disease, Psoriasis |
| 7 | **Rare & Genetic Diseases** | 🧬 Spine, DNA Helix, Bone Marrow | Cystic Fibrosis, Sickle Cell | Duchenne Muscular Dystrophy, Huntington's |

---

## Sequential 10-Second Clip Prompts

### 🎬 CLIP 1 (0s–10s) — FULL BODY REVEAL + HEAD ZONE

> **Copy this prompt into Veo:**

```
Cinematic photorealistic 3D medical visualization. A translucent liquid-glass male human figure stands centered in a pure black void, facing the camera in anatomical position. The body is semi-transparent with soft cyan and teal bioluminescent glow showing internal organs and skeletal structure beneath crystal-clear glass skin. Subtle particle mist floats around the figure. The camera starts from a wide establishing shot showing the full body head-to-toe, then slowly orbits and pushes in toward the HEAD AND BRAIN region over 10 seconds. As the camera approaches the cranium, the brain becomes brightly illuminated with electric blue neural pathways firing across the cerebral cortex, hippocampus, prefrontal cortex, and limbic system. Floating holographic text labels appear next to each structure in clean white sans-serif medical font: "BRAIN" near the cerebrum, "CEREBRAL CORTEX" along the outer brain surface, "HIPPOCAMPUS" inside the temporal lobe, "PREFRONTAL CORTEX" at the forehead area, "LIMBIC SYSTEM" deep center, "SPINAL CORD" along the upper cervical spine. Labels have thin glowing connector lines pointing to their exact anatomical locations. Extremely detailed, volumetric lighting, subsurface scattering, medical-grade anatomical accuracy, 8K quality render, dark background, no text watermarks.
```

**Covers**: Neurology & Brain (Epilepsy, Alzheimer's, Parkinson's, MS, Migraine, ALS) + Mental Health & Psychiatry (Depression, PTSD, Bipolar, OCD)

---

### 🎬 CLIP 2 (10s–20s) — CHEST ZONE: LUNGS + HEART

> **Copy this prompt into Veo (select "Extend" or start new with style reference from Clip 1):**

```
Continuing the same cinematic photorealistic 3D medical visualization. Same translucent liquid-glass male human figure in pure black void. The camera smoothly transitions downward from the brain region, gliding along the neck and into the CHEST AND THORACIC CAVITY. The view zooms into the ribcage area where the lungs and heart become brilliantly illuminated. The LUNGS glow with a soft blue-white light, showing detailed bronchial trees branching throughout both lung lobes, alveoli clusters visible as tiny glowing spheres. The trachea and bronchi are clearly visible with cyan highlights. The HEART sits between the lungs, pulsing with a warm red-orange bioluminescent glow, with coronary arteries wrapping around it like glowing rivers. The aorta and pulmonary arteries extend upward glowing bright crimson. Floating holographic text labels in clean white sans-serif medical font appear: "LUNGS" on each lung lobe, "BRONCHIAL TREE" along the airways, "TRACHEA" at the windpipe, "HEART" at center chest, "CORONARY ARTERIES" along the heart surface, "AORTA" on the main artery, "PULMONARY ARTERIES" branching to each lung. Each label has a thin luminous connector line to its precise anatomical location. Volumetric lighting, subsurface scattering, medical-grade detail, 8K quality, dark background.
```

**Covers**: Respiratory (Asthma, COPD, Pulmonary Fibrosis, Cystic Fibrosis) + Cardiovascular & Metabolic (Heart Failure, CAD, Hypertension, AFib)

---

### 🎬 CLIP 3 (20s–30s) — ABDOMEN ZONE: ORGANS + LYMPHATIC + IMMUNE

> **Copy this prompt into Veo:**

```
Continuing the same cinematic photorealistic 3D medical visualization. Same translucent liquid-glass male human figure in pure black void. The camera smoothly descends from the chest into the ABDOMINAL AND PELVIC REGION. The view reveals the digestive organs and lymphatic system glowing through the translucent glass body. The LIVER glows warm amber in the upper right abdomen. The PANCREAS glows golden-yellow behind the stomach. The STOMACH is visible as a translucent pouch with soft green luminescence. The COLON traces its path in soft pink-coral glow around the abdominal cavity. The PROSTATE GLAND glows softly in the lower pelvic area. Throughout the abdomen, the LYMPHATIC SYSTEM becomes visible as an intricate network of glowing green-cyan channels with lymph nodes lighting up as bright spheres at key junctions — axillary, inguinal, mesenteric. The BREAST TISSUE region on the chest wall shows mammary gland structures with subtle pink-white glow. Floating holographic text labels in clean white sans-serif medical font: "LIVER", "PANCREAS", "STOMACH", "COLON", "PROSTATE", "BREAST TISSUE", "LYMPH NODES", "LYMPHATIC SYSTEM", "IMMUNE CELLS". Each label connected by thin luminous lines. Volumetric lighting, subsurface scattering, medical-grade anatomical accuracy, 8K quality, dark background.
```

**Covers**: Oncology (Breast Cancer, Colorectal Cancer, Lung Cancer, Prostate Cancer, Liver Cancer, Pancreatic Cancer) + Immunology & Autoimmune (Lupus, Rheumatoid Arthritis, Crohn's, Psoriasis)

---

### 🎬 CLIP 4 (30s–40s) — SKELETAL + GENETIC + METABOLIC ZONE

> **Copy this prompt into Veo:**

```
Continuing the same cinematic photorealistic 3D medical visualization. Same translucent liquid-glass male human figure in pure black void. The camera pulls back slightly to show the full torso and then zooms into the SPINE AND SKELETAL FRAMEWORK. The entire skeletal system becomes illuminated with a pearl-white phosphorescent glow beneath the glass skin. The SPINE is prominently visible running from cervical to lumbar vertebrae, each vertebra individually articulated. A stylized DNA DOUBLE HELIX slowly rotates beside the spine, rendered in glowing cyan and magenta strands with base pairs visible. The BONE MARROW inside the long bones (femur, humerus) glows with a deep red-gold light showing blood cell production. The JOINTS at shoulders, elbows, wrists, hips, and knees glow with amber highlights showing cartilage and synovial fluid. The SKIN surface shows a subtle layer with dermal structures visible. Floating holographic text labels in clean white sans-serif medical font: "SPINE", "VERTEBRAE", "DNA HELIX", "BONE MARROW", "JOINTS", "CARTILAGE", "SKELETAL MUSCLE", "SKIN / DERMIS", "PANCREAS" (with metabolic indicator). Each label connected by thin luminous lines. Volumetric lighting, subsurface scattering, medical-grade accuracy, 8K quality, dark background.
```

**Covers**: Rare & Genetic Diseases (Sickle Cell, Duchenne, Huntington's) + Cardiovascular & Metabolic (Type 2 Diabetes, Metabolic Syndrome)

---

### 🎬 CLIP 5 (40s–50s) — FULL BODY PULL-BACK + HEARTBEAT IDLE LOOP

> **Copy this prompt into Veo:**

```
Continuing the same cinematic photorealistic 3D medical visualization. Same translucent liquid-glass male human figure in pure black void. The camera slowly pulls back from the skeletal close-up to reveal the COMPLETE FULL BODY once again in a wide centered shot. All previously shown organs, systems, and labels gradually fade to a soft ambient glow — brain neural pathways, heart pulsing, lungs breathing, lymph nodes twinkling, DNA helix spinning, spine glowing. The figure stands in perfect anatomical position with all major organ systems softly visible through the glass skin. The HEART maintains a slow, rhythmic pulsing beat with crimson light radiating outward through the arterial system with each pulse. The entire body gently breathes — lungs expanding and contracting. Subtle floating particles drift around the figure. All holographic labels are now hidden, leaving a clean, serene, pulsing human figure. The final 3 seconds show just the steady heartbeat pulse and gentle breathing in a seamless loop-ready state. Extremely cinematic, peaceful, volumetric god-rays, subsurface scattering, medical-grade beauty, 8K quality, dark background, no text, no watermarks.
```

**Covers**: Idle heartbeat loop state — this is the segment that will continuously loop when no category is hovered.

---

## Clip Chaining Instructions

1. Generate **Clip 1** first → this establishes the figure's visual style
2. For each subsequent clip, use Veo's **"Extend"** feature or upload the last frame of the previous clip as a style/continuity reference
3. After all 5 clips are generated, concatenate them into a single master video
4. The final 3 seconds of Clip 5 (the heartbeat pulse) is the segment that will sub-loop continuously in the app

---

## Edge Cases Covered

| Edge Case | How It's Handled |
|:---|:---|
| **Portrait container (45vw × 100vh)** | 1080×1920 portrait resolution fills container natively without zoom crop |
| **CSS zoom (scale-100 to scale-125)** | 1080px source width retains clarity even at 125% scale |
| **Heartbeat idle loop** | Clip 5 ends with a clean 3-second heartbeat pulse designed for seamless `onTimeUpdate` sub-looping |
| **Category hover zoom** | Each body zone is filmed at multiple distances; the app's CSS scale + `object-cover` handles the zoom framing |
| **Label readability** | White sans-serif labels on dark background with connector lines ensure readability at any zoom level |
| **Organ overlap (e.g. breast tissue in oncology AND chest in respiratory)** | Labels are spatially separated — breast tissue labeled laterally, lungs labeled centrally |
| **Shared video for multiple categories** | Timestamp-based seeking can be added later: e.g. Neurology seeks to 2s, Respiratory seeks to 12s, etc. |
| **10-second Veo limit** | 5 sequential clips, each self-contained with smooth camera transitions at boundaries |
| **Mock conditions** | 13 additional conditions added to ensure comprehensive anatomical coverage across all body zones |

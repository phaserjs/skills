# Phaser Agent Skills

Agent skills for making games with [Phaser 4](https://phaser.io). They give coding agents, such as Claude Code, Cursor and Codex, what they need to write Phaser 4 code that works: the exact API names, the traps, and the Phaser 3 habits which break Phaser 4 code.

There's one skill for each part of Phaser, from Scenes and the Loader to physics, filters and World3D. Each is a `SKILL.md` in the [Agent Skills](https://agentskills.io) format, so the agent only loads the ones it needs for the task. They are checked against **Phaser 4.3.0**.

## Installing them

With the [skills CLI](https://github.com/vercel-labs/skills), which works with Claude Code, Cursor, Codex and most other agents:

```bash
npx skills add phaserjs/skills
```

It asks which skills to install, and for which agents. To see the list first, add `--list`. To install one skill, add `--skill` and its name:

```bash
npx skills add phaserjs/skills --skill tweens
```

### As a Claude Code plugin

```bash
claude plugin marketplace add phaserjs/skills
```

```bash
claude plugin install phaser@phaserjs
```

Inside Claude Code, run the same commands with a `/` in front: `/plugin marketplace add phaserjs/skills`. The skills are then named `phaser:tweens`, `phaser:scenes` and so on.

### From npm

The skills also ship in the Phaser package, so after `npm install phaser` they're in `node_modules/phaser/skills/`. Copy the folders you want into your project's `.claude/skills/` folder, or point your agent at that folder.

## Versions

Each skill's frontmatter has a `metadata.phaser-version`: the version of Phaser it was checked against. This repo is updated at each Phaser release, and each release is tagged, so to get the skills for a release, add its version:

```bash
npx skills add phaserjs/skills@v4.3.0
```

Paths in the skills, such as `src/scene/SceneManager.js`, are in the Phaser package: `node_modules/phaser/` in your project, or the [Phaser repo](https://github.com/phaserjs/phaser) on GitHub.

## The skills

Start with [phaser4-core](skills/phaser4-core/SKILL.md). It has the rules every piece of Phaser 4 code needs, and says which skill to load for each task.

<!-- skills:start -->

### Start here

| Skill | Covers |
| --- | --- |
| [phaser4-core](skills/phaser4-core/SKILL.md) | The rules for all Phaser 4 code, the v3 APIs which are gone, and which skill to load for each task |
| [v3-to-v4-migration](skills/v3-to-v4-migration/SKILL.md) | Porting a Phaser 3 game: every removed or renamed API and its v4 replacement |
| [v4-new-features](skills/v4-new-features/SKILL.md) | What's new in Phaser 4.0 to 4.3, and which skill covers each feature |

### Setting up

| Skill | Covers |
| --- | --- |
| [game-setup-and-config](skills/game-setup-and-config/SKILL.md) | The Game Config, choosing a renderer, the WebGL to Canvas fallback, FPS limits, plugins and booting |
| [scale-and-responsive](skills/scale-and-responsive/SKILL.md) | The Scale Manager: fitting the screen, resizing, fullscreen and pixel art scaling |
| [scenes](skills/scenes/SKILL.md) | Scene lifecycle, switching and running Scenes in parallel, passing data and cleaning up |
| [loading-assets](skills/loading-assets/SKILL.md) | The Loader: file types, packs, progress bars, CORS, retries and aborting |

### Game Objects

| Skill | Covers |
| --- | --- |
| [sprites-and-images](skills/sprites-and-images/SKILL.md) | Sprites, Images, textures and frames, and custom Game Object classes |
| [text-and-bitmaptext](skills/text-and-bitmaptext/SKILL.md) | Text, web fonts and BitmapText |
| [graphics-and-shapes](skills/graphics-and-shapes/SKILL.md) | Graphics and Shapes: SDF drawing, gradients, line joins and clean alpha |
| [game-object-components](skills/game-object-components/SKILL.md) | The shared components: tint modes, alpha, blend modes, depth, origin, and which Game Object has which |
| [groups-and-containers](skills/groups-and-containers/SKILL.md) | Groups, Containers and Layers: pools, composite objects and render order |
| [render-textures](skills/render-textures/SKILL.md) | DynamicTexture and RenderTexture: drawing to a texture, snapshots and trails |
| [particles](skills/particles/SKILL.md) | Particle emitters: bursts, trails, explosions and emit zones |

### Motion and time

| Skill | Covers |
| --- | --- |
| [animations](skills/animations/SKILL.md) | Sprite animations from sheets, atlases and Aseprite |
| [tweens](skills/tweens/SKILL.md) | Tweens, chains, easing and staggering |
| [time-and-timers](skills/time-and-timers/SKILL.md) | Timer events, Timelines, time scale and delta time |
| [curves-and-paths](skills/curves-and-paths/SKILL.md) | Curves, Paths and PathFollowers |
| [cameras](skills/cameras/SKILL.md) | Cameras: following, zoom, effects, HUDs and minimaps |

### Input, physics and worlds

| Skill | Covers |
| --- | --- |
| [input-keyboard-mouse-touch](skills/input-keyboard-mouse-touch/SKILL.md) | Keyboard, mouse and touch input, dragging, pointer lock and gamepads |
| [physics-arcade](skills/physics-arcade/SKILL.md) | Arcade Physics: bodies, collision, overlap, platformers and bullets |
| [physics-matter](skills/physics-matter/SKILL.md) | Matter Physics: rigid bodies, shapes, constraints and collision events |
| [tilemaps](skills/tilemaps/SKILL.md) | Tilemaps from Tiled and from data, tile collision, and TilemapGPULayer |
| [audio-and-sound](skills/audio-and-sound/SKILL.md) | Sound: effects, music, audio sprites, and unlocking audio on mobile |

### Rendering

| Skill | Covers |
| --- | --- |
| [filters-and-postfx](skills/filters-and-postfx/SKILL.md) | Filters on Game Objects and Cameras: glow, blur, shadow, and the rest of the list |
| [masks-and-stencils](skills/masks-and-stencils/SKILL.md) | Masking: the Mask filter, Stencil, StencilReference, and the Canvas GeometryMask |
| [lighting](skills/lighting/SKILL.md) | Lights, normal maps, cone lights, self-shadowing and PointLight |
| [custom-rendering](skills/custom-rendering/SKILL.md) | The Shader Game Object, custom filters and render nodes |
| [world3d](skills/world3d/SKILL.md) | World3D: a 3D world in a Game Object, with models built from shapes, 3D lights, a 3D camera, terrain and decals |

### Utilities

| Skill | Covers |
| --- | --- |
| [actions-and-utilities](skills/actions-and-utilities/SKILL.md) | `Phaser.Actions` on many objects at once, and the array, object and string utils |
| [geometry-and-math](skills/geometry-and-math/SKILL.md) | Vectors, geometry, intersections, angles, interpolation and seeded random |
| [data-manager](skills/data-manager/SKILL.md) | The Data Manager and the registry: storing state and listening for changes |
| [events-system](skills/events-system/SKILL.md) | Event emitters, custom events, event constants and removing listeners |

<!-- skills:end -->

## Changes and issues

The skills are written and tested in the [Phaser repo](https://github.com/phaserjs/phaser/tree/master/skills), alongside the engine, where a test checks every API name they use against Phaser's source. This repo is a copy of them, made at each release by `scripts/sync.mjs`.

So please send issues and pull requests to the [Phaser repo](https://github.com/phaserjs/phaser), not this one.

## License

The skills are MIT licensed, like Phaser. See [LICENSE.md](LICENSE.md).

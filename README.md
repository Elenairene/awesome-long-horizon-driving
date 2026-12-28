# Awesome Long-Horizon Driving

A curated list of **long-horizon planning for autonomous driving**: end-to-end driving, route following, world models, vision-language-action (VLA) models, closed-loop benchmarks and industry progress.

**Website:** https://elenairene.github.io/awesome-long-horizon-driving/

<p>
  <a href="https://elenairene.github.io/awesome-long-horizon-driving/"><img src="https://img.shields.io/badge/Live%20site-Open%20the%20research%20atlas-315f49?style=for-the-badge" alt="Open the interactive site"></a>
  <a href="https://github.com/Elenairene/awesome-long-horizon-driving"><img src="https://img.shields.io/github/stars/Elenairene/awesome-long-horizon-driving?style=for-the-badge&label=Star" alt="Star on GitHub"></a>
</p>

<img src="figures/hero.svg" alt="Three difficulties of long-horizon planning: stay consistent, look further ahead, reach the destination." width="600">

## Contents

- [Why is long-horizon planning hard?](#why-is-long-horizon-planning-hard)
- [Milestones](#milestones)
- [Core work](#core-work)
- [Background reading](#background-reading)
- [Benchmarks](#benchmarks)
- [Industry](#industry)
- [Contributing](#contributing)

## Why is long-horizon planning hard?

The route turns right a few hundred metres ahead. A car that only plans the next few seconds can drive safely in the wrong lane until it is too late to turn.

1. **Stay consistent.** The plan is redone many times a second. It should not flip between choices, and small errors should not pile up.
2. **Look further ahead.** Errors grow as predictions reach further, and other road users may do many different things.
3. **Reach the destination.** Today's lane choice decides which turns are still possible later, so the route must shape the plan early.

## Milestones

| Year | Type | Milestone |
|---|---|---|
| 2016 | Industry research | **[DAVE-2 (NVIDIA): steering from camera images](https://arxiv.org/abs/1604.07316)**<br>An end-to-end network maps camera input to steering. This is background, not a route-level navigation result. |
| 2017 | Academic research | **[Conditional Imitation Learning: driving by command](https://arxiv.org/abs/1710.02410)**<br>The policy uses high-level commands to distinguish actions at intersections. |
| 2018 | Industry research | **[ChauffeurNet (Waymo): imitation with route input](https://arxiv.org/abs/1812.03079)**<br>Combines structured inputs including routes with synthesized difficult examples. A research paper, not proof of product deployment. |
| 2019 | Academic research | **[Learning by Cheating: privileged teacher, camera student](https://arxiv.org/abs/1912.12294)**<br>A teacher with privileged information trains a sensor-based driving student in simulated urban navigation. |
| 2021 | Benchmark | **[nuPlan: closed-loop planning benchmark](https://arxiv.org/abs/2106.11810)**<br>A planning benchmark brings logged routes and simulated rollouts to evaluation; reactive and non-reactive setups differ. |
| 2022 | Academic research | **[UniAD: planning-oriented end-to-end driving](https://arxiv.org/abs/2212.10156)**<br>Unifies driving tasks around planning; this milestone is broader than long-route navigation. |
| 2023 | Industry research | **[GAIA-1 (Wayve): generative driving world model](https://arxiv.org/abs/2309.17080)**<br>Studies controllable generation of driving scenes, a distinct capability from executing a route. |
| 2024 | Benchmark | **[NAVSIM: non-reactive evaluation at scale](https://doi.org/10.52202/079017-0902)**<br>Scales planning evaluation on logged scenes using simulation-based metrics, without interactive rollout. |
| 2024 | Industry research | **[EMMA (Waymo): multimodal end-to-end driving model](https://arxiv.org/abs/2410.23262)**<br>A multimodal large language model for driving tasks and planning; it does not disclose the deployed Driver architecture. |
| 2026 | Benchmark | **[Odyssey: long-horizon benchmark with explicit routes](https://arxiv.org/abs/2610.06469)**<br>Evaluates navigation with explicit SD routes and 100-second reconstructed scenarios. |
| 2026 | Academic research | **[NaviDrive: preparing maneuvers along a route](https://arxiv.org/abs/2612.07032)**<br>Connects route-conditioned intent, specialized planning and counterfactual navigation data. |

## Core work

Long-duration planning is part of the problem these works set out to solve.

| Year | Work | Type | Links |
|---|---|---|---|
| 2026 | **MomADv2: Reliable Temporal Memory for End-to-End Driving**<br>Filters historical planning queries by temporal continuity and command consistency to support long-horizon planning. | Long-horizon method | [Paper](https://arxiv.org/abs/2608.23405) · [Code](https://github.com/ADEPT-ORG/MomADv2) |
| 2026 | **StableDrive: Velocity-Aware Selective Memory for Long-Horizon Driving**<br>Limits the influence of stale planning history and supervises how motion evolves within the planning horizon. | Long-horizon method | [Paper](https://arxiv.org/abs/2608.15573) · [Code](https://github.com/pumpkin601/StableDrive) |
| 2026 | **StyleDrive: Long-Horizon Consistent World Models for Multi-Style Driving**<br>Regularizes long imagined rollouts for consistency in world-model reinforcement learning with several driving styles. | Long-horizon method | [Paper](https://arxiv.org/abs/2609.03225) |
| 2026 | **GeRo: Generative Scenario Rollouts for End-to-End Driving**<br>A vision-language-action model rolls future scenes forward autoregressively, with a consistency loss against drift. | Long-horizon method | [Paper](https://arxiv.org/abs/2601.11475) |
| 2026 | **Drive-HWM: Hierarchical World Models for Driving**<br>A slow world model looks far ahead while a fast one generates actions from current observations. | Long-horizon method | [Paper](https://arxiv.org/abs/2609.03572) |
| 2026 | **NaviDrive: Navigation Reasoning with Intent-Specific Experts**<br>Uses an SD route to infer navigation intent and select maneuver experts; introduces counterfactual navigation augmentation. Evaluated on Odyssey and NAVSIM. | Long-horizon method | [Paper](https://arxiv.org/abs/2612.07032) · [Code](https://github.com/IamJiyong/NaviDrive) · [Project](https://iamjiyong.github.io/NaviDrive-Page/) · [Weights/Data](https://github.com/IamJiyong/NaviDrive#Getting-Started) |
| 2026 | **Odyssey: A Closed-Loop Benchmark for Long-Horizon Real-World Driving**<br>Reconstructed 100-second driving scenarios with explicit SD routes; introduces route- and lane-preparation-aware evaluation. | Benchmark & evaluation | [Paper](https://arxiv.org/abs/2610.06469) · [Code](https://github.com/SNU-ADR/Odyssey) · [Project](https://snu-adr.github.io/Odyssey-Page/) |
| 2026 | **SNG-VLA: Unveiling the Surprising Efficacy of Navigation Understanding**<br>Studies weak reliance on navigation inputs and combines navigation paths with turn-by-turn guidance to connect global and local planning. | Long-horizon method | [Paper](https://doi.org/10.1109/ICRA57385.2026.11697476) · [Project](https://fudan-magic-lab.github.io/SNG-VLA-web/) |
| 2026 | **DeepSight: Long-Horizon World Modeling via Latent States Prediction**<br>Predicts latent future BEV representations and combines world modeling with text reasoning; evaluated in Bench2Drive. | Long-horizon method | [Paper](https://arxiv.org/abs/2605.10564) · [Code](https://github.com/hotdogcheesewhite/DeepSight) |
| 2026 | **RiSE-Drive: Risk-Sensitive Long-Horizon Candidate Evaluation**<br>Studies uncertainty-aware selection among trajectory candidates using lower-tail risk and branch instability, evaluated in NAVSIM and HUGSIM. | Long-horizon method | [Paper](https://doi.org/10.1145/3767308.3836337) |
| 2026 | **GraphWorld: Long-Horizon Planning with World Models for End-to-End Autonomous Driving**<br>Combines an ego-centric interaction graph and latent world-state conditioning for longer-horizon trajectory planning. Long-horizon prediction is not itself route completion. | Long-horizon method | [Paper](https://arxiv.org/abs/2606.16274) · [Code](https://github.com/modaxiansheng/GraphWorld) |
| 2025 | **CogDriver: Temporally Coherent Planning with Cognitive Inertia**<br>Uses sparse temporal memory and narrative annotations to keep intent stable through multi-step maneuvers. | Long-horizon method | [Paper](https://arxiv.org/abs/2509.00789) · [Code](https://github.com/ocean-luna/CogDriver) · [Project](https://ocean-luna.github.io/CogDriver/) |
| 2025 | **NavigScene: Bridging Local Perception and Global Navigation for Beyond-Visual-Range Autonomous Driving**<br>Investigates how local scene understanding can be connected to navigation beyond the current field of view. | Long-horizon method | [Paper](https://doi.org/10.1145/3746027.3755341) |
| 2025 | **Epona: Autoregressive Diffusion World Model for Autonomous Driving**<br>Autoregressive visual world modeling integrates trajectory prediction and long-duration generation; route-level capability requires separate evaluation. | Long-horizon method | [Paper](https://doi.org/10.1109/ICCV51701.2025.02527) · [Code](https://github.com/Kevin-thu/Epona) · [Project](https://kevin-thu.github.io/Epona/) |

## Background reading

Relevant planners, world models, language-action models and benchmarks that do not centre on long-horizon planning.

| Year | Work | Area | Links |
|---|---|---|---|
| 2026 | **RoG-DAgger: Rollout-Guided Post-Training**<br>Post-trains a driving policy in states it reaches itself to reduce accumulating closed-loop errors. | Planning foundations | [Paper](https://arxiv.org/abs/2608.24525) |
| 2026 | **NaviHydra: Closing the Navigation Compliance Gap in End-to-end Autonomous Driving**<br>Studies alternative navigation commands at intersections; introduces the NavControl dataset, navigation compliance and controllability measures. | Navigation & route | [Paper](https://doi.org/10.1109/IROS61738.2026.11776636) · [Code](https://github.com/hanfeng-wu/NavControl) · [Project](https://hanfeng-wu.github.io/closing/) |
| 2026 | **LaWanle: Why Can’t Leading Driving Models Make a Simple Turn?**<br>Studies closed-loop turn failures, sensitivity to initial heading and recovery via closed-loop post-training across reconstructed simulators. | Benchmark & evaluation | [Paper](https://arxiv.org/abs/2611.32650) |
| 2025 | **ORION: Vision-Language Instructed Action Generation**<br>Aggregates long-term history with language-model reasoning and a generative trajectory planner. | VLA & reasoning | [Paper](https://arxiv.org/abs/2503.19755) · [Code](https://github.com/xiaomi-mlab/Orion) · [Project](https://xiaomi-mlab.github.io/Orion/) |
| 2025 | **Echo Planning: From Observations to Trajectories and Back**<br>Enforces cycle consistency between predicted trajectories and the current scene representation. | Planning foundations | [Paper](https://arxiv.org/abs/2505.18945) · [Code](https://github.com/JT-Sun/EchoP) |
| 2025 | **CarPlanner: Consistent Auto-regressive Trajectory Planning**<br>Auto-regressive, temporally consistent trajectory generation trained with reinforcement learning. | Planning foundations | [Paper](https://arxiv.org/abs/2502.19908) |
| 2025 | **LEAD: Minimizing Learner-Expert Asymmetry in Driving**<br>Shows that expert-student mismatch, including under-specified navigation intent, limits closed-loop imitation. | Navigation & route | [Paper](https://arxiv.org/abs/2512.20563) · [Code](https://github.com/autonomousvision/lead) |
| 2025 | **STAGE: Long-Horizon Driving-Scene Generation**<br>Autoregressive video world model aimed at temporal consistency over long sequences. | World models | [Paper](https://arxiv.org/abs/2506.13138) · [Project](https://4dvlab.github.io/STAGE/) |
| 2025 | **SSR: Navigation-Guided Sparse Scene Representation**<br>Navigation-guided sparse tokens represent task-relevant scene information; evaluated in nuScenes and CARLA Town05 Long. | Navigation & route | [Paper](https://arxiv.org/abs/2409.18341) · [Code](https://github.com/PeidongLi/SSR) |
| 2025 | **MomAD: Don’t Shake the Wheel**<br>Uses temporal trajectory and perception momentum to improve planning consistency; temporal stability supports but does not establish route-level navigation. | Planning foundations | [Paper](https://doi.org/10.1109/CVPR52734.2025.02089) · [Code](https://github.com/adept-thu/MomAD) |
| 2025 | **DriveTransformer: Unified Transformer for Scalable End-to-End Autonomous Driving**<br>Uses sparse task queries and streaming temporal processing, with nuScenes and Bench2Drive evaluation. | Planning foundations | [Paper](https://arxiv.org/abs/2503.07656) · [Code](https://github.com/Thinklab-SJTU/DriveTransformer) |
| 2025 | **Orbis: Overcoming Challenges of Long-Horizon Prediction in Driving World Models**<br>Examines long-horizon prediction in driving world models; a long video horizon and successful route following are different claims. | World models | [Paper](https://arxiv.org/abs/2507.13162) · [Code](https://github.com/lmb-freiburg/orbis) · [Project](https://lmb-freiburg.github.io/orbis.github.io/) |
| 2025 | **ReCogDrive: A Reinforced Cognitive Framework for End-to-End Autonomous Driving**<br>Uses vision-language-action reasoning and reinforcement learning for driving; route-level navigation should be checked in the specific evaluation protocol. | VLA & reasoning | [Paper](https://arxiv.org/abs/2506.08052) · [Code](https://github.com/xiaomi-research/recogdrive) |
| 2025 | **Alpamayo-R1: Bridging Reasoning and Action Prediction**<br>NVIDIA research combines causal reasoning with trajectory prediction for long-tail scenarios, reporting simulation and on-vehicle tests; route-level performance is a separate question. | VLA & reasoning | [Paper](https://arxiv.org/abs/2511.00088) · [Code](https://github.com/NVlabs/alpamayo) · [Weights/Data](https://github.com/NVlabs/alpamayo#frequently-asked-questions) |
| 2025 | **SimLingo: Vision-Only Closed-Loop Driving with Language-Action Alignment**<br>Combines closed-loop driving with language understanding and action alignment; evaluated on Bench2Drive. | VLA & reasoning | [Paper](https://doi.org/10.1109/CVPR52734.2025.01120) · [Code](https://github.com/RenzKa/simlingo) · [Project](https://katrinrenz.de/simlingo/) |
| 2025 | **DiffusionDrive: Truncated Diffusion Model for End-to-End Autonomous Driving**<br>A diffusion-based trajectory planner; trajectory generation is foundational but does not by itself establish long-route navigation. | Planning foundations | [Paper](https://doi.org/10.1109/CVPR52734.2025.01124) · [Code](https://github.com/hustvl/DiffusionDrive) |
| 2025 | **SparseDrive: End-to-End Autonomous Driving via Sparse Scene Representation**<br>A sparse representation for perception and planning; useful for studying the planning backbone and later navigation adaptations. | Planning foundations | [Paper](https://doi.org/10.1109/ICRA55743.2025.11128800) · [Code](https://github.com/swc-17/SparseDrive) |
| 2025 | **HUGSIM: A Real-Time, Photo-Realistic and Closed-Loop Simulator**<br>A reconstruction-based simulator for closed-loop driving evaluation; visual fidelity does not eliminate simulator validity limits. | Benchmark & evaluation | [Paper](https://doi.org/10.1109/TPAMI.2025.3647952) · [Code](https://github.com/hyzhou404/HUGSIM) · [Project](https://xdimlab.github.io/HUGSIM/) · [Weights/Data](https://huggingface.co/datasets/XDimLab/HUGSIM) |
| 2024 | **Vista: A Generalizable Driving World Model**<br>A driving world-model direction for controllable visual simulation; simulation fidelity and route planning success must be evaluated separately. | World models | [Paper](https://doi.org/10.52202/079017-2906) · [Code](https://github.com/OpenDriveLab/Vista) · [Project](https://vista-demo.github.io/) |
| 2024 | **EMMA: End-to-End Multimodal Model for Autonomous Driving**<br>Waymo research explores a multimodal model for driving-related tasks and planning. The research paper does not establish the architecture of Waymo’s deployed service. | VLA & reasoning | [Paper](https://arxiv.org/abs/2410.23262) |
| 2024 | **LMDrive: Closed-Loop End-to-End Driving with Large Language Models**<br>Integrates language instructions and sensor observations for closed-loop driving in CARLA. | VLA & reasoning | [Paper](https://doi.org/10.1109/CVPR52733.2024.01432) · [Code](https://github.com/opendilab/LMDrive) |
| 2024 | **NAVSIM: Data-Driven Non-Reactive Autonomous Vehicle Simulation and Benchmarking**<br>A scalable, non-reactive evaluation paradigm using recorded scenes and simulation-derived metrics; not a continuous interactive route rollout. | Benchmark & evaluation | [Paper](https://doi.org/10.52202/079017-0902) · [Code](https://github.com/autonomousvision/navsim) |
| 2024 | **Bench2Drive: Towards Multi-Ability Benchmarking of Closed-Loop End-To-End Autonomous Driving**<br>Evaluates multiple driving abilities in closed-loop CARLA scenarios; findings depend on the route and benchmark protocol. | Benchmark & evaluation | [Paper](https://doi.org/10.52202/079017-0025) · [Code](https://github.com/Thinklab-SJTU/Bench2Drive) · [Project](https://thinklab-sjtu.github.io/Bench2Drive/) |
| 2024 | **End-to-End Autonomous Driving: Challenges and Frontiers**<br>A broad survey of end-to-end driving, useful context for identifying the route-following subset rather than a dedicated long-range navigation review. | Survey | [Paper](https://doi.org/10.1109/TPAMI.2024.3435937) · [Project](https://github.com/OpenDriveLab/End-to-end-Autonomous-Driving) |
| 2023 | **GAIA-1: A Generative World Model for Autonomous Driving**<br>Wayve research on controllable generative driving video from multimodal inputs; not evidence that the model is a deployed driving policy. | World models | [Paper](https://arxiv.org/abs/2309.17080) |
| 2023 | **UniAD: Planning-oriented Autonomous Driving**<br>A planning-oriented architecture connecting perception, prediction and planning tasks; a foundational E2E baseline rather than proof of long-range route competence. | Planning foundations | [Paper](https://doi.org/10.1109/CVPR52729.2023.01712) · [Code](https://github.com/OpenDriveLab/UniAD) · [Project](https://opendrivelab.github.io/UniAD/) |
| 2023 | **VAD: Vectorized Scene Representation for Efficient Autonomous Driving**<br>Vectorized scene representations for end-to-end perception and planning, widely used as a foundation for later methods. | Planning foundations | [Paper](https://doi.org/10.1109/ICCV51070.2023.00766) · [Code](https://github.com/hustvl/VAD) |
| 2023 | **InterFuser: Safety-Enhanced Autonomous Driving Using Interpretable Sensor Fusion Transformer**<br>An interpretable sensor-fusion driving agent with explicit safety-oriented structures and closed-loop evaluations. | Planning foundations | [Paper](https://arxiv.org/abs/2207.14024) · [Code](https://github.com/opendilab/InterFuser) |
| 2023 | **Rethinking the Open-Loop Evaluation of End-to-End Autonomous Driving in nuScenes**<br>Investigates limitations and protocol choices in open-loop planning evaluation; useful when comparing reported trajectory metrics. | Benchmark & evaluation | [Paper](https://arxiv.org/abs/2305.10430) · [Code](https://github.com/E2E-AD/AD-MLP) |
| 2022 | **TransFuser: Imitation with Transformer-Based Sensor Fusion**<br>Fuses camera and LiDAR features for imitation-based autonomous driving in CARLA; important as a closed-loop baseline. | Planning foundations | [Paper](https://doi.org/10.1109/TPAMI.2022.3200245) · [Code](https://github.com/autonomousvision/transfuser) |
| 2021 | **nuPlan: A Closed-Loop ML-Based Planning Benchmark**<br>A large-scale planning benchmark with logged maps and sensor data and closed-loop simulation, including reactive evaluation options. | Benchmark & evaluation | [Paper](https://arxiv.org/abs/2106.11810) · [Code](https://github.com/motional/nuplan-devkit) |
| 2019 | **Learning by Cheating**<br>A privileged-information teacher and sensor-based student for learning driving policies in simulation. | Planning foundations | [Paper](https://arxiv.org/abs/1912.12294) · [Code](https://github.com/dotchen/LearningByCheating) |
| 2018 | **Variational End-to-End Navigation and Localization**<br>Predicts control from camera input and a road map, enabling point-to-point navigation and localization. | Navigation & route | [Paper](https://arxiv.org/abs/1811.10119) |
| 2018 | **End-to-End Learning of Driving Models with Surround-View Cameras and Route Planners**<br>An early route-planner-conditioned end-to-end driving study, useful historical context for route input and camera-based driving. | Navigation & route | [Paper](https://doi.org/10.1007/978-3-030-01234-2_27) |

## Benchmarks

| Benchmark | Setting | Description |
|---|---|---|
| [Odyssey](https://snu-adr.github.io/Odyssey-Page/) | RECONSTRUCTED · CLOSED LOOP · ROUTE | 100 scenarios from 100-second nuPlan logs, explicit SD routes and route-aware metrics including RouteDS and pre-lane-change score. Traffic-reactivity setting matters. |
| [NAVSIM](https://github.com/autonomousvision/navsim) | LOG-BASED · NON-REACTIVE | Candidate trajectories are scored using short-horizon simulation-derived metrics on recorded scenes. PDMS and EPDMS differ by protocol/version; neither is a continuous interactive journey. |
| [nuPlan](https://www.nuscenes.org/nuplan) | LOG-BASED · CLOSED LOOP | Planning benchmark with simulation and logged map context. Check whether agents react, the sensor configuration, route length and scoring setup. |
| [Bench2Drive](https://github.com/Thinklab-SJTU/Bench2Drive) | CARLA · CLOSED LOOP | Multi-ability driving evaluation in CARLA. Route completion and infractions should be read with simulator, traffic, and route settings. |
| [HUGSIM](https://github.com/hyzhou404/HUGSIM) | RECONSTRUCTED · CLOSED LOOP | Photorealistic reconstruction-based simulation with interactive driving. Rendering realism, traffic behavior and scenario selection each affect external validity. |
| [nuScenes planning](https://www.nuscenes.org/) | LOG-BASED · OPEN LOOP | Widely used for short-horizon trajectory error and collision analysis. Evaluate exact horizons, annotation and masking conventions; it is not a closed-loop route-success test. |

## Industry

### Core

- **Tesla**: Full Self-Driving (Supervised) is a driver-assistance product: the driver must remain attentive and ready to take over. A product name or end-to-end claim should not be equated with an unsupervised robotaxi or a verified route-level safety result. [Owner’s manual](https://www.tesla.com/ownersmanual/modely/en_us/GUID-2CB60804-9CEA-4F4B-8B04-09B991368DC5.html) · [Official product guidance](https://www.tesla.com/support/full-self-driving-supervised) · [Tesla AI](https://www.tesla.com/AI)

### Related research

- **Wayve**: LINGO-2 presents language-connected end-to-end driving research; GAIA-1 studies a generative driving world model. Neither source alone establishes commercial deployment, independent safety performance, or route-level equivalence to a public benchmark. [LINGO-2 technical article](https://wayve.ai/thinking/lingo-2-driving-with-language/) · [GAIA-1 paper](https://arxiv.org/abs/2309.17080)
- **Waymo**: EMMA investigates an end-to-end multimodal model for driving-related tasks. It is an important industry research result, but the paper is not evidence that the deployed Waymo Driver uses EMMA or is a single end-to-end network. [EMMA paper](https://arxiv.org/abs/2410.23262) · [Waymo research](https://waymo.com/research/)
- **NVIDIA**: Alpamayo-R1 studies reasoning and action prediction for long-tail driving; OmniDreams investigates generative closed-loop simulation. These research artifacts and simulator claims should not be treated as proof of a production vehicle deployment. [Alpamayo 1.5 model card](https://huggingface.co/nvidia/Alpamayo-1.5-10B) · [Alpamayo-R1 paper](https://arxiv.org/abs/2511.00088) · [OmniDreams paper](https://arxiv.org/abs/2606.03159)
- **Xiaomi Research**: ReCogDrive studies a reinforced cognitive driving framework and provides an official repository. Its reported benchmark results are research evidence, not a disclosure of a specific production vehicle stack. [ReCogDrive paper](https://arxiv.org/abs/2506.08052) · [Official implementation](https://github.com/xiaomi-research/recogdrive)

## Contributing

Missing a paper or a code link? Please open an issue or a pull request. Add an entry to `papers` in `data.js`, then run `node tools/build_readme.js`. Link official repositories only.

To preview the site locally: `python3 -m http.server 8000`, then open http://localhost:8000.

## Notes

This is an independently curated resource, not affiliated with the authors or companies listed. Summaries are mostly based on abstracts and may contain errors or omissions, and the list is not exhaustive. A missing code link does not mean the code is unavailable. Reported results have not been independently verified. Figures in `figures/` are original schematics, not figures from the papers. Third-party works remain subject to their owners' licenses.

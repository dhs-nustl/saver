---
title: Unmanned ground vehicles for emergency response
report_type: Assessment report
categories:
  - Unmanned Ground Vehicles
  - Police
  - Fire
date: 2026-07-15
description: Seven responders drove three robots through a victim search, a hazmat spill and a rubble pile. Here is how each one performed, and where each one fell short.
excerpt: Responders scored three medium-sized ground robots on 20 criteria across a victim search, a hazmat spill and a building collapse.
image: uploads/ugv-cover.jpg
image_alt_text: A tracked robot climbing outdoor steps and two four-legged robots on rocks and indoors
eyebrow: Hands-on assessment
file: /uploads/ugv_assessment.pdf
facts:
  - Tested August 18 to 21, 2025
  - EPA Region 2 Laboratory, Edison, New Jersey
  - 7 responder evaluators
  - 3 robots, 20 criteria
  - FEMA AEL 03OE-07-ROBT
video_url: https://www.dhs.gov/medialibrary-assets/assets/videos/13ac0165-1f22-4977-b5f4-7813f7f3bb66/26_0602_st_multifunctional_unmanned_ground_vehicles_for_emergency_response_assessment_report.mp4
video_caption: Watch the 9 minute assessment summary.
products_intro: What each robot is, what evaluators found when they used it, and what to weigh before buying.
products:
  - name: PackBot 525
    maker: Teledyne FLIR
    kind: Tracked robot, about 75 lb
    image: /uploads/ugv-packbot.jpg
    image_alt: Teledyne FLIR PackBot 525, a tracked robot with a folding manipulator arm and camera mast
    overall: 4.0
    scores:
      - {category: Capability, score: 4.0}
      - {category: Usability, score: 3.9}
      - {category: Deployability, score: 3.9}
      - {category: Affordability}
      - {category: Maintainability}
    price: $296,400
    summary: A tracked robot with a very capable arm and the sharpest camera of the three. Evaluators found it intuitive and quick to learn, and every one of them said it was easy to deploy. Its main gaps were autonomous functions and some control and video lag.
    strengths:
      - Precise, highly rated arm (4.7)
      - Sharpest camera image (4.7)
      - Fast, with easy speed control (4.6)
      - Long, hot-swappable battery life (4.3)
      - Ready to run in about two minutes
    tradeoffs:
      - Limited autonomous functionality (2.9)
      - Some control and video lag (3.1)
      - Two-way audio failed while moving
      - Battery swaps need a hand tool
    highest_rated: Arm articulation, camera visual acuity, speed
    lowest_rated: Autonomous functionality, latency
    findings:
      - heading: Arm
        body: |-
          - **Articulation exceeded most evaluators' expectations (4.7).** In practice they opened zippers and drawers and stacked cups. The gripper's pivot and pressure indicator helped with fine work.
          - **Strength met all expectations (4.0); reach met most or all (3.7).** One evaluator noticed the robot tended to tip forward with the arm fully extended.
          - Two evaluators thought the arm-mounted camera, and the number and placement of arm joints, could limit the arm in tight spaces.
      - heading: Cameras
        body: |-
          - **The pan-tilt-zoom camera exceeded expectations (4.7).** Evaluators called out its zoom, automatic gain in changing light, and image clarity.
          - Field of view drew mixed ratings (3.6). Some found it better than their agency's current robots; others wanted a rear or wider-angle camera.
      - heading: Getting around
        body: |-
          - **Fast and easy to throttle (4.6).** Top speed is about 8 mph.
          - Maneuverability ranged from meeting most to exceeding expectations (3.9). It got into tight spaces and over difficult obstacles better than some expected.
          - It tipped over on the rubble pile, then **righted itself using its arm**.
      - heading: Autonomy
        score: 2.9
        body: |-
          - Its lowest score. Ratings ran from meeting none to meeting all expectations.
          - Some evaluators found the preprogrammed motions and custom "poses" very helpful. Two did not count poses as true autonomy and scored it low.
      - heading: Radio, range and audio
        body: |-
          - Most said command and control met all their expectations (4.0); operating range exceeded or met all of them (4.3).
          - A few saw some lag and interference with several robots close together (RF interoperability 3.6).
          - Two-way audio with the mock victim was clear when the robot stood still but **not while it moved**. Evaluators suggested noise cancelling.
      - heading: Battery and modularity
        body: |-
          - Most rated the battery as exceeding expectations (4.3), citing hot-swapping and up to eight hours with four batteries. Two wanted swaps that don't need a hand tool.
          - Changing the battery, removing the flippers and installing a sensor payload met most to more than all expectations (modularity 4.0).
      - heading: Usability
        score: 3.9
        body: |-
          <figure><img src="/uploads/ugv-packbot-tablet.jpg" alt="An evaluator's hand on the PackBot's rugged touch-screen tablet showing the robot's camera view" loading="lazy"><figcaption>The PackBot is driven from a rugged touch-screen tablet and a gaming-style controller.</figcaption></figure>

          - **Intuitive and easy to learn (ease of use 4.4).** Evaluators liked the familiar gaming-style controller.
          - The user interface met or exceeded expectations for all but one evaluator (4.3), who found there were many menus to navigate. Others asked for better warning indicators and a larger screen.
          - Some saw lag in the controls, others in the camera feed (latency 3.1).
      - heading: Deployability
        score: 3.9
        body: |-
          - **Every evaluator said deployment met all their expectations.** It was ready to run in a little over two minutes.
          - At about 75 lb, one person can carry and deploy it. Its carrying case, though, is very large and would likely not be used in the field.
    claimed_topic: battery
    claimed: Up to 8 hours with four hot-swappable batteries.
    tested: Most evaluators said battery performance exceeded expectations. Two wanted swaps that did not need a tool.
  - name: Spot
    maker: Boston Dynamics
    kind: Four-legged robot, about 100 lb as tested
    image: /uploads/ugv-spot.jpg
    image_alt: Boston Dynamics Spot, a four-legged robot with an arm, standing on outdoor steps
    overall: 3.7
    scores:
      - {category: Capability, score: 3.7}
      - {category: Usability, score: 3.6}
      - {category: Deployability, score: 3.8}
      - {category: Affordability}
      - {category: Maintainability}
    price: $325,000
    summary: A nimble four-legged robot that climbed stairs and crossed rubble smoothly. Evaluators liked its controller, camera views and quick setup, and saw it as adaptable to many missions. Short battery runtime and unreliable two-way audio held it back.
    strengths:
      - Smooth stairs, rubble and tight spaces (maneuverability 4.0)
      - Highly rated controller (4.4), runs on any compatible Android device
      - Wide camera view (4.1)
      - Quick setup and tool-free payload swaps
    tradeoffs:
      - Weakest two-way communications (2.3)
      - Shortest runtime, not hot-swappable (battery 2.9)
      - Arm camera blocked when holding objects
      - Some controls buried in submenus
    highest_rated: Speed, controller, camera field of view
    lowest_rated: Two-way communications, battery
    findings:
      - heading: Arm
        body: |-
          <figure><img src="/uploads/ugv-spot-door-view.jpg" alt="Spot's camera view of its gripper reaching for a door handle" loading="lazy"><figcaption>Spot's camera view as an evaluator tries to open a door remotely.</figcaption></figure>

          - **Articulation was rated highly (3.9)** for flexibility and precision, and preset arm motions sped up control.
          - Fine control was hard during delicate tasks, and two evaluators found the gripper controls confusing.
          - **The arm camera's view was blocked when the arm held an object**, which limited situational awareness.
          - Reach and strength met most expectations (3.3 each). It struggled to lift with the arm fully extended, and lifting a 10 lb bag made the robot unstable.
      - heading: Cameras
        body: |-
          - Pan-tilt-zoom and body cameras were praised for zoom, color accuracy and stability on the move (visual acuity 3.7).
          - **The rear-mounted PTZ camera gave an excellent field of view (4.1)**, though the gripper sometimes blocked it.
          - Several evaluators saw pixelation and lower image quality in low light.
      - heading: Getting around
        body: |-
          - **Maneuverability was its highest rated criterion (4.0).** Nearly all evaluators said it exceeded expectations on stairs, uneven terrain, rubble and concrete, keeping its balance even at speed.
          - At about 3 mph, speed suited its missions (4.4). Several asked for a faster "sprint" mode for tactical work.
      - heading: Autonomy
        score: 3.9
        body: |-
          - Obstacle avoidance and stair climbing impressed evaluators; it placed its feet precisely.
          - **Autonomous door opening in low light was unreliable.** Evaluators said dependable, repeatable door opening would be a big operational gain.
          - Self-righting was mixed: one evaluator succeeded in only one of three tries, while others recovered every time.
      - heading: Radio, range and audio
        body: |-
          <figure><img src="/uploads/ugv-spot-microphone.jpg" alt="An evaluator holds Spot's tablet controller up to his mouth to speak through the robot" loading="lazy"><figcaption>Evaluators found the tablet microphone awkward to speak into.</figcaption></figure>

          - **A strong, stable link with full video and control out to about 500 feet** (command and control 3.9, range 4.0).
          - Minor lag and interference when several robots ran at once (RF interoperability 3.7).
          - **Two-way audio was inconsistent (2.3).** It sometimes worked one way only and degraded while moving. The tablet's microphone placement was awkward, and its speaker was too quiet for noisy scenes.
      - heading: Battery and modularity
        body: |-
          - Tool-free battery swaps were convenient, but **every evaluator said runtime often fell short of the 90 minutes** in the specifications (battery 2.9).
          - Evaluators flagged the lack of hot-swapping and the proprietary batteries, and preferred standard military batteries such as the BB-2590 for long search-and-rescue and tactical missions.
          - **The single-bolt payload mount made swaps quick** (modularity 4.0).
      - heading: Usability
        score: 3.6
        body: |-
          - Most could operate it confidently after a short lesson (ease of use 4.0). One said full proficiency would take extensive practice.
          - The interface was generally straightforward (3.6), but important controls were buried in submenus, switching modes sometimes dropped functions, and the screen was too dim in direct sunlight.
          - Four evaluators noticed intermittent lag, more so near concrete structures (latency 3.4). At times the robot seemed to get ahead of the operator.
      - heading: Deployability
        score: 3.8
        body: |-
          - Quick to power on, connect and get ready. A few evaluators had to repeat the tablet pairing.
          - Compact and well balanced. One person can deploy it, but evaluators preferred two for safety, and suggested a front grab handle for easier lifting.
    claimed_topic: battery
    claimed: Runs up to 90 minutes per charge.
    tested: Every evaluator said runtime often fell short of 90 minutes during the scenarios.
  - name: Vision 60
    maker: Ghost Robotics
    kind: Four-legged robot, about 130 lb
    image: /uploads/ugv-vision60.jpg
    image_alt: Ghost Robotics Vision 60, a four-legged robot with an arm, standing in a dim warehouse
    overall: 3.0
    scores:
      - {category: Capability, score: 3.0}
      - {category: Usability, score: 2.4}
      - {category: Deployability, score: 3.5}
      - {category: Affordability}
      - {category: Maintainability}
    price: $293,000 to $306,000
    summary: A rugged four-legged robot with the cleanest radio performance and the clearest two-way audio of the three. It booted quickly and reached places tracked robots could not. Evaluators struggled with its software, arm control and autonomous modes.
    strengths:
      - Only robot with no radio interference near others (4.0)
      - Good operational range (3.9)
      - Loud, clear two-way audio (3.9)
      - Fast, up to 7 mph, and quick to power up
    tradeoffs:
      - Hard-to-use interface (2.0)
      - Underdeveloped autonomy (1.5)
      - Arm blocked the camera view (field of view 2.4)
      - Noticeable lag (2.4)
    highest_rated: RF interoperability, operational range, two-way communications
    lowest_rated: User interface, autonomous functionality, camera field of view, latency
    findings:
      - heading: Arm
        body: |-
          - **The arm met only some expectations** (articulation 2.9, reach 2.7, strength 2.6). Control needed too much mode switching, and the robot's self-balancing threw off precise gripper positioning.
          - The arm could not reach the ground while the robot stood, and handling objects near and far from the body was hard. **In one case the robot pushed itself over opening a door.**
          - Tested at its rated 10 lb limit, some evaluators saw motors overheat and grip strength fall short.
      - heading: Cameras
        body: |-
          <figure><img src="/uploads/ugv-vision60-controller.jpg" alt="Vision 60 handheld controller showing a split screen of camera views" loading="lazy"><figcaption>The Vision 60 controller's split-screen camera view while picking up an object.</figcaption></figure>

          - **Image quality was excellent in different lighting** (visual acuity 3.6).
          - The arm sometimes blocked the PTZ camera, creating blind spots that forced operators to reposition the robot (field of view 2.4).
          - Gripper and arm cameras sometimes stopped working and needed a full reset of robot and tablet.
      - heading: Getting around
        body: |-
          - It reached places tracked robots could not, but **tipped on stairs and uneven ground** (maneuverability 2.9). Stair climbing was slow and took practice.
          - It moved well across open terrain outdoors and could right itself after tipping.
          - **Top speed of up to 7 mph impressed evaluators** (3.7), though it drifted sideways and was hard to control at high speed.
      - heading: Autonomy
        score: 1.5
        body: |-
          - Most evaluators found the autonomous modes underdeveloped or inconsistent. It did not reliably finish stair climbs in autonomous mode and once struggled to self-right on flat concrete.
          - Sentry mode, which uses lidar and cameras to watch an area, worked correctly.
      - heading: Radio, range and audio
        body: |-
          - **The only platform that collectively met all expectations for RF interoperability (4.0)**, with no interference even with several robots nearby. One evaluator praised its compatibility with many radios.
          - Range met all expectations (3.9). Command and control ranged from some to all expectations (3.1), with lag and brief signal drops inside buildings or far from the radio.
          - **Two-way audio was loud and clear** indoors and out (3.9).
      - heading: Battery and modularity
        body: |-
          - The three-hour runtime rated well (3.3), but removing the battery needs a tool, which slowed rapid response.
          - Swapping parts sometimes took two people and recalibration; others found payloads easy to change (modularity 3.0).
          - The proprietary controller felt limiting next to more universal options (controller 2.9). Some asked for extra joysticks or customizable inputs.
      - heading: Usability
        score: 2.4
        body: |-
          - Evaluators expected a steep learning curve (ease of use 2.9). Routine actions took many steps across tabs and settings.
          - **The interface was its lowest score (2.0).** Evaluators called it clunky and unreliable, the display too small and split, with too many menus. One said the software problems would keep them from choosing it for field use.
          - Five said lag met only some expectations (latency 2.4), especially when driving and using the arm at once. **Once, the robot kept moving after the video froze.**
      - heading: Deployability
        score: 3.5
        body: |-
          - Booted quickly with no major setup or connection problems (3.6).
          - Evaluators suggested a leg lock or quick release to make it easier to carry when powered off (portability 3.4).
    claimed_topic: battery
    claimed: Hot-swappable batteries with about 3 hours of runtime.
    tested: Evaluators rated the runtime well, but said the tool-required removal slowed rapid response.
specs_csv: /uploads/ugv-specs.csv
scores_intro: |-
  Responders scored each robot on 20 criteria that a responder focus group chose and weighted. Scores run from 1 to 5. The overall score is a weighted average: each criterion's average score is multiplied by its weight, and the total is divided by the sum of the weights. Each robot has real tradeoffs, so compare the criteria that matter for your missions.

  PackBot 525 had the top score on most criteria. Spot led on autonomous functionality (3.9), maneuverability (4.0), camera field of view (4.1) and latency (3.4), and Vision 60 on RF interoperability (4.0). PackBot 525 and Spot tied on controller, modularity and portability.
scores_csv: /uploads/ugv-scores.csv
methodology: |-
  The assessment followed a SAVER process in two stages: first a focus group of responders decided what to test and how, then a different group of responders tested the robots.

  ### Stage 1: Responders decided what matters

  In December 2024, nine responders with at least a year of hands-on UGV experience met at NUSTL in New York City. Five came from law enforcement and four from the fire service and hazmat, from California, Colorado, Florida, Maryland, Nevada, New York, Oklahoma, Texas and Washington. Their experience ranged from 1 to 20 years.

  Together they named the jobs they use ground robots for (situational awareness, reconnaissance, threat assessment, moving objects, communications and data gathering) and turned those jobs into **21 evaluation criteria**. Each criterion got a weight from 1 to 5:

  | Weight | What it means |
  | :---: | --- |
  | 5 | "I would never consider buying a product that does not meet my expectations of this criterion." |
  | 4 | "I would be hesitant to buy a product that does not meet my expectations." |
  | 3 | "Meeting my expectations would strongly influence my decision to buy." |
  | 2 | "Meeting my expectations would influence my decision to buy." |
  | 1 | "Other things being equal, meeting my expectations may influence my decision." |

  <div class="report-callout">

  **Seven must-haves (weight 5):** arm reach, arm strength, autonomous functionality, command and control communication, latency, maneuverability and operating range.

  </div>

  The group rated **capability** the most important SAVER category, followed by **usability** and **deployability**. They found nothing in **affordability** or **maintainability** that could be tested hands-on, so price, warranty and similar details are listed as specifications instead. The "training" criterion was later dropped because it could not be scored fairly in the field, leaving 20.

  ### What we could not test

  Some details matter to buyers but cannot be judged in the field. The focus group asked agencies to get these from vendors instead:

  - Battery life and charge time (0 to 100%)
  - What happens if the robot loses communication: does it return home or backtrack?
  - Whether it can be tethered, and how much it can tow
  - IP rating and operating temperature range
  - Durability and reliability testing
  - Security measures, data logging and removable storage
  - Software interfaces (APIs) for sharing data with other systems
  - Total cost: training, maintenance, warranty terms and length, sensor integration, customer support and loaner policy

  ### Which robots qualified

  The focus group was most interested in comparing legged and tracked robots. From their advice and the market survey, the test team required each robot to:

  - Be medium-sized, legged or tracked
  - Need no more than two people to deploy
  - Comply with Section 889 of the FY2019 National Defense Authorization Act
  - Climb stairs, including switchback staircases
  - Have a manipulator arm for doors and objects
  - Accept sensors such as electro-optical/infrared, thermal, gas and CBRN detectors
  - Run on rechargeable, swappable battery packs

  Three robots were chosen: the **Teledyne FLIR PackBot 525**, the **Boston Dynamics Spot** (platform and sensors provided by RADeCO, Inc.) and the **Ghost Robotics Vision 60**.

  ### Stage 2: Four days of hands-on testing

  From August 18 to 21, 2025, seven responders tested the robots at the U.S. Environmental Protection Agency Region 2 Laboratory in Edison, New Jersey. They came from law enforcement (California and Nevada), the fire service (New York and Washington), the military (New Jersey) and a DHS component (Texas).

  For each robot, evaluators had a vendor-led practice session, a **timed deployment** (unloading, powering up and readying the robot), three scenarios, then a scored debrief. Two units of each robot were available, each carrying different payloads.

  <div class="report-photos">
  <figure><img src="/uploads/ugv-scenario-office.jpg" alt="An office corridor with cubicles and scattered boxes" loading="lazy"><figcaption><b>Victim search.</b> Building 10, an empty multistory office building.</figcaption></figure>
  <figure><img src="/uploads/ugv-scenario-warehouse.jpg" alt="A dim warehouse floor with barrels and props" loading="lazy"><figcaption><b>Hazmat spill.</b> Two areas of a warehouse, lit and dark.</figcaption></figure>
  <figure><img src="/uploads/ugv-scenario-rubble.jpg" alt="An outdoor rubble pile of rocks and debris among weeds" loading="lazy"><figcaption><b>Building collapse.</b> A large outdoor rubble pile.</figcaption></figure>
  </div>

  **Victim identification and assessment.** Operating from outside the building and from the lobby, evaluators drove each robot up a switchback staircase, over clothing on the floor and through narrow cubicles. They tried to open a door by turning its knob, read posted signs through the cameras, and talked with a mock victim over two-way audio.

  **Hazmat incident.** Working out of line of sight, evaluators drove robots carrying chemical sensors toward a mock spill (wintergreen oil) to trigger alerts on the control display. In lit and darkened areas they read hazard labels from known distances, then reached over a barrier to pick up odd objects (a plumbing valve, a tennis ball, a toy) and drop them in a container.

  **Building collapse reconnaissance.** Several robots worked the rubble pile at once, climbing a dirt and gravel incline, pushing through tall weeds and crossing debris to find manikins. One manikin was heated so it could be found with an infrared camera. Evaluators carried a bag holding a 10 lb weight with the arm, and checked the control and video link at 250 and 500 feet in line of sight.

  ### How the scores were worked out

  After each robot, data collectors from NUSTL and Pacific Northwest National Laboratory read each evaluator a set of questions and recorded a score for every criterion:

  1. Meets none of my expectations
  2. Meets some of my expectations
  3. Meets most of my expectations
  4. Meets all my expectations
  5. Exceeds all my expectations

  At the end, evaluators could review and adjust all their scores. The overall score multiplies each criterion's average score by its weight, adds them up, and divides by the total of the weights. Evaluator comments were recorded too; the findings on this page summarize them.

  ### Who took part

  Evaluators came from the Federal Bureau of Investigation, Fire Department of the City of New York, Las Vegas Metropolitan Police, Los Angeles Police Department, New Jersey National Guard Civil Support Team, Seattle Fire Department and U.S. Customs and Border Protection. Focus group members came from the Boulder County Sheriff's Office, City of Miami Fire Rescue, Harris County Sheriff's Office, Howard County Fire & Rescue, Lakewood Police Department, Las Vegas Metropolitan Police, Los Angeles Police Department, New York City Fire Department and Tulsa Fire Department. The U.S. EPA Region 2 hosted the assessment.
documents:
  - {title: Article on DHS.gov, url: "https://www.dhs.gov/science-and-technology/saver/multifunctional-unmanned-ground-vehicles-emergency-response", note: "Web page"}
  - {title: Assessment Report, file: /uploads/ugv_assessment.pdf, note: "PDF, 37 pages"}
  - {title: Focus Group Report, file: /uploads/ugv_assessment_focus_group.pdf, note: "PDF, May 2025, 18 pages"}
  - {title: Market Survey Report, file: /uploads/ugv_assessment_msr.pdf, note: "PDF, 52 pages"}
overview:
  lead:
    - When a building has collapsed, a chemical is leaking or officers need to see into a room before they go in, someone has to take the first look. An unmanned ground vehicle (UGV) is a remotely driven robot that can take that look, so a responder does not have to. It carries cameras and sensors, often has an arm, and sends live video and readings back to the operator or incident command.
    - These robots range from 1.3 lb models built to be thrown into a space to 150 lb machines with arms that open doors and lift objects. Most are driven by hand with some automatic help. The right one depends on where you work, what you need it to do and how many people you have to carry it.
  look_for: A drive type that matches your terrain. A weight your team can carry, since one responder can manage about 45 lb alone. A radio link that holds up indoors and underground.
  watch_for: Small controller screens that limit what the operator sees. Radio links that drop. Mode switches that can only be reached on the robot itself.
  pay_note: Sensors and arms add to that. The three robots we tested cost $293,000 to $325,000 as configured.
  who: This page is for fire, hazmat, law enforcement and search and rescue teams deciding whether a ground robot fits their work, and which kind. It covers robots a small team can carry and put to work quickly, about 150 lb or less and sold commercially in the United States. We did not look at heavier vehicles.
  uses_intro: "Teams most often use them to:"
  uses:
    - label: Check a hazmat scene.
      text: Find the leak or spill, read labels and sample the air before anyone goes in.
    - label: See inside.
      text: Send live and thermal video from a building or across a scene to the incident commander.
    - label: Search for survivors.
      text: Look under debris with cameras and thermal imaging, then guide rescue teams to the spot.
    - label: Clear the way for entry.
      text: Look into rooms and open doors ahead of officers.
    - label: Carry and support.
      text: Bring tools or supplies into a hazard area, or find hot spots at a fire.
  types_heading: Types of ground robots
  types_intro: How a robot moves decides where it can go. Start here, because drive type narrows the field faster than any other choice.
  types:
    - name: Tracked
      market_value: Tracked
      description: Runs on belts instead of wheels, which gives it strong grip and a stable base.
      best_for: Rugged, uneven ground and driving over obstacles.
      tradeoff: Stairs are harder on tracked robots than on legged ones.
    - name: Wheeled
      market_value: Wheeled
      description: Rolls on durable tires and is quick and agile.
      best_for: Streets, indoor spaces and other flat or semi-rough ground.
      tradeoff: Rugged terrain is better left to tracks or legs.
    - name: Legged
      market_value: Legged
      description: Walks on legs, the way an animal does. Four-legged models are called quadrupeds.
      best_for: Stairs, rubble piles and cluttered spaces that stop other robots.
      tradeoff: Shorter claimed battery life than most tracked models we reviewed.
    - name: Throwable
      market_value: Throwable
      description: Small enough to throw into a space, and built to land and keep working.
      best_for: A fast first look before anyone commits to going in.
      tradeoff: Small size limits how much it can carry.
    - name: Hybrid
      description: Combines two drive types, such as tracks and wheels, so the operator can use whichever suits the ground.
      best_for: Scenes where the terrain changes along the way.
  look_intro: No robot does everything well. These are the choices that matter most, and what each one costs you.
  look:
    - label: Remote, autonomous or both
      text: Most robots are driven by hand, with automatic help such as obstacle detection. If a robot offers both modes, ask whether you can switch from the controller. If the switch is on the robot itself, you may not be able to reach it once it is inside a hazard area.
    - label: Weight
      text: Weight decides how many people it takes to deploy. A responder can comfortably carry about 45 to 85 lb, so one person can carry and deploy a 45 lb robot. The robots we reviewed run from 1.3 to 150 lb.
    - label: Size and arm
      text: Compact robots fit through collapsed buildings and cluttered rooms. Larger ones carry more and run longer, but cannot go everywhere. An arm lets the robot open doors, move debris and handle objects from a distance, at the cost of added size and weight.
    - label: Sensors
      text: Start with the hazards you face, then pick sensors to match. Thermal cameras see heat through smoke and darkness. Gas, chemical and radiation detectors warn you before anyone enters. LiDAR, a laser scanner, maps the space and helps the robot avoid obstacles. Some sensors are built in and others are add-ons, so ask what the base price includes.
    - label: Radio link
      text: A robot is only useful while it stays connected, and walls, tunnels and basements weaken radio signals. Some robots get around this with a tether (a cable that carries power and data) or a mesh network (several radios that pass the signal along). Look for a controller that shows signal strength as you drive.
    - label: Controller
      text: Handheld controllers are compact and easy to use under stress, but their small screens limit what the operator can see. Tablets add touch controls, maps and sensor readouts. Laptops give the biggest view and suit planning and review at a command post.
    - label: Weather and water
      text: Robots work in rain, snow, heat and dust. Ask for the ingress protection (IP) rating, a standard score for how well a device keeps out dust and water.
    - label: Payload and add-ons
      text: Payload capacity is the most weight the robot can carry. Modular robots let you add sensors, tools or a longer arm later, as your needs change.
    - label: Fit with your equipment
      text: Check that the robot works with your radios and command systems, and with those of the agencies you respond with.
  grant_heading: Buying with federal grant money?
  grant_rules: Federal grant funds cannot be used to buy telecommunications or video surveillance equipment made by Huawei, ZTE, Hytera, Hikvision or Dahua, or by their subsidiaries and affiliates. The rule also covers systems that rely on that equipment as a substantial or essential part. It comes from Section 889 of the FY2019 National Defense Authorization Act and has applied to grant recipients since August 13, 2020. Covered equipment is not an allowable cost, and an agency may have to repay it. See FEMA Policy 405-143-1 for details.
  secure_intro: A robot is a computer on a radio link, so protect it like one.
  secure:
    - label: Encrypt the link.
      text: Encryption scrambles the signal so outsiders cannot watch the video or send the robot commands.
    - label: Keep software current.
      text: Install security updates for both the robot and its controller.
    - label: Dedicate the control laptop.
      text: Use it to run the robot and nothing else.
    - label: Trust but verify.
      text: Sensors can miss things, malfunction or send corrupted data. Confirm a critical reading before acting on it.
  standards: Standards give you a common way to compare vendor claims. ASTM International, a standards group, has 24 published test methods for response robots. They cover movement over obstacles and terrain, communications and operator skill, so ask vendors which ones their robot has been tested against. Other robot safety standards exist, but they were written for industrial, professional and personal care robots.
  coming_intro: "Robot makers are working on four things that matter to responders:"
  coming:
    - label: Smarter on-board software.
      text: Artificial intelligence that reads sensor data as it comes in, spots hazards and helps steer, which lightens the load on the operator.
    - label: Tougher, lighter materials.
      text: Better resistance to heat, flame, impact and chemicals without added weight.
    - label: Simpler controls.
      text: Voice commands, gesture control and augmented reality displays for use under stress or in poor visibility.
    - label: Longer run time.
      text: Higher-capacity batteries and smarter power management, for more time on one charge.
  research: Between January and June 2024, SAVER reviewed vendor websites, industry publications and responses to a government request for information posted on SAM.gov, the federal contracting site. The DHS Science and Technology Directorate's Technology Scouting group also contributed.
  criteria: Each one is sold commercially to U.S. response agencies, weighs about 150 lb or less, can be driven remotely or runs on its own, sends live video and sensor data, and can either handle payloads or detect hazardous materials.
  source: Condensed from sections 1 and 2 of the [UGV Market Survey Report](/uploads/ugv_assessment_msr.pdf) (May 2025).
market_csv: /uploads/ugv-market.csv
market_intro: |-
  Between January and June 2024, SAVER surveyed ground robots for responders that weigh roughly 150 lb or less, can be operated remotely or autonomously, stream live camera and sensor data, and can either handle payloads or detect hazardous materials. The survey found **22 products from 14 manufacturers**, priced from **$2,950 to $250,000**: 16 tracked, 2 wheeled, 2 legged and 2 throwable. **17 can carry CBRN or hazmat sensors.**
market_filter_column: Propulsion system
market_note: These figures come from manufacturers, vendor websites, industry publications and a government request for information, gathered for the market survey. SAVER has not verified them. Only the three rows marked Tested were assessed hands-on.
market_footnote: List prices are base prices from the market survey. They differ from the as-tested prices under What we tested, which include the sensors used in the assessment. Weights and payloads can also differ by configuration.
---

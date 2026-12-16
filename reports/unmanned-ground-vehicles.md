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
overview_title: Summary
overview_pages:
  - title: Introduction
    source: From the market survey, section 1
    body: |-
      Emergency responders, including fire departments, hazardous materials (hazmat) teams, law enforcement agencies and search and rescue teams, use robotic technology to extend what they can do in hazardous environments and to respond more efficiently. Unmanned ground vehicles (UGVs) play a crucial role in many emergency scenarios:

      - Hazmat detection and handling
      - Surveillance and reconnaissance
      - Search and rescue operations
      - Other uses, such as medical assistance, payload transportation and firefighting support

      ### How the market survey was done

      Between January and June 2024, the SAVER program surveyed the market for UGVs suited to first responders: hazmat teams, law enforcement agencies, and search and rescue teams. The survey drew on:

      - Manufacturer and vendor websites
      - Internet research and industry publications
      - A government request for information posted on the System for Award Management (SAM.gov)
      - Market research from the DHS Science and Technology Directorate's Technology Scouting Group

      Due diligence was performed so the survey is representative of products in the marketplace. It found **22 products from 14 manufacturers**, listed on the **Market survey** tab.

      ### What counted as a UGV for this survey

      Every product in the survey meets all six of these criteria:

      <div class="report-callout">

      1. Available to U.S. emergency response organizations as a commercial off-the-shelf product
      2. Can be controlled remotely, autonomously, or both
      3. Weighs roughly 150 lb or less
      4. Can be deployed quickly and efficiently in operational environments that may be rugged, hazardous or life-threatening
      5. Provides real-time camera feeds and sensor data during operations, to improve responders' situational awareness and decision making
      6. Can either transport and manipulate payloads, or detect and handle hazardous materials

      </div>

      The next page describes the features, capabilities and specifications that set these robots apart, to help agencies make informed procurement decisions.
  - title: Unmanned ground vehicles overview
    nav_title: UGV overview
    source: From the market survey, section 2
    body: |-
      Multifunctional UGVs can give law enforcement, fire departments and hazmat teams critical support in challenging environments. They may make response operations more effective, and the responders conducting them safer, by using advanced technologies and autonomous functions.

      A UGV system is typically a specialized platform equipped with sensors, cameras and a manipulator arm. UGVs can go where it is too dangerous to send responders. They can increase situational awareness (surveillance, reconnaissance, search and rescue), detect and handle hazards such as chemicals and fire, and support tactical entry, force protection and communications. In rescue operations, their cameras, thermal imagers and other sensors can locate survivors trapped under debris and guide rescue teams to them.

      <nav aria-label="On this page">
      <p class="report-eyebrow mb-2">On this page</p>
      <ul class="report-toc">
      <li><a href="#current-technologies">Current technologies</a></li>
      <li><a href="#key-components">Key components</a></li>
      <li><a href="#key-features-and-capabilities">Key features and capabilities</a></li>
      <li><a href="#use-of-federal-grant-funds-section-889">Federal grant funds (Section 889)</a></li>
      <li><a href="#cybersecurity-considerations">Cybersecurity considerations</a></li>
      <li><a href="#additional-considerations">Additional considerations</a></li>
      <li><a href="#emerging-technologies">Emerging technologies</a></li>
      <li><a href="#applicable-standards">Applicable standards</a></li>
      </ul>
      </nav>

      ### Current technologies

      UGVs for public safety, law enforcement and emergency management come in many sizes, configurations and capabilities. They vary in size and weight, and move on tracks, wheels or legs.

      How a UGV moves also depends on how much it is driven by an operator and how much it does on its own. **Typically, a UGV has some autonomy but relies largely on the operator to command its movements.** Responders can choose the sensors that suit their missions. Sensors can collect location (GPS), motion, temperature and images, and can sample and identify materials. A two-way communication link relays that information to the operator or incident command.

      ### Key components

      #### Methods of locomotion

      A UGV's locomotion system is made up of motors, drivetrains and the mechanisms that move it. Mobility depends on the locomotion type, motor power, torque and ability to cross terrain. Each type is designed for stability and traction on uneven, confined or difficult surfaces, often with help from autonomous functions.

      | Type | How it moves | Best suited to |
      | --- | --- | --- |
      | **Wheeled** | Durable tires give rapid mobility and agility while keeping stability and control | Flat or semi-rough terrain, urban environments and indoor spaces |
      | **Tracked** | Tracks give exceptional stability and grip over obstacles and off-road. Stairs are harder for tracks than for legs | Rugged, uneven terrain and challenging environments |
      | **Legged** | Mimics how animals walk. Four-legged robots are often called "quadrupeds" | Stairs, rubble piles, uneven terrain and obstacles |
      | **Throwable** | Wheel- or track-based, with sensors and mechanisms that keep it balanced and working after it is thrown | Rapid deployment into a space |
      | **Hybrid** | Combines methods, such as tracks and wheels, or wheels and legs | Switching to the mode that suits the terrain and mission |

      #### Sensor suites

      Sensors may be built into the platform or added for a mission. They give responders data about the robot's surroundings, to improve situational awareness and help assess hazards.

      - **Electro-optical/infrared (EO/IR) cameras** capture high-resolution images and detect hazards even in low- or no-light conditions.
      - **Thermal cameras** detect heat signatures in smoke and other low-visibility conditions, highlighting hotspots, chemical releases and overheated surfaces.
      - **Lidar** uses laser beams to build accurate 2D or 3D maps. The maps help with navigation and obstacle avoidance, and can be used to plan future missions. Without lidar, some UGVs navigate and avoid obstacles using their standard cameras.
      - **Chemical, biological, radiological, nuclear and explosive (CBRNE) sensors**, including gas detectors, give early warning of hazards. Gas detectors monitor air quality in real time and can detect a wide range of combustible gases.
      - **Environmental sensors** measure temperature, humidity, pressure and air particulates. They help anticipate changes in a hazard, such as wildfire behavior, and support post-incident analysis.
      - **Motion and positioning sensors**, such as inertial measurement units (IMUs) and GPS, report the robot's orientation, acceleration and location to the operator or incident command.

      #### Communication interfaces

      UGVs use wireless radios and data transmission systems to share information between operators, command centers and other responders.

      - **Wireless radios** are the primary means of communication. They run on radio frequency (RF) bands set aside for public safety, such as VHF and UHF, so they work with existing infrastructure and other agencies. If an operation needs several wireless systems, plan for bandwidth limits.
      - **Data transmission systems** send sensor data, telemetry and logs over Wi-Fi, Bluetooth or cellular networks. They allow remote monitoring and can bring UGVs into broader incident management systems.
      - **Poor coverage, limited range and interference** are a significant challenge. Some UGVs use a **tether** for direct power and communications, a **mesh network** in which several robots relay data to each other, or **relays** to extend range in urban settings, tunnels and underground facilities. Advanced systems monitor signal strength and range continuously and report it to the operator.

      #### Operator control unit

      The operator control unit (OCU) needs an intuitive interface, robust communications, interoperability with other command systems, and tools for navigation and mission planning. The interface must clearly show sensor data, system health and mission details. Operator training is crucial for proficient, safe use. Common OCUs are:

      - **Handheld controllers:** tactile feedback and familiar layouts make them easy to use under stress; compact and portable.
      - **Tablets:** touch screens show detailed maps, live video and sensor data, with intuitive navigation controls; can work with other tools and apps.
      - **Laptops and PCs:** larger screens and more processing power; ideal for mission planning and data analysis in command centers.

      ### Key features and capabilities

      Which features matter most will usually depend on an agency's missions, use cases, operations, protocols, environment and budget.

      #### Modes of operation

      UGVs may be operated remotely, autonomously or, most commonly, a combination of both. Fully autonomous systems navigate on their own with no manual direction; fully remote systems rely on the operator to navigate. Many systems with autonomous functions can switch between modes, and most often operate semi-autonomously.

      Both modes let operators supervise the robot from a distance and limit their exposure to hazards. Autonomous functions such as obstacle detection and navigation let a robot work more independently in unstructured environments. **Switching modes remotely can greatly benefit an operation**; if the switch has to be made on the robot itself, it may not be possible in extreme environments.

      Handheld remote operation has limits. The small screen gives a limited field of view, which can reduce situational awareness, and wireless control can suffer from interference or signal loss.

      #### Operational environment

      UGVs need to work across temperatures, humidity levels and terrain, and in wind, rain, fog, snow and ice, by day and night. Weatherproofing and temperature tolerance support reliable performance from urban to wilderness areas. Where available, an **ingress protection (IP) rating** under IEC 60529 is a helpful snapshot of how well a UGV keeps out dust and water.

      #### Mobility and maneuverability

      Maneuverability is a UGV's ability to reach confined areas, move through cluttered spaces, negotiate obstacles, and do tasks such as opening doors, moving debris or deploying markers. It depends on size, weight distribution and articulation.

      #### Design and size

      - **Weight.** UGVs for emergency response range from **1.3 lb throwables to about 200 lb**. Weight affects portability, deployment and efficiency. The most a responder can comfortably carry is typically **45 to 85 lb**. A 45 lb UGV can be carried and deployed by one responder for rapid assessment and reconnaissance; an 85 lb UGV balances portability with the sensors and equipment it carries.
      - **Dimensions and form factor.** Compact systems are preferred for tight spaces such as collapsed buildings and cluttered urban areas. Modular or collapsible designs are easier to transport and deploy. Larger UGVs may carry more and run longer, but their size can limit access and mobility.
      - **Manipulator arm.** An arm can greatly increase a UGV's effectiveness by moving and handling payloads from a safe distance. It also affects overall size, compactness, maneuverability, weight distribution, durability and obstacle avoidance.
      - **Modularity and expandability.** Modular designs let responders add sensors, tools or accessories. Expandable parts, such as extendable arms or deployable sensor arrays, change the robot's configuration for a task.

      #### Payload capacity

      Payload capacity is the most weight of equipment, tools and accessories a UGV can carry. A higher capacity lets it transport larger items.

      #### Integration with existing systems

      To work alongside responders, a UGV should integrate with their other systems, including firefighting equipment, communication protocols, and the command and control systems used by other agencies.

      ### Use of federal grant funds (Section 889)

      <div class="report-callout">

      Section 889 of the John S. McCain National Defense Authorization Act for Fiscal Year 2019 **prohibits using federal funds, including loan, grant and cooperative agreement funds**, to obtain certain telecommunications and video surveillance equipment or services. Since August 13, 2020, grant recipients and subrecipients may not use these funds for:

      - Telecommunications equipment made by Huawei Technologies Company or ZTE Corporation
      - For public safety, security of government facilities, physical security surveillance of critical infrastructure and other national security purposes, video surveillance and telecommunications equipment made by Hytera Communications Corporation, Hangzhou Hikvision Digital Technology Company or Dahua Technology Company
      - Equipment from other entities identified by the Secretary of Defense

      The restriction covers the subsidiaries and affiliates of these companies, and systems that use the covered equipment or services as a substantial or essential component. These costs are "unallowable," and grant recipients would have to refund them. See [2 C.F.R. § 200.216](https://www.ecfr.gov/current/title-2/section-200.216) and FEMA Policy #405-143-1.

      </div>

      ### Cybersecurity considerations

      - **Data integrity and confidentiality.** Encrypt all communication between the UGV and its control station where possible. Use data authentication, such as digital signatures and cryptographic hashing, so no one can inject false data or alter what is sent. Sensors can miss things or malfunction, and data can be corrupted or blocked in transit, so practice **"trust but verify"** when acting on UGV sensor data.
      - **Network security.** Use firewalls and intrusion detection systems to block malicious traffic, and secure protocols such as TLS to encrypt data between the UGV and its control station.
      - **Software security.** Regularly update and patch the software and firmware on the robot and the control station. Run code reviews and penetration testing. Protect the laptops used to control the robot too, and use them for nothing else.

      ### Additional considerations

      Agencies increasingly need UGVs to work across departments and jurisdictions. Shared protocols, standardization and collaborative frameworks allow interoperability, resource sharing and coordinated response. Collaboration, cross-training and technology integration let departments draw on each other's expertise and resources.

      ### Emerging technologies

      Research is under way on advanced mobility, modular and customizable designs, and adaptive learning for human-portable responder UGVs:

      - **Artificial intelligence at the edge**, processing sensor data close to where it is collected, to identify hazards, assess risk and navigate complex environments, reducing the operator's workload.
      - **New materials** that are lightweight yet durable, with better heat, flame, impact and chemical resistance.
      - **Better interfaces**, including gesture and speech recognition and augmented reality displays, for high-stress, low-visibility situations.
      - **Better batteries and power management**, for longer operation on a single charge and less downtime.

      ### Applicable standards

      Standards give an accepted framework for describing what a system can do. Even where there is no certification program, manufacturers may cite conformance to standards in their specifications. Standards for data security and privacy (ISO/IEC), reliability and durability, electromagnetic interference (MIL-STD) and transportation (DOT) may also apply.

      - **ASTM International.** Subcommittee E54.09 on response robots has **24 active standards and 35 proposed standards** for evaluating ground and aerial response robots, covering specific capabilities, mobility over obstacles and terrain, communications, remote operator proficiency and more.
      - **ISO** has published three standards that apply to UGVs: ISO 13482:2014, safety requirements for personal care robots; ISO 18646-1:2018, safety requirements for mobile robots for professional use; and ISO/TS 15066:2016, collaborative robots that work alongside people.
      - **ANSI/RIA** R15.08-1-2012, safety requirements for industrial mobile robots, published by the Robotic Industries Association.
buying_guide: |-
  The assessment and market survey can narrow the field, but the right robot depends on your agency's missions, operations, environment and budget. Use this page to plan a purchase. For background on robot types, sensors, communications and standards, see the [UGV overview](#overview-unmanned-ground-vehicles-overview).

  ### Questions to ask vendors

  The focus group listed details they want for every robot. These could not be tested in the field, so ask vendors for them:

  - Battery life and charge time (0 to 100%)
  - What happens if the robot loses communication: does it return home or backtrack?
  - Whether it can be tethered, and how much it can tow
  - IP rating and operating temperature range
  - Durability and reliability testing
  - Security measures, data logging and removable storage
  - Software interfaces (APIs) for sharing data with other systems
  - Total cost: training, maintenance, warranty terms and length, sensor integration, customer support and loaner policy

  ### Planning checklist

  - **Match the robot to your missions.** Compare the criteria that matter most to you on the **Assessment scores** tab, not just the overall score.
  - **Check who will carry it.** Most responders can comfortably carry 45 to 85 lb. Check the weight as configured with the sensors you need.
  - **Check grant rules.** If you plan to use federal grant funds, confirm the robot and its parts comply with [Section 889](#overview-unmanned-ground-vehicles-overview).
  - **Plan for integration.** Consider how the robot will fit your power and IT infrastructure, data management, concept of operations and maintenance.
  - **Plan for cybersecurity.** Encryption, patching and a dedicated control laptop or tablet. See [cybersecurity considerations](#overview-unmanned-ground-vehicles-overview).
  - **Plan for training.** Evaluators learned some robots in a short lesson; others needed extensive practice to reach full proficiency.
market_csv: /uploads/ugv-market.csv
market_intro: |-
  Between January and June 2024, SAVER surveyed ground robots for responders that weigh roughly 150 lb or less, can be operated remotely or autonomously, stream live camera and sensor data, and can either handle payloads or detect hazardous materials. The survey found **22 products from 14 manufacturers**, priced from **$2,950 to $250,000**: 16 tracked, 2 wheeled, 2 legged and 2 throwable. **17 can carry CBRN or hazmat sensors.**
market_filter_column: Propulsion system
market_note: These figures come from manufacturers, vendor websites, industry publications and a government request for information, gathered for the market survey. SAVER has not verified them. Only the three rows marked Tested were assessed hands-on.
market_footnote: List prices are base prices from the market survey. They differ from the as-tested prices under What we tested, which include the sensors used in the assessment. Weights and payloads can also differ by configuration.
---

## The short version

From August 18 to 21, 2025, SAVER asked seven experienced responders to put three commercially available UGVs through a victim search, a hazmat incident and a building collapse. They scored each robot on the 20 criteria that responders said matter most, from 1 (meets none of my expectations) to 5 (exceeds all my expectations).

- **<a href="#products" data-report-goto="packbot-525">Teledyne FLIR PackBot 525</a> scored highest, 4.0 out of 5.** Evaluators said it met most or all expectations in every area except autonomous functionality.
- **<a href="#products" data-report-goto="spot">Boston Dynamics Spot</a> scored 3.7.** The most agile on stairs and rubble, with a highly rated controller. Its battery life and two-way communications fell short.
- **<a href="#products" data-report-goto="vision-60">Ghost Robotics Vision 60</a> scored 3.0.** The best RF interoperability and clear two-way communications, but evaluators struggled with its user interface, arm and autonomous functionality.

| Robot | Overall | Capability | Usability | Deployability | Price as tested |
| --- | :---: | :---: | :---: | :---: | ---: |
| Teledyne FLIR PackBot 525 | **4.0** | 4.0 | 3.9 | 3.9 | $296,400 |
| Boston Dynamics Spot | **3.7** | 3.7 | 3.6 | 3.8 | $325,000 |
| Ghost Robotics Vision 60 | **3.0** | 3.0 | 2.4 | 3.5 | $293,000 to $306,000 |

<p class="small text-body-secondary">Prices are for the systems as assessed, including the platform and sensors.</p>

## Advantages and disadvantages

What evaluators identified as each robot's main advantages and disadvantages.

| Robot | Advantages | Disadvantages |
| --- | --- | --- |
| **PackBot 525** | Very effective arm manipulation and articulation · Highly rated high-definition camera · Easy-to-use controller and interface · Top speed and speed control | Lack of autonomous functions · Some noticeable latency |
| **Spot** | Camera field of view on the PTZ camera · Highly rated controller · Easy and intuitive to operate · High speed and speed control · Seamless stair climbing | Shortest battery life of the three (90 minutes) · Unreliable two-way communications · Poor situational awareness when using the gripper |
| **Vision 60** | No RF interoperability issues · Good operational range · Loud, clear two-way communications · Easy to deploy, with quick power-up | Autonomous functionality needs improvement · Challenging user interface · Limited arm strength · Latency |

## Who scored highest on each criterion

No robot is best at everything. PackBot 525 had the top score on most criteria, but Spot and Vision 60 each led where it counts for some missions.

<div class="report-callout">

- **PackBot 525:** arm reach, arm strength, arm articulation, command and control communication, operational range, camera visual acuity, speed, two-way communications, battery, ease of use, user interface and deployability
- **Spot:** autonomous functionality (3.9), maneuverability (4.0), camera field of view (4.1) and latency (3.4)
- **Vision 60:** RF interoperability (4.0)
- **Tied:** PackBot 525 and Spot on controller (4.4), modularity (4.0) and portability (3.7)

</div>

See every criterion on the **Assessment scores** tab.

## What responders said matters

Before testing, a focus group of nine responders who use UGVs chose and weighted the criteria. They named seven as **must-haves**, meaning they would never consider buying a robot that does not meet their expectations for them:

<div class="report-callout">

Arm reach · Arm strength · Autonomous functionality · Command and control communication · Latency · Maneuverability · Operational range

</div>

## How this report was built

| When | Step | What happened |
| --- | --- | --- |
| January to June 2024 | Market survey | SAVER identified **22 UGVs from 14 manufacturers**. See the [introduction](#overview-introduction) and the **Market survey** tab. |
| December 2024 | Focus group | Nine responders chose and weighted the evaluation criteria and recommended what to test. |
| August 18 to 21, 2025 | Assessment | Seven responders tested three robots in three scenarios at the EPA Region 2 Laboratory in Edison, New Jersey. See **How we tested**. |

## Next steps

- New to ground robots? Read the [UGV overview](#overview-unmanned-ground-vehicles-overview) for robot types, sensors, communications, Section 889 and standards.
- Weigh each robot's capabilities and limits against your agency's missions, and plan for how it will fit your power and IT infrastructure, data management, concept of operations and maintenance. The **Before you buy** tab has questions to ask vendors.

<p class="small text-body-secondary">Reference to any specific commercial product does not imply endorsement or recommendation by the U.S. government.</p>

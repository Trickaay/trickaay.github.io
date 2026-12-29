globalThis.STICKS_READER = {
  "schema": "dra-reader/1",
  "title": "Domain Representation Algebra",
  "edition": "Research preprints · Review edition",
  "credit": "Richard Cross · Cross Dynamics",
  "home": "../../index.html#dra",
  "entry": "dra-start",
  "quiz": [
    {
      "question": "Three probes read 2, 5 and 8. Add one to all three. What stays the same?",
      "choices": [
        "Their total",
        "The gaps between them",
        "The middle reading"
      ],
      "answer": 1,
      "why": "The readings become 3, 6 and 9. The cyclic gaps stay −3, 6 and −3. The total rises from 15 to 18.",
      "topic": "dra-start"
    },
    {
      "question": "Your clock keeps only the remainder after division by three. What distinguishes (−1, 0, 0) from (0, 1, 1)?",
      "choices": [
        "The third reading",
        "The total on that clock",
        "One more copy of the same gaps"
      ],
      "answer": 0,
      "why": "The totals −1 and 2 both land on 2. The third probe moves from 0 to 1. This time it supplies the missing fact.",
      "topic": "dra-modular"
    },
    {
      "question": "Send a unit wave forward, then a unit wave backwards. They agree at the start. What separates them here?",
      "choices": [
        "Power at the start",
        "Power half a wavelength away",
        "A coherent quarter-wave comparison"
      ],
      "answer": 2,
      "why": "At a quarter wavelength their field readings are i and −i. Both powers stay at one. A phase reference makes the difference visible.",
      "topic": "dra-quarter"
    },
    {
      "question": "Orders +7 and −2 look alike on nine equally spaced marks. What can reveal the difference?",
      "choices": [
        "Repeat the same points",
        "Look halfway between the marks",
        "Rename station 0 as 9"
      ],
      "answer": 1,
      "why": "The two orders differ by nine. At each halfway point the difference is a half turn. A new angle supplies new information.",
      "topic": "dra-harmonics"
    },
    {
      "question": "After all power readings, what can the seven extra words do in the separated family?",
      "choices": [
        "Rule out a match between the two sets",
        "Give the whole input table",
        "Prove a unique geometric map"
      ],
      "answer": 0,
      "why": "The witness tells two sets apart. Recovering arbitrary mixtures after powers needs 175 remaining direct words. Learning a map needs paired examples.",
      "topic": "dra-seven"
    },
    {
      "question": "Two tables each have 256 entries. What does that establish on its own?",
      "choices": [
        "The physical correspondence",
        "The unique conversion rule",
        "Equal storage counts"
      ],
      "answer": 2,
      "why": "You can put a label on each entry. Showing that a conversion respects motion and the chosen number system takes more work.",
      "topic": "dra-size"
    }
  ],
  "actions": {
    "shift": 3,
    "mod": 2,
    "poly": 1,
    "sum": 1,
    "sigmoid": 1,
    "count": 5,
    "words": 2,
    "phase": 6,
    "alias": 5,
    "maps": 5,
    "cost": 2,
    "scale": 1,
    "proof": 3,
    "contract": 3,
    "graph": 1
  },
  "papers": [
    {
      "id": "wave",
      "label": "Wave transport",
      "title": "Four wave channels and the limits of transport",
      "role": "Lead paper",
      "pdf": "files/Wave-Transport.pdf",
      "sha256": "88eebcf0fc4f6d7a8999c437225585e127d3f32375c6fe022a2cf7229b067f5f",
      "width": 1520,
      "height": 2150,
      "pages": [
        {
          "title": "Two tables with 256 places",
          "reply": "Imagine two lockers with 256 keys apiece. Counting keys cannot tell you which ones fit. Here the extra test is whether a proposed match still works when we turn the waves.",
          "detail": "The source is a joint wave table. The target is one tensor sector from a pair of elliptic curves. Under common rotation the real spaces match in type, yet many different maps work. Asking for rational entries changes the answer.",
          "ask": [
            "dra-start",
            "dra-size",
            "dra-hodge"
          ],
          "sha256": "9f38993d7952eafffacea3f94d9ee0a6e23f4184be6e2700ef674464fe57ef54"
        },
        {
          "title": "What the pickups can hear",
          "reply": "Send a wave forwards, then backwards. The power can look identical both times. To tell which way it went, compare the phase at a second pickup a quarter wavelength away.",
          "detail": "F and R are complex amplitudes. N records total intensity, X and Y their interference, and Z the directional imbalance. Three power samples recover N, X and Y. The imaginary part of the coherent quarter-wave comparison gives Z.",
          "ask": [
            "dra-quarter",
            "dra-powers",
            "dra-word"
          ],
          "sha256": "a8d6a7ef9e158a0ff4f88ee69a337df3546bc1e4bf9b8235eecf4f6bc26708e2"
        },
        {
          "title": "Two walks, three ways to turn",
          "reply": "Walk a triangle route and a Kagome route. You can meet at the same clock mark yet take different turns on the way. The observer must keep both records.",
          "detail": "The walks have 46 and 100 vertices and winding (2,3). Spherical, flat and hyperbolic chart laws assign phases to steps. Their scalar multipliers commute, so reordering these three laws cannot create six independent signals.",
          "ask": [
            "dra-path",
            "dra-nine",
            "dra-winding"
          ],
          "sha256": "02daf5516d3b5f59d4e49cd5d5a626330a19fc1980d3b4275e343596450c51a7"
        },
        {
          "title": "The target and its four fixed directions",
          "reply": "Here are three counts worth keeping apart. There are 256 places to write, 70 directions fixed by the common circle over the reals and four rational invariant directions for this pair.",
          "detail": "Each elliptic curve supplies a two-dimensional first cohomology space. Their product sector has dimension four. Taking four ordered copies gives 256. The four-dimensional conclusion uses the non-isogeny and no-complex-multiplication assumptions.",
          "ask": [
            "dra-size",
            "dra-hodge",
            "dra-rational"
          ],
          "sha256": "cf41678fd59b579a09625c4b90b4ddbd0acaf8fc95274d5cdf2cb1b9de29c85f"
        },
        {
          "title": "A motion can fit many maps",
          "reply": "Try fitting a map just by making the two sides turn together. You do get a fit. In fact you get so many choices that the turn alone cannot select one.",
          "detail": "The equation H(g)A = AW(g) says both routes agree. The real space of joint maps has dimension 12,870. That number counts free linear parameters. It does not count distinct maps or identifiable directions.",
          "ask": [
            "dra-hom",
            "dra-matrix",
            "dra-pair"
          ],
          "sha256": "265a9d0387bad1751bc105db55790ca9c14965dc4f9cbd93a5ca664f329c5d38"
        },
        {
          "title": "A place to record disagreement",
          "reply": "Picture three routes between the same two stations. Take a proposed conversion along each one. The difference between converting before and after the trip is a measurable error in the model.",
          "detail": "A tensor product combines inputs. Hom collects maps between spaces. The two-term calculation records edge errors. Of the 12,870 compatible parameters, a 9,122-dimensional part concerns directions invisible to powers alone.",
          "ask": [
            "dra-hom",
            "dra-tensor",
            "dra-powers"
          ],
          "sha256": "5999aa36639695ed318630b1a73e0116cc521ebd66d96a361a5eb35d76609990"
        },
        {
          "title": "Why a polynomial cannot fix everything",
          "reply": "Adding squares or cubes makes a rule more flexible. It still has to respect the rotations and the number system we chose. In this problem those requirements leave very little room.",
          "detail": "For the specified elliptic pair and separating turn, the rational linear map has rank at most four. The paper also confines rational polynomial outputs on its stated rotation-stable domains to the fixed space, using a rational second moment.",
          "ask": [
            "dra-polynomial",
            "dra-rational",
            "dra-hodge"
          ],
          "sha256": "ed5d5aea5be41b4c6f6ff19d6d35e77a31104037d090913df79f17a328d8d8e5"
        },
        {
          "title": "A clock can miss a difference",
          "reply": "Sample only nine clock marks. A pattern that makes twelve turns looks like one making three. A curved step of infinite order changes what we can infer if the whole rule is continuous.",
          "detail": "Under the stated domain and rational-point assumptions, equivariance at a qualifying curved step extends by density. Nine fitted answers alone never establish that identity on a whole orbit.",
          "ask": [
            "dra-nine",
            "dra-winding",
            "dra-rational"
          ],
          "sha256": "fd7a5471e0bdad264ee06c62304cb413458a380ec003a10ca77b0457daf008c4"
        },
        {
          "title": "How to read just four numbers",
          "reply": "Suppose you only want four summary readings. A reading can depend on many entries, just as an average can depend on every person in a room.",
          "detail": "With repeated calibration B the coefficient map has rank four. After all powers, 43 additional direct words can affect it and all 43 are necessary in that query model. Changing calibration can change the coefficients.",
          "ask": [
            "dra-projection",
            "dra-costs",
            "dra-calibration"
          ],
          "sha256": "989ee8b5df38e033e93e4c9c6600dd353c0ea3b00ce8e6d94382ddb76e274d49"
        },
        {
          "title": "Does the whole table belong?",
          "reply": "A shadow can lie on a line even when the object sits well above it. Getting a projection and checking whether the whole input belongs to the fixed space are two different tasks.",
          "detail": "For the paper’s normalised mixtures and repeated invertible calibration, full overlap occurs exactly when 2a + c ≤ 1. Power projections overlap exactly when 2a ≤ 1. These are existence tests for sets.",
          "ask": [
            "dra-projection",
            "dra-calibration",
            "dra-seven"
          ],
          "sha256": "1cf12b543c0ca86542920fb3ddca70130ecd33b5c408aaee6bd7fafa5a051e6b"
        },
        {
          "title": "When scale changes the verdict",
          "reply": "Turn the calibration scale to one and a half. All the power readings can agree while the full tables remain separated. This is a concrete place to look for hidden information.",
          "detail": "For A with spatial scale β, a = c = 1/β². At β = 3/2, 2a = 8/9 while 2a + c = 4/3. Full overlap starts at √3 and power overlap at √2. Equality allows overlap.",
          "ask": [
            "dra-calibration",
            "dra-seven",
            "dra-costs"
          ],
          "sha256": "7ed62c70c9742b13332f0954f9187f610579fca2aadc2f72b5a63b71a822635a"
        },
        {
          "title": "The seven extra readings",
          "reply": "Write X, X, Z, Z on four cards. There are six ways to choose where the two Z cards go. Ask for those six words and ZZZZ. That is the seven-reading test.",
          "detail": "The alternative uses Y in place of X. Either works throughout the separated regime after all powers. At β = 19/11 the paper exhibits exact rivals proving worst-case necessity, even for adaptive direct queries.",
          "ask": [
            "dra-seven",
            "dra-word",
            "dra-costs"
          ],
          "sha256": "65225779aa635c4e18dd8327cb0f0deac5218820aa09f53f957cc512c0d00814"
        },
        {
          "title": "What it takes to learn a map",
          "reply": "A paired example gives the input and the whole answer on the far side. With 69 carefully chosen examples, a rival can still match every answer. The next one can expose it.",
          "detail": "For an arbitrary real linear map respecting the common rotation, 70 suitably chosen full-output pairs are necessary and sufficient in the worst case. Repeating the same local map on every lane imposes a stronger assumption.",
          "ask": [
            "dra-pair",
            "dra-hom",
            "dra-measured"
          ],
          "sha256": "956eec62884a9c1846de0f8d49235b4e3cad216f5c93b6091fe0d4ab9ac1897f"
        },
        {
          "title": "Light and sound in the simulation",
          "reply": "One hundred nanometres for light and about sixty-two millimetres for sound can play the same role here. What matters is the fraction of the wavelength travelled.",
          "detail": "At speed factor 11/8 and drive multiplier one, (11/8)(2/11) = 1/4. The gap uses reference wavelengths. Across 600 clean synthetic trials the largest word error was at most 2.89 × 10⁻¹⁵. No paired geometric observation entered the fit.",
          "ask": [
            "dra-media",
            "dra-quarter",
            "dra-measured"
          ],
          "sha256": "11b5347fd7b77e671e880712bb8a3b3c2d8e0976e9f56e81a2355eca87254857"
        },
        {
          "title": "A map with a chosen frame",
          "reply": "To give numbers to a geometric point, choose axes. Changing axes can change the list of numbers while leaving the four summaries intact.",
          "detail": "Period ratios supply a real frame for the chosen elliptic pair. Matrix entries expressed in a rational basis can themselves be irrational. Registering these axes to the separate path data needs more information.",
          "ask": [
            "dra-rational",
            "dra-calibration",
            "dra-projection"
          ],
          "sha256": "47110da98e5beeeae383f51faedabfdd116f91302e198e6dcc1ae8825101fab6"
        },
        {
          "title": "Which way does the material prefer?",
          "reply": "A wave can have a preferred direction even in a medium that treats all directions equally. Keep the source fixed and turn the analyser before deciding which effect you saw.",
          "detail": "A symmetric planar response contains cosine and sine terms at twice the orientation angle. Comparing perpendicular readings removes the shared baseline. A useful sensor operation need not preserve the target pairing.",
          "ask": [
            "dra-axis",
            "dra-quarter",
            "dra-calibration"
          ],
          "sha256": "4fa007bb2e037c738180f5b6b20db8d52f26a21b314d8696e6c0ebc4e2df23c0"
        },
        {
          "title": "Six settings for a different job",
          "reply": "Now give each channel its own mixer. One setting returns a whole batch of readings. The observer can reconstruct the full table in six such settings.",
          "detail": "On the purely spatial block there are 81 unknowns. Each setting gives at most 16 independent constraints there. Five give at most 80. A six-setting construction closes the gap for the full table.",
          "ask": [
            "dra-mixers",
            "dra-costs",
            "dra-powers"
          ],
          "sha256": "c4d7a59d588f833bac711ed62d0ab386a20ddd14dfb0e5ea4e836c9b465383e8"
        },
        {
          "title": "What if the controls move together?",
          "reply": "Link all four knobs and some distinctions disappear. Being able to turn each knob independently changes what you can see.",
          "detail": "If every channel uses the same invertible control, an alternating four-form vanishes on the common three-space. Even many such settings cannot exceed rank 255. Lossless controls impose further restrictions.",
          "ask": [
            "dra-mixers",
            "dra-hom",
            "dra-matrix"
          ],
          "sha256": "fa00b5d4f1b65007ba195c0bd7ffa2e9e3e27b1115632ba3ac375fb6291d3dbc"
        },
        {
          "title": "Why the totals change",
          "reply": "When you change what the observer is allowed to do, you change which maps still fit. Always ask which knobs were available when someone quotes a number.",
          "detail": "The calculation decomposes the actions into blocks and counts the maps that commute with each. The extra source controls do not supply missing geometric measurements or remove the rational obstruction under its hypotheses.",
          "ask": [
            "dra-costs",
            "dra-hom",
            "dra-rational"
          ],
          "sha256": "830a1f7f2b0e33bae2e354441ece3fce960cef59989f188f93b4e8a0bde76461"
        },
        {
          "title": "An axis and a signed current",
          "reply": "An arrow points one way. A line through its centre looks the same after a half turn. A detector that sees only the line can lose the head of the arrow.",
          "detail": "In the two-by-two calibration the trace and skew parts stay fixed under a planar rotation. The traceless symmetric part rotates at twice the angle. Circular hands need a phase-sensitive comparison.",
          "ask": [
            "dra-axis",
            "dra-current",
            "dra-quarter"
          ],
          "sha256": "8094937f1a98ba174f6c68c2cab90baacdc4a5e75ea52a6355811568e51de074"
        },
        {
          "title": "Four triangles have room, but can they turn?",
          "reply": "A triangle of degrees zero to seven has 64 positions. Four make 256. Try rotating that layout and you find that its positions do not move like the wave entries.",
          "detail": "For four ordinary scalar charts the maximum compatible rank is 154 for the common axis and 73 for simultaneous three-dimensional rotations. Matching the storage count is insufficient.",
          "ask": [
            "dra-harmonics",
            "dra-size",
            "dra-tensor"
          ],
          "sha256": "80eb702a439d9e68f7b56113ff1447bae2a442ff3be36d44f736c1c4e187f7df"
        },
        {
          "title": "Keep the copy label",
          "reply": "Several patterns can share the same degree and order. Keep a label for which copy each belongs to and you can undo the change of coordinates.",
          "detail": "The coupled basis keeps the path by which degrees combine. Its square transform preserves the entire table. Checks include 876 oriented path prefixes and held-out settings on synthetic data.",
          "ask": [
            "dra-harmonics",
            "dra-path",
            "dra-hom"
          ],
          "sha256": "cd86bc6ab013424303d93506849e9e6dc4471531fefa75e850baaf67a64e9924"
        },
        {
          "title": "Which patterns reach the four readings?",
          "reply": "You can keep the whole table yet have a particular instrument respond to just a few patterns. Here only 27 columns reach the four readings in the chosen basis.",
          "detail": "Every contributing column has order zero. Mixing equivalent copies can change the 27-column count. The summed Gram matrices by degree survive such a change. Degree zero alone is insufficient for general inputs.",
          "ask": [
            "dra-harmonics",
            "dra-projection",
            "dra-costs"
          ],
          "sha256": "e0bda0c5cd5efd16c6846d10c49faaefcc8eb00f2446134377a8e6b89d8e5db2"
        },
        {
          "title": "When a residual adds no data",
          "reply": "Take a total and subtract your prediction. The remainder can reveal a bad prediction. It cannot give you an extra independent measurement of that same total.",
          "detail": "This is a separate model with four complex fields of 81 coefficients each. Additional axes, a measured flat reference and isolated constants can resolve all 324. The independent background is an assumption.",
          "ask": [
            "dra-residual",
            "dra-harmonics",
            "dra-measured"
          ],
          "sha256": "95c51ccb61dbc443121dfece9bcd799ff3fd0bcc5117bcbd82cdaa9ee064d2bc"
        },
        {
          "title": "What the observer should ask next",
          "reply": "Before claiming a match, ask what the pickups measured, how the instruments were calibrated and what test could make the observer say it cannot decide.",
          "detail": "Separate source recovery, rotation compatibility, identification from actual pairs, projection and membership. A missing coordinate alone gives no physical energy balance. The geometric calculation concerns one product sector.",
          "ask": [
            "dra-limits",
            "dra-measured",
            "dra-hodge"
          ],
          "sha256": "22d8e9e1d5390dc861ee201bef51fcd500e0ba7f3ba29950a15ae56a66491e5e"
        },
        {
          "title": "Checking the two curves",
          "reply": "Why spend a page checking just two curves? The four-direction conclusion depends on their relationship. This appendix checks a particular choice against the assumptions.",
          "detail": "The quadratic J² − ΣJ + Π defines two roots. Here capital sigma names their sum and capital pi their product. The curves have j-invariants 1728 times those roots.",
          "ask": [
            "dra-sigma",
            "dra-polynomial",
            "dra-hodge"
          ],
          "sha256": "a4d0321be360cc621bab3069b09a6d34b68236c764bc1380c36c208fdbf76c42"
        },
        {
          "title": "How accurate is the period?",
          "reply": "A long decimal can look convincing. A proof of accuracy also needs a bound on the part we stopped computing.",
          "detail": "Here q is a complex nome. A degree-33 truncation and an explicit remainder argument enclose a root. Lowercase σ with indices sums powers of divisors in the modular series.",
          "ask": [
            "dra-sigma",
            "dra-polynomial",
            "dra-rational"
          ],
          "sha256": "6ea2f9d844fc1ca462f485567360ba53c090aa6e5ada19dde100361a880566ff"
        },
        {
          "title": "A rule for keeping fixed components",
          "reply": "Think of a filter you can apply twice. Once the fixed part is isolated, filtering again leaves it alone.",
          "detail": "The construction acts on tensor words for one elliptic curve. Two letter-replacement operators describe the invariant space. At length four each copy contributes two dimensions, giving four for the pair.",
          "ask": [
            "dra-projection",
            "dra-tensor",
            "dra-hodge"
          ],
          "sha256": "3655ca9368a21a13fdbdab7d5878a8346f3bfa5915380110e14fc87145d9a9f1"
        },
        {
          "title": "A separate book of signs",
          "reply": "Counting a crossing in one direction and counting it backwards can give different signed totals. This page spells out exactly which labels are being counted.",
          "detail": "The four sweeps define an abstract rational matrix with specified orientations. Registering these labels to geometric periods is a separate task. An agreed naming scheme cannot establish that registration.",
          "ask": [
            "dra-path",
            "dra-calibration",
            "dra-rational"
          ],
          "sha256": "e48ca2f654787d9668c9ee5983bf861750ce3c474a5407c183f7c6a4b85d8a78"
        },
        {
          "title": "Checking the return walk",
          "reply": "To retrace your route, read the step list backwards and reverse the sign of each step. Keeping the old order would check a different claim.",
          "detail": "Each chart has 292 prefixes including the empty starts and both walk orientations. The appendix gives arithmetic checks on the phase data. Three charts give 876 prefixes.",
          "ask": [
            "dra-path",
            "dra-winding",
            "dra-nine"
          ],
          "sha256": "e829fc991a9ad30d1876337f4e7afcc58b230c953937c70a351488ee345f0cbd"
        },
        {
          "title": "Rivals you can check by hand",
          "reply": "The seven-reading claim needs a reason why six can fail. These tables give exact examples that survive the observer’s earlier questions.",
          "detail": "The 53 templates encode weighted positive mixtures for the lower-bound argument. They let a reader verify the obstruction independently of the search that found it.",
          "ask": [
            "dra-seven",
            "dra-costs",
            "dra-word"
          ],
          "sha256": "cbf5e97635d9b5553ee2200173d17341f6ea702b3a48d4a0c989b577abc8e613"
        },
        {
          "title": "What can be rerun?",
          "reply": "Start with the saved data, then choose whether to repeat the simulations or run the proof checker. Those steps answer different questions.",
          "detail": "The standard replay reads recorded Lean results. A full replay with Lean 4.36.0 checks 784 named theorems across 57 modules and 214 deliberately false controls. Several mathematical arguments remain in the text.",
          "ask": [
            "dra-lean",
            "dra-measured",
            "dra-limits"
          ],
          "sha256": "bfe0ff27cb95035d4d8e50a43422852d3f90f1adcbdfc3a55a51d05a9b9c2ecf"
        },
        {
          "title": "Where to check the background",
          "reply": "Here is the reading trail. For the wave model start with measurement. For the fixed space start with the elliptic-curve assumptions. For the broad conjecture go to the original statement.",
          "detail": "The bibliography supports distinct ingredients. The experiment reports a synthetic observation study and a calculation in one specified sector. Independent mathematical review remains valuable.",
          "ask": [
            "dra-hodge",
            "dra-limits",
            "dra-start"
          ],
          "sha256": "8868c4c7feec3344e9fdbc68c0172f664acd5e71a0d0cdc7ac131fe53cc73b1a"
        }
      ]
    },
    {
      "id": "ring",
      "label": "Radial currents",
      "title": "Radial currents and their phase lifts",
      "role": "Companion I",
      "pdf": "files/Ring-Transport.pdf",
      "sha256": "0621e70246436bffcf7f02d659d3224486e6eb336286eedfc92fe0af47e57889",
      "width": 1520,
      "height": 2150,
      "pages": [
        {
          "title": "The same picture, opposite stresses",
          "reply": "If two rings look the same and the current goes the same way, can we tell which way the stress acts? In this example we still need an extra reading.",
          "detail": "This companion uses local solutions of a planar Dirac model. It separates density, phase, current and normal stress. A second experiment studies independent timing on four factors.",
          "ask": [
            "dra-current",
            "dra-lift",
            "dra-timing"
          ],
          "sha256": "7bcf9475ed9dd80e15979a928afeb26e9355b920d71fbce73c421ba33e7622bd"
        },
        {
          "title": "What counts as a flow?",
          "reply": "A scalar gives a value at a point. A flow also needs a direction. Two contributions to the same current can point together or oppose each other along a chosen axis.",
          "detail": "The scalar and antisymmetric tensor describe transformation laws. For positive mass the Gordon identity splits the vector current into two terms. Their relative sign depends on the state. The algebra alone supplies no pressure source.",
          "ask": [
            "dra-current",
            "dra-sigma",
            "dra-axis"
          ],
          "sha256": "27e487117c271239c74bcd899f704adacf3fe1f655d0a66896ca886a51a3fdde"
        },
        {
          "title": "A lift restores a phase",
          "reply": "Imagine two clock hands turning together. Their separation stays the same while both move. The point on the sphere can remember the separation and forget that common turn.",
          "detail": "A normalised two-component state carries one more phase parameter than its ray. A horizontal lift needs an initial phase. Restoring the density yields four real coordinates for a complex pair.",
          "ask": [
            "dra-lift",
            "dra-quarter",
            "dra-winding"
          ],
          "sha256": "aa407e10d07214f72b37a1cd9e2790fb5e3ef3ffdcc56cf9a2e5098177484a33"
        },
        {
          "title": "Try measuring change over time",
          "reply": "A second measurement can help when a still picture fails. But in this model the recovery divides by Z. If Z is tiny, a small reading error can become large.",
          "detail": "With the specified generator and spatial and time derivatives, the map has singular values ρ and the absolute value of Z. A stress sign is withheld when its uncertainty interval reaches zero.",
          "ask": [
            "dra-lift",
            "dra-calibration",
            "dra-limits"
          ],
          "sha256": "38a49827252238e3b8863d05de4a79244f87b0ceaf1c2bca2793326a40829f12"
        },
        {
          "title": "Where waiting longer fails",
          "reply": "Make the phase vary across the ring while keeping the visible picture fixed. There are even local examples where a longer record of those visible quantities still cannot tell the stresses apart.",
          "detail": "At the equator the missing component is parallel to the planar state. The explicit all-time counterexample is local and lacks finite norm on the whole plane. Its scope matters.",
          "ask": [
            "dra-lift",
            "dra-current",
            "dra-limits"
          ],
          "sha256": "e7c5d083a1a90de666e0d38c6e5239ede11f5fc80c3df274a9dd52cbba9b2587"
        },
        {
          "title": "A still radius can carry stress",
          "reply": "The current runs around the ring. Nothing flows across it. Yet the ring can still have a radial stress, and different windings can have different stresses.",
          "detail": "At radius one the preparations share density 5/4, scalar 3/4 and angular current one. The balance equation relates the radial stress derivative to angular stress. A calibrated phase reference could distinguish the windings.",
          "ask": [
            "dra-current",
            "dra-winding",
            "dra-calibration"
          ],
          "sha256": "375437b3e41da72d1d0a1e385f9546ae845481cb28964eab484f971c06400ea1"
        },
        {
          "title": "A loop with nine samples",
          "reply": "Join nine dots around a circle. The phase measured around that polygon is close to the smooth result. The difference matters if you want a precise estimate.",
          "detail": "At w = 1/5 the ordered phase is about 1.206533 radians for nine samples, versus 2π/5 in the smooth limit. The integer winding cancels from this closed overlap product.",
          "ask": [
            "dra-winding",
            "dra-nine",
            "dra-path"
          ],
          "sha256": "dd33ae42c0bbf1a2eb8209dc4d2b0a93817bf8e4c8e17241ada1805694d96b2b"
        },
        {
          "title": "Following the three paths",
          "reply": "The observer can compare a loop on one ring with a loop on a nearby ring. Here the radius chosen for each path comes from the model.",
          "detail": "The calculation bounds stress near radius one and checks 876 prefixes. A prescribed correspondence of radii lets the simulation be tested. It supplies no independent wave and cycle pair.",
          "ask": [
            "dra-path",
            "dra-measured",
            "dra-current"
          ],
          "sha256": "5939cd8fa8f56724c59fef0b78e34375d6d79c34ab2a3acb24add2f819ccb223"
        },
        {
          "title": "A beat with two contributions",
          "reply": "Combine two time patterns. Their relative phase now changes six radians per unit time. At the same radius the visible beat can agree even when the stresses differ.",
          "detail": "The model mixes energy sectors +3 and −3 in its chosen units. The interference is a calculated term in a free field. The calculation does not establish radiated energy or a particle trajectory.",
          "ask": [
            "dra-current",
            "dra-resonance",
            "dra-measured"
          ],
          "sha256": "16a7403a052e221a93ddacac3403ce82f64a8b248fafd1bd6152e4426bedf2fc"
        },
        {
          "title": "Following a point for one beat",
          "reply": "Follow the current for one cycle. The radius comes back, the angle advances, and the frame used to measure the phase matters.",
          "detail": "The small mixture uses amplitude 1/256. Nine times during a beat and nine angles around a circle are different sampling schedules. Specify the laboratory or rotating frame first.",
          "ask": [
            "dra-winding",
            "dra-nine",
            "dra-timing"
          ],
          "sha256": "61672413a26bd3abeadb76f5d1b67c7bc6d1d52b2e1587e5001df0e7a7a3b1b4"
        },
        {
          "title": "Turning and force are separate questions",
          "reply": "A phase can accumulate on a trip. To turn that observation into a claim about force, you would need to say what confines the motion and what pushes back.",
          "detail": "The page derives a phase contribution for the moving state, then examines an imposed guide. The guide introduces a constraint absent from the free annulus. The two models have different physical inputs.",
          "ask": [
            "dra-current",
            "dra-lift",
            "dra-measured"
          ],
          "sha256": "66e23b0fe198f57c6777ea4c4dce38ad579cc01fb8c6ff56d2f067eeff56726a"
        },
        {
          "title": "Which extra pickup works?",
          "reply": "For this menu of seventeen possible carriers, use two links and check their wrapped readings together. The best gap depends on what you are trying to distinguish.",
          "detail": "For integer labels from −8 to 8, lengths 1/17 and 4/17 attain minimum wrapped separation 4/17. Independent errors strictly below 2/17 turn guarantee a unique nearest label. A separate contrast uses an eighth wavelength.",
          "ask": [
            "dra-quarter",
            "dra-calibration",
            "dra-costs"
          ],
          "sha256": "23e10de50e1df0c11cbb17e0587d90799c85eccec699db8cac928de1f28f59b0"
        },
        {
          "title": "Give each factor its own clock",
          "reply": "Give each of four channels two timing options. Sixteen timing patterns are possible. Tying the clocks together loses information even if you take many samples.",
          "detail": "With positive visibility and the stated angular scans, independent endpoint choices give rank 256. Common timing saturates at 189. At zero visibility the rank falls to 81. A pattern includes multiple scalar observations.",
          "ask": [
            "dra-timing",
            "dra-mixers",
            "dra-size"
          ],
          "sha256": "60d161561662cb23dee7a4627eb1abf1e913b61402325538a8717ecaf35a7842"
        },
        {
          "title": "Full rank can still be fragile",
          "reply": "Imagine reading a scale with marks almost on top of each other. Every mark is distinct, yet a small error can make the answer unreliable.",
          "detail": "Under equal noise after normalisation the best least information eigenvalue for four independent factors is the fourth power of the single-factor value. At visibility 1/4 that single value is 1/101.",
          "ask": [
            "dra-calibration",
            "dra-timing",
            "dra-limits"
          ],
          "sha256": "09e05a9d3ea03aeadaa5327369e4a9ddf7b586aec8832a3c06cb878b445afcb4"
        },
        {
          "title": "How to test the ring story",
          "reply": "Ask for three calibrations before interpreting a real ring experiment. How is the phase referenced, how is stress measured and are the clocks aligned?",
          "detail": "The evidence here comprises model calculations and synthetic checks. Inferring radial pressure, emitted energy or a physical trembling motion from a diagram would require independent observations.",
          "ask": [
            "dra-measured",
            "dra-lean",
            "dra-limits"
          ],
          "sha256": "bd820ddf39a9e9810a443f4346537568688b4380ac55edb3c2badb2b0b56e31b"
        }
      ]
    },
    {
      "id": "fibre",
      "label": "Lifted paths",
      "title": "Lifted paths, harmonics and resonance",
      "role": "Companion II",
      "pdf": "files/Fibre-Transport.pdf",
      "sha256": "115abc8bc85b16e8694065d5ca5ed45cda6d3fbe5dedc08b4deb19a7c69974cf",
      "width": 1520,
      "height": 2150,
      "pages": [
        {
          "title": "What the sphere leaves out",
          "reply": "A dot can come back to the same place on a sphere while a hidden phase takes a different route. What else would you have to measure to tell the routes apart?",
          "detail": "This companion compares phase-sensitive links, harmonic coordinates, geometric transport and a driven lattice. Each experiment has its own observation law. All numerical results are synthetic.",
          "ask": [
            "dra-lift",
            "dra-winding",
            "dra-harmonics"
          ],
          "sha256": "226e94d523f9ae67cc6b97d41af0c16ffde2d22f5b6d3b05f0b2a5ef52852fc9"
        },
        {
          "title": "Number the quarter turns",
          "reply": "Count four readings from zero. A positive turn multiplies the starting field by one, i, minus one and minus i. The second index labels the reading.",
          "detail": "The subscript in ψ with indices w and k records complete turns and the quarter sample. A common phase, a spin rotation and the opposite phases of two propagation branches are different operations.",
          "ask": [
            "dra-nine",
            "dra-quarter",
            "dra-winding"
          ],
          "sha256": "ac1d8902213cd92c16c70d4416b90d57ea70a97b1540ed94c90d37cf80bf5271"
        },
        {
          "title": "When a sign cancels itself",
          "reply": "Put a minus sign on both sides of a product. The two signs cancel. A quantity built this way cannot tell whether the whole field reversed.",
          "detail": "In a neutral bilinear the common phase cancels against its conjugate. A coherent link to a fixed reference can retain the relative sign. Adding two separately measured intensities cannot recreate that link.",
          "ask": [
            "dra-current",
            "dra-quarter",
            "dra-lift"
          ],
          "sha256": "ca5448b946840b359310968b2adeda75d1df8b510e1384ba59041cc7378387ec"
        },
        {
          "title": "A reference can go quiet",
          "reply": "What if your reference is silent exactly where you want to compare phases? A second, nonzero reference can save the comparison. Without one, the honest answer may be unknown.",
          "detail": "Four calibrated links determine an outer product in the two-component model. A common phase remains free. Check which physical channel provides the reference before interpreting a recovered sign.",
          "ask": [
            "dra-lift",
            "dra-calibration",
            "dra-limits"
          ],
          "sha256": "3c5c41807647d892c4d9ca0297c2721d62d81713e15391979d79f999761cc0cd"
        },
        {
          "title": "Four samples have limits",
          "reply": "Four quarter steps can isolate one claimed tone if we know what else is present. Let an extra tone in and it may be indistinguishable.",
          "detail": "For the stated real spectrum of even orders through eight plus the first harmonic, nine stations and two specified extra phases suffice. Eleven real readings are minimal. Admitting order minus three changes the quarter-step result.",
          "ask": [
            "dra-harmonics",
            "dra-nine",
            "dra-costs"
          ],
          "sha256": "44fce35c78358bf606817d1a4c6bca5714cf2a0873d412d24e795125231fe39e"
        },
        {
          "title": "Same sphere, different journeys",
          "reply": "Watch the relative motion of two hands. Both hands can make extra turns together without changing what you see between them.",
          "detail": "Two lifts share the same timed sphere trace. Their forward branches make three turns and one turn. The letters X and Y on this page name path coordinates in grid units.",
          "ask": [
            "dra-lift",
            "dra-winding",
            "dra-path"
          ],
          "sha256": "8ec64dba07baac4911abe3bb5538ed9cbeaccc16080323b6d03c731879860290"
        },
        {
          "title": "A knot the projection misses",
          "reply": "In the specified embedding, a trefoil and an unknot cast the same moving trace on the sphere. That is an explicit ambiguity, even with timing.",
          "detail": "One calibrated comparison distinguishes the two examples. Recovering an unknown winding requires a bound on motion between samples. A closed phase return also depends on the connection convention.",
          "ask": [
            "dra-lift",
            "dra-winding",
            "dra-measured"
          ],
          "sha256": "9026fe8b486ffcbe717accf078b8891445fb3a7416d4c56a86bed9f75d9d4ab9"
        },
        {
          "title": "Ask for another sample in the gap",
          "reply": "If a hand can travel too far between observations, you may miss an entire turn. The observer checks the bound and asks for an extra sample where the history is ambiguous.",
          "detail": "The forward branch must stay nonzero. The assumed total motion per step is at most 1/9 turn on one walk and 1/18 on the other. The bounds include travel between visits.",
          "ask": [
            "dra-winding",
            "dra-costs",
            "dra-limits"
          ],
          "sha256": "f39c59d52ef0fb1172f5d846688f1e5bb1ecc6900f1f7462e45527cab141ddc4"
        },
        {
          "title": "Squaring the phase has a cost",
          "reply": "A squared phase makes opposite signs agree. Recovering the winding can now take many more comparisons on the same path.",
          "detail": "With the nine marks mandatory and the stated step bounds, nine signed readings suffice on the examples. Squared readings need 25 in total on the registered walks and 17 on the graph lifts.",
          "ask": [
            "dra-winding",
            "dra-nine",
            "dra-costs"
          ],
          "sha256": "0e0bc329f71bcef2713badbac24ec3ce46d6e24123b6f0ef0dbfdf3af7e56437"
        },
        {
          "title": "How a pickup becomes a link",
          "reply": "A second pickup helps only if it has a known distance and a shared timing reference. The simulation turns raw samples into phase comparisons before counting turns.",
          "detail": "The tests fit sine and cosine coefficients from 1,440 samples at 48 kHz. The optical example reads a beat against a local oscillator. This does not sample the optical carrier at audio speed.",
          "ask": [
            "dra-media",
            "dra-quarter",
            "dra-calibration"
          ],
          "sha256": "b208c277b080fa0a668ae799f4a2ce59b3daf9c1024f4ccc24088828da0fd7f5"
        },
        {
          "title": "Keep the depth coordinate",
          "reply": "Point in a direction and you still have a choice of depth. A harmonic can disappear at one depth and return at another, even if you keep pointing the same way.",
          "detail": "The degree-eight lift on the three-sphere has 81 coupled coordinates. Each angular function carries a depth factor involving w and a Gegenbauer polynomial. At the poles use the polynomial continuation.",
          "ask": [
            "dra-harmonics",
            "dra-polynomial",
            "dra-lift"
          ],
          "sha256": "c207e3c6a7e1f4ca21398d0472d189184f07174075ff6066310e059f1e227678"
        },
        {
          "title": "Carry a matrix onto the sphere",
          "reply": "Imagine moving a whole row of a table into a new set of coordinates. The conversion mixes entries. Moving a single label in isolation would miss the pattern.",
          "detail": "The two-by-two complex matrix has unit determinant and is unitary. Its degree-eight representation checks phases and normalisations independently. Removing depth at the start can erase an angular degree.",
          "ask": [
            "dra-matrix",
            "dra-harmonics",
            "dra-lift"
          ],
          "sha256": "1779c4151553cf97641e0b44ff905b4bd36553b9afb05c37d35fd20c2a13afda"
        },
        {
          "title": "A bump, a dip and a flat ring",
          "reply": "Flip a bump into a dip. The height changes sign while the Gaussian curvature stays the same. Even on the zero-curvature ring the surface still bends in one direction.",
          "detail": "At radius one the heights are ±3/4 and K is zero. In this experiment depth equals height. At depth 1/4 all thirteen channels of degree six vanish, leaving rank 68 of 81.",
          "ask": [
            "dra-path",
            "dra-harmonics",
            "dra-lift"
          ],
          "sha256": "99fcb22eca1be536178095930a6e9969700512a436d295d0105f5f5ef77ee561"
        },
        {
          "title": "What the tesseract leaves open",
          "reply": "The sixteen corners are only part of the sampling grid. Now turn the grid while keeping the depth information and watch how many independent readings become available.",
          "detail": "On the normalised four-coordinate ternary grid the ranks for one, two and three orientations are 35, 69 and 81. Dropping depth gives 39 even with three orientations. Tying orientation to sign gives 66.",
          "ask": [
            "dra-matrix",
            "dra-harmonics",
            "dra-size"
          ],
          "sha256": "6f22f28a420b69c04418b1fcdb2f7a2e6f748e31f6256e5caf28cd53d73add43"
        },
        {
          "title": "Which part of the sphere can you reach?",
          "reply": "Two depths can both let you recover the angular pattern. They may give very different noise sensitivity when the goal is to read a wave direction.",
          "detail": "At w = 3/4 and 4/7 the angular ranks both equal 81. The best minima for the Stokes designs differ. A sensor layout should be judged against its intended recovery task.",
          "ask": [
            "dra-calibration",
            "dra-quarter",
            "dra-costs"
          ],
          "sha256": "5ac3abbcf7a3a5b64ec6e1b3c88e334ef066217b53814d8433bc2f75b7b3d40b"
        },
        {
          "title": "What happens between the marks?",
          "reply": "A clock face shows the visits you marked. A continuous walk can carry information between those visits. Keep the phase of each branch as it moves.",
          "detail": "A nine-station orbit has at most nine distinct sampled dimensions here. A continuous straight winding of type (2,3) has 49 distinct frequencies. The intermediate phases are consequential.",
          "ask": [
            "dra-nine",
            "dra-winding",
            "dra-path"
          ],
          "sha256": "a5960ce49b6e76465c4682afac951134d699cd3b8cd8a75717b9ac4d6987223c"
        },
        {
          "title": "Which visits can we skip?",
          "reply": "Try dropping the same two visits from each block of the walk. Most choices keep all the information. Four particular choices lose two dimensions each.",
          "detail": "For the stated forward fraction and zero-based Kagome offsets, 51 of 55 designs achieve rank 81. Omitting (0,5), (0,10), (2,6) or (5,10) gives rank 79.",
          "ask": [
            "dra-path",
            "dra-costs",
            "dra-limits"
          ],
          "sha256": "24a823584635c44dc3074d6df92d014f39f2e38afdc9cf82706ca5a8579da95d"
        },
        {
          "title": "Folding eight triangles",
          "reply": "Fold four panels up and four down. The seams show where the charts meet. A rule for turning a wave as it crosses a seam still has to be supplied.",
          "detail": "The glued sphere has six vertices, twelve edges and eight triangular faces before subdivision. A pyramid matching one loop can disagree on others. The fourth coordinate in the lift is independent of this folding.",
          "ask": [
            "dra-path",
            "dra-lift",
            "dra-harmonics"
          ],
          "sha256": "1354ca7610c9d46fadb7d69de8d59236a03dcdeb60faa3ea1479eb35f3e6a324"
        },
        {
          "title": "How the charts turn a wave",
          "reply": "Trace the same route on the two curved caps. The ruler and the rule for comparing directions change. The resulting turns can be tested one edge at a time.",
          "detail": "The model specifies a radial map, metric and transport convention. The checks compare predicted phases across 14,892 order and prefix combinations. They do not derive a physical vortex force.",
          "ask": [
            "dra-path",
            "dra-measured",
            "dra-nine"
          ],
          "sha256": "621946cf2149a13fa582949f64d0d837fe92b9c3188df7d10cf4c55b0f631b5b"
        },
        {
          "title": "Choose a triangle that separates labels",
          "reply": "Imagine a row of nearly identical clock hands. Choose a loop that puts even the closest pair far enough apart to tell them apart.",
          "detail": "There are 33 return labels, including one unchanged label shared by several contributions. Reversing a loop inverts its phase. Changing curvature need not invert it.",
          "ask": [
            "dra-path",
            "dra-harmonics",
            "dra-calibration"
          ],
          "sha256": "88ef9d26cf3d71e2d38fd679e704340ae62b3de77483b273604e7cc9c37c9d24"
        },
        {
          "title": "One unknown versus a mixture",
          "reply": "Telling which single tone played is easier than finding the amount of every tone in a chord. Here the observer repeats two different loops to tease out the mixture.",
          "detail": "For the two specified loops and a stable launch, words of total length at most three have rank 25. Length four reaches 33. Contributions sharing the unchanged response still add together.",
          "ask": [
            "dra-harmonics",
            "dra-word",
            "dra-costs"
          ],
          "sha256": "1493dcd3dadaa21147057e33fc15acc842955aadfa59a88cc83b14453e0834a7"
        },
        {
          "title": "A background that already moves",
          "reply": "First watch the lattice on its own. Then drive it. Finally release it. Those three records help separate the original motion from the response to the drive.",
          "detail": "This is a finite numerical recurrence. The scalar and vector lattice gains at the same test frequency differ sharply. A background frequency alone cannot predict the response of the coupled model.",
          "ask": [
            "dra-resonance",
            "dra-measured",
            "dra-residual"
          ],
          "sha256": "cee6138d71a8de253bdbb1deda263d9d9555583622703c085e92228c9637a179"
        },
        {
          "title": "Where to sweep the frequency",
          "reply": "Instead of guessing a favourite frequency, predict how strongly the moving background will respond. Then check selected predictions by driving it in opposite directions.",
          "detail": "A linearised calculation estimates finite-window gains on a frequency grid. Opposite small drives in the nonlinear recurrence supply a central-difference comparison. The time window and measured direction matter.",
          "ask": [
            "dra-resonance",
            "dra-calibration",
            "dra-measured"
          ],
          "sha256": "bbbe2aefd9c91faf39b607e91db9b77c262086770f6a4e81833a2f20fcb6070c"
        },
        {
          "title": "Drive, then let go",
          "reply": "What responds most strongly while you push may differ from what keeps ringing when you stop. Read both peaks before calling either one the resonance.",
          "detail": "For order eleven at start 1,280 the drive and release bins are 203 and 210. The two-plane approximation improves the later fit, yet has large error during the early transient.",
          "ask": [
            "dra-resonance",
            "dra-limits",
            "dra-residual"
          ],
          "sha256": "d59c198ef20f0265f3a2b50e987bfc3d1281600dc300ac5009f5263559441952"
        },
        {
          "title": "A signal can vanish in an average",
          "reply": "Drive two patterns together. Reverse each one independently. Four readings let you isolate what changed because both were present, even if a simple average hides it.",
          "detail": "The signed mixed contrast cancels under the stated translation symmetry when averaged. A transient can break that symmetry. Shifting one drive by a bin also moves the dominant mixed lines.",
          "ask": [
            "dra-cancellation",
            "dra-resonance",
            "dra-harmonics"
          ],
          "sha256": "d20d8a3c0d8c1be9283367a01077900b6f184dcdbcf08ff22d3ad28bf071363f"
        },
        {
          "title": "Three reasons for a zero",
          "reply": "First move the pickup. Next sample more angles. Finally reverse one input. Each test addresses a different reason why a reading might vanish.",
          "detail": "In the toy quadratic response, one cancellation is local, a second occurs at all nine sites, and a third persists at every angle. A negative harmonic coefficient alone is still a harmonic.",
          "ask": [
            "dra-cancellation",
            "dra-polynomial",
            "dra-nine"
          ],
          "sha256": "d7034d79c691c5f5bc42f05c8f4ac4d42ed8edc98a84d124ad1b1c12f2822640"
        },
        {
          "title": "Three labels, one wave",
          "reply": "Read the three labels as text. Minus nine, plain nine and plus nine select different charts. If you treat them as ordinary numbers you lose the distinction between the last two.",
          "detail": "The order is hyperbolic, flat and spherical. The label, the station, the common half turn and the direction of travel are separate fields. A modulo-nine conversion would collapse every chart label.",
          "ask": [
            "dra-nine",
            "dra-zeros",
            "dra-path"
          ],
          "sha256": "b757c0186b4dbd5db2a3183592234a60bed3d5a1a6b4e9e8d0b0812d396b8b65"
        },
        {
          "title": "How many angles isolate a harmonic?",
          "reply": "On nine clock marks, order seven and order minus two land in the same bin. They can even cancel. Seven well-chosen extra positions recover order seven.",
          "detail": "For nonzero orders through eight, the additional point count is the larger of the absolute order and nine minus that number. Eight extra positions recover the whole band. This is a different seven from the main paper.",
          "ask": [
            "dra-harmonics",
            "dra-nine",
            "dra-seven"
          ],
          "sha256": "b4bf1a7e9fc0bcf73d734706fe0c189ca017fd494edc7ea21232a34232acf374"
        },
        {
          "title": "Choose the loop before knowing the chart",
          "reply": "If two routes look alike for one allowed radius, a confident guess there could be wrong. Compare loops by their smallest separation over all allowed radii.",
          "detail": "The real orientation-independent score uses a nonzero reference. The winning station gaps are 1, 2 and 6 in the stated search. A complex detector or a different menu may select differently.",
          "ask": [
            "dra-path",
            "dra-calibration",
            "dra-costs"
          ],
          "sha256": "0a617b1c24ce3e8331393eb9626d7033f8e404e59928990858b01c8fc86b880d"
        },
        {
          "title": "Check between the endpoints",
          "reply": "Testing a few radii can miss a narrow crossing. A bound on how fast the answer changes lets the observer check what happens in the gaps.",
          "detail": "The paper combines endpoint comparisons with an interval argument. A second check uses a derivative bound and 2,048 subinterval midpoints. A grid by itself would leave an uncertainty.",
          "ask": [
            "dra-calibration",
            "dra-limits",
            "dra-lean"
          ],
          "sha256": "1f084ffe9ba34a5b765e6afea83fc53e4f4d78da13a8dc2bcf6339c28acc21e2"
        },
        {
          "title": "A second gap when needed",
          "reply": "Move the pickup when the two directions become hard to separate. Move around the circle when two angular patterns overlap. These are different adjustments.",
          "detail": "The synthetic tests start with cancellation at the native angles. When the absolute sine of the pickup phase drops below 0.2, the observer requests a second gap for the affected lines.",
          "ask": [
            "dra-media",
            "dra-quarter",
            "dra-cancellation"
          ],
          "sha256": "4c4b2c4b3c955aa984453894caebfd7f1849acc7dee92fd0b9e78e514b21e295"
        },
        {
          "title": "Predict a line you kept back",
          "reply": "One high harmonic can give several possible turns. A neighbouring order can break the tie. Save other lines to check whether the chosen turn predicts them.",
          "detail": "A ratio of responses at orders six and seven removes a shared calibration gain when the required factors are nonzero. A relative gain error can imitate a different turn. Flat orientation stays unresolved.",
          "ask": [
            "dra-harmonics",
            "dra-calibration",
            "dra-limits"
          ],
          "sha256": "b8279d3582b9658f7b59c859f244059078dcf44520c4886cb9d5b1a7c7dd49dd"
        },
        {
          "title": "How to verify the calculation",
          "reply": "Pick one result and trace it back. Is it an algebraic identity, an interval estimate or a simulation? Each has a different check.",
          "detail": "The source inventory lists Lean statements and negative controls. The paper also relies on written derivations and numerical trials. Recompiling the formal files checks the statements they contain.",
          "ask": [
            "dra-lean",
            "dra-measured",
            "dra-start"
          ],
          "sha256": "63dde93b9de66d8f52143f0307dea567e63a79fbb511d84b302dc41098ff5e00"
        }
      ]
    }
  ],
  "tour": [
    "dra-start",
    "dra-anchor",
    "dra-modular",
    "dra-size",
    "dra-quarter",
    "dra-hom",
    "dra-rational",
    "dra-polynomial",
    "dra-seven",
    "dra-costs",
    "dra-measured",
    "dra-hodge"
  ],
  "questions": [
    {
      "id": "dra-start",
      "section": "dra",
      "scope": "Example",
      "label": "Try the shift",
      "question": "What can disappear when all three readings change?",
      "reply": "Try adding one to every probe. All three readings change, but the gaps stay exactly the same. DRA asks which facts survive a change of representation and which extra reading could bring a missing fact back.",
      "keywords": [
        "DRA",
        "meaning",
        "domain",
        "representation",
        "algebra",
        "hidden",
        "shift",
        "change",
        "together",
        "spacing",
        "introduction",
        "what",
        "is",
        "dra",
        "simple"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-anchor",
        "dra-modular",
        "dra-size"
      ],
      "paper": "wave",
      "page": 1,
      "action": "shift",
      "detail": "Domain Representation Algebra starts by naming the input, the operation and the claim to preserve. Here the operation keeps relative differences and discards a common shift. Try the uneven example as well."
    },
    {
      "id": "dra-anchor",
      "section": "dra",
      "scope": "Example",
      "label": "Keep an anchor",
      "question": "How do we get the original readings back?",
      "reply": "Keep the third reading as an anchor. Subtract the second gap to recover the first reading, then add the first gap to recover the middle reading. Uneven spacing works too.",
      "keywords": [
        "anchor",
        "offsets",
        "recover",
        "why",
        "mean",
        "average",
        "reading",
        "total",
        "sum",
        "calibration",
        "gap",
        "probe",
        "third",
        "reverse"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-modular",
        "dra-matrix",
        "dra-zeros"
      ],
      "paper": "wave",
      "page": 2,
      "action": "shift",
      "detail": "For d = (b − c, c − a, a − b), a = c − d₂ and b = c + d₁. Over ordinary numbers the total also works because 3x = s·1 + Aᵀd. Two gaps plus an independent anchor suffice."
    },
    {
      "id": "dra-modular",
      "section": "dra",
      "scope": "Example",
      "label": "Try mod 3",
      "question": "Why does the sum fail modulo three?",
      "reply": "Shift three readings up by one. Their total rises by three. On a clock with three places that change lands exactly where it started. Keep one calibrated reading instead.",
      "keywords": [
        "modulo",
        "modular",
        "residues",
        "mod",
        "3",
        "sum",
        "ternary",
        "clock",
        "integer",
        "wrap"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-anchor",
        "dra-zeros",
        "dra-nine"
      ],
      "paper": "wave",
      "page": 2,
      "action": "mod",
      "detail": "Modulo three the total s equals d₂ − d₃, so it repeats information we already had. For the repository’s 27 ternary inputs there are only nine residue triples of differences. Retaining c separates all 27."
    },
    {
      "id": "dra-zeros",
      "section": "dra",
      "scope": "Example",
      "label": "Meaning of zero",
      "question": "Does zero always mean nothing?",
      "reply": "Zero can mean two readings agree. It can also mean a sensor is at its baseline. A missing reading is a separate case. Ask what the field was meant to record.",
      "keywords": [
        "ternary",
        "three",
        "zero",
        "missing",
        "baseline",
        "type",
        "contract",
        "field",
        "tvt",
        "tva",
        "unknown",
        "invalid"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-nine",
        "dra-contract",
        "dra-layers"
      ],
      "paper": "wave",
      "page": 3,
      "action": "mod",
      "detail": "A typed field records the meaning, scope, mapping version and origin of a value. The ternary carrier has three possible symbols. A missing sample needs an explicit validity rule, never an automatic substitution of zero."
    },
    {
      "id": "dra-matrix",
      "section": "dra",
      "scope": "Example",
      "label": "Matrix rank",
      "question": "How do I read a matrix and its rank?",
      "reply": "A matrix is a recipe with one line for each answer. The three gap recipes add to zero, so once you know two of them the third is forced. That makes the rank two.",
      "keywords": [
        "matrix",
        "matrices",
        "linear",
        "algebra",
        "rank",
        "kernel",
        "nullity",
        "vector",
        "null",
        "space",
        "dimension",
        "input",
        "columns"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-anchor",
        "dra-tensor",
        "dra-parity"
      ],
      "paper": "wave",
      "page": 5,
      "action": "shift",
      "detail": "For ordinary triples the kernel of the cyclic difference matrix is the line spanned by (1,1,1). Rank counts independent outputs. Rank plus the dimension of that kernel equals three. Other matrices in the paper have different roles."
    },
    {
      "id": "dra-polynomial",
      "section": "dra",
      "scope": "Vocabulary",
      "label": "Polynomials",
      "question": "What is a polynomial?",
      "reply": "Take a number, square it, add twice the number, then add one. That is a polynomial. Try three. You get nine plus six plus one, which makes sixteen.",
      "keywords": [
        "polynomial",
        "polynomials",
        "what",
        "are",
        "polynomials",
        "powers",
        "variable",
        "coefficient",
        "cube",
        "square",
        "graph",
        "higher",
        "degree",
        "x",
        "squared",
        "quadratic",
        "function"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-rational",
        "dra-sigma",
        "dra-sigmoid"
      ],
      "paper": "wave",
      "page": 7,
      "action": "poly",
      "detail": "A polynomial is a finite sum of coefficients times whole, nonnegative powers of variables. Constants count. A reciprocal such as 1/x is different. More powers can fit more samples. They do not by themselves establish rotation compatibility."
    },
    {
      "id": "dra-sigma",
      "section": "dra",
      "scope": "",
      "label": "Read sigma",
      "question": "Is sigma the same as a sum sign?",
      "reply": "They look similar. The big sum sign tells you to add terms. On page 26 capital sigma is the name of one particular number. On page 27 lowercase sigma with indices gives a divisor sum.",
      "keywords": [
        "sigma",
        "summation",
        "sum",
        "greek",
        "alphabet",
        "symbols",
        "capital",
        "lowercase",
        "divisor",
        "signs",
        "∑",
        "Σ",
        "σ",
        "pronounce"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-sigmoid",
        "dra-polynomial",
        "dra-current"
      ],
      "paper": "wave",
      "page": 26,
      "action": "sum",
      "detail": "For the roots of J² − ΣJ + Π, Σ is their sum and Π their product. The expression σ₁(6) adds the positive divisors 1, 2, 3 and 6 to give 12. The ring paper also uses indexed sigma for matrices."
    },
    {
      "id": "dra-sigmoid",
      "section": "dra",
      "scope": "Vocabulary",
      "label": "Sigmoid curve",
      "question": "What is a sigmoid, and is it used here?",
      "reply": "A sigmoid is an S-shaped curve. Try the same input on both curves. At zero the logistic one gives a half and this algebraic one gives zero. Neither is needed to follow the paper.",
      "keywords": [
        "sigmoid",
        "logistic",
        "algebraic",
        "expit",
        "activation",
        "s",
        "curve",
        "name",
        "symbol"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-sigma",
        "dra-polynomial",
        "dra-start"
      ],
      "paper": "wave",
      "page": 7,
      "action": "sigmoid",
      "detail": "The logistic example 1/(1 + exp(−x)) has range (0,1). The algebraic example x/√(1 + x²) has range (−1,1). At x = 1 they give about 0.731 and 0.707. Sigma symbols in the paper have separate meanings."
    },
    {
      "id": "dra-size",
      "section": "dra",
      "scope": "",
      "label": "Why 256?",
      "question": "Where does 256 come from?",
      "reply": "Choose one of four letters on each of four channels. That gives four times four times four times four, or 256 ordered choices. The geometric table has the same size for its own reason.",
      "keywords": [
        "why",
        "256",
        "coordinates",
        "channels",
        "entries",
        "4",
        "4",
        "joint",
        "space",
        "match",
        "key",
        "70",
        "size"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-tensor",
        "dra-hom",
        "dra-hodge"
      ],
      "paper": "wave",
      "page": 4,
      "action": "count",
      "detail": "Each of two first cohomology spaces has dimension two. Their tensor product has dimension four, then four ordered factors give 256. The count alone cannot identify a correspondence. The common real fixed part has dimension 70."
    },
    {
      "id": "dra-tensor",
      "section": "dra",
      "scope": "",
      "label": "Tensors",
      "question": "What is a tensor doing here?",
      "reply": "Imagine four people each choosing one letter. Keep their choices in order. Each address names a product you can measure on the same trial and then average.",
      "keywords": [
        "tensor",
        "tensors",
        "tensor",
        "product",
        "multilinear",
        "order",
        "product",
        "moment",
        "correlation",
        "four",
        "dimensions"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-word",
        "dra-size",
        "dra-hom"
      ],
      "paper": "wave",
      "page": 2,
      "action": "count",
      "detail": "Here a tensor product combines one vector from each channel. A sum of weighted products records a mixture. Multiplying four separate averages can lose correlations between the simultaneous readings."
    },
    {
      "id": "dra-word",
      "section": "dra",
      "scope": "",
      "label": "Read XYNZ",
      "question": "How do I read a word like XYNZ?",
      "reply": "Read left to right. Take X from channel one, Y from channel two, N from channel three and Z from channel four. Multiply on each shot and then combine the shots with their weights.",
      "keywords": [
        "word",
        "words",
        "symbol",
        "channels",
        "xynz",
        "xyz",
        "nxyz",
        "notation",
        "direct",
        "read",
        "shot",
        "names"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-powers",
        "dra-seven",
        "dra-tensor"
      ],
      "paper": "wave",
      "page": 2,
      "action": "words",
      "detail": "N measures total intensity. X and Y are twice the real and imaginary parts of the forward-conjugate times the reverse amplitude. Z is forward intensity minus reverse intensity. Moving a letter changes the address."
    },
    {
      "id": "dra-powers",
      "section": "dra",
      "scope": "",
      "label": "Power only",
      "question": "Why can power alone miss a direction?",
      "reply": "Swap a pure forward wave for a pure reverse wave of equal strength. All the power samples agree. The direction has changed. A shared phase reference can reveal the change.",
      "keywords": [
        "power",
        "intensity",
        "forward",
        "reverse",
        "travelling",
        "standing",
        "mixed",
        "175",
        "81",
        "hidden",
        "directional",
        "readings"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-quarter",
        "dra-costs",
        "dra-mixers"
      ],
      "paper": "wave",
      "page": 2,
      "action": "count",
      "detail": "For these pickups, power at any gap depends only on N, X and Y. That makes 3⁴ = 81 power words. The remaining 4⁴ − 3⁴ = 175 contain Z. This count assumes arbitrary normalised mixtures and the specified direct basis."
    },
    {
      "id": "dra-quarter",
      "section": "dra",
      "scope": "",
      "label": "Quarter turns",
      "question": "Why compare quarter and half wavelengths?",
      "reply": "A half wavelength flips the whole field. Power alone misses that flip. A quarter wavelength lets a coherent comparison detect the imbalance between forward and reverse waves.",
      "keywords": [
        "quarter",
        "half",
        "turn",
        "pickup",
        "spacing",
        "frequency",
        "phase",
        "wavelength",
        "coherent",
        "sign",
        "reversal",
        "why",
        "gap",
        "light",
        "sound"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-media",
        "dra-nine",
        "dra-powers"
      ],
      "paper": "wave",
      "page": 2,
      "action": "phase",
      "detail": "At θ = π the pickup is −P₀. At θ = π/2 it is i(F − R). The imaginary part of the conjugate of P₀ times Pθ is Z sin θ. A weak or missing reference still needs care."
    },
    {
      "id": "dra-path",
      "section": "dra",
      "scope": "",
      "label": "Three layers",
      "question": "What are the three geometric layers?",
      "reply": "Think of trying the same walk with three rules for carrying a direction. The spherical, flat and hyperbolic rules can give different turns even at the same marked station.",
      "keywords": [
        "geometry",
        "geometric",
        "layers",
        "transport",
        "paths",
        "kagome",
        "spherical",
        "hyperbolic",
        "euclidean",
        "chart",
        "curvature",
        "maps",
        "flat",
        "phase",
        "holonomy"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-nine",
        "dra-winding",
        "dra-residual"
      ],
      "paper": "wave",
      "page": 3,
      "action": "phase",
      "detail": "The model uses chart signs κ = +1, 0, −1. Each prefix has a unit phase multiplier. Their scalar products commute. These are specified parallel transport rules. A fourth residual computed by subtraction adds no independent reading."
    },
    {
      "id": "dra-nine",
      "section": "dra",
      "scope": "",
      "label": "The 9 labels",
      "question": "Why keep 0 to 8 and three versions of 9?",
      "reply": "Zero is a real clock station. Minus nine, plain nine and plus nine are text labels for the three charts. Keep a separate mark for a sign flip and another record for the number of turns.",
      "keywords": [
        "9",
        "nine",
        "clock",
        "0",
        "8",
        "station",
        "tag",
        "sign",
        "three",
        "label",
        "minus",
        "plus",
        "marker",
        "chart"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-winding",
        "dra-harmonics",
        "dra-zeros"
      ],
      "paper": "fibre",
      "page": 27,
      "action": "alias",
      "detail": "The ordered labels −9, 9 and +9 mean hyperbolic, flat and spherical. Parsing them as integers merges the last two. Reducing modulo nine merges all three. The nine samples can also alias distinct angular orders."
    },
    {
      "id": "dra-winding",
      "section": "dra",
      "scope": "",
      "label": "Count turns",
      "question": "Can a clock tell how many turns we made?",
      "reply": "If you look away and a hand makes a whole turn, it can look unchanged. To count turns you need a reference and a limit on how far the hand can travel while you look away.",
      "keywords": [
        "winding",
        "unwind",
        "fibre",
        "clock",
        "path",
        "lift",
        "loop",
        "turn",
        "phase",
        "knot",
        "holonomy",
        "clockwise"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-lift",
        "dra-nine",
        "dra-harmonics"
      ],
      "paper": "fibre",
      "page": 8,
      "action": "alias",
      "detail": "With a continuous nonzero branch, a strict bound below a half turn of total motion per gap gives a unique short increment. The observer asks for more samples if several windings fit its stated bounds."
    },
    {
      "id": "dra-hom",
      "section": "dra",
      "scope": "",
      "label": "Compatible maps",
      "question": "What is a map that respects a turn?",
      "reply": "Move first and translate second. Then try translating first and moving second. A compatible rule gives the same final answer either way. More than one rule can pass that test.",
      "keywords": [
        "hom",
        "homomorphism",
        "transport",
        "commute",
        "equivariant",
        "intertwiner",
        "12870",
        "ambiguity",
        "covariance",
        "map",
        "homological",
        "algebra"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-pair",
        "dra-rational",
        "dra-tensor"
      ],
      "paper": "wave",
      "page": 6,
      "action": "maps",
      "detail": "Hom is the space of linear maps. The equation H(g)A = AW(g) selects intertwiners. The common real rotation in the joint model leaves 12,870 free linear parameters. Finding one compatible map does not make it unique."
    },
    {
      "id": "dra-rational",
      "section": "dra",
      "scope": "",
      "label": "Why fractions?",
      "question": "Why do fractions change the answer?",
      "reply": "A real number can be an exact fraction, or it can be something like the square root of two. Insisting on fractions in a fixed basis is an extra condition. It rules out many otherwise possible maps.",
      "keywords": [
        "rational",
        "number",
        "fraction",
        "irrational",
        "real",
        "q",
        "coordinate",
        "basis",
        "restriction",
        "rank",
        "4",
        "obstruction",
        "proof"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-polynomial",
        "dra-hodge",
        "dra-projection"
      ],
      "paper": "wave",
      "page": 7,
      "action": "maps",
      "detail": "For the stated target, rational linear maps intertwining a separating turn with an orthogonal source action have rank at most four. The polynomial version requires its own domain assumptions. A set of fitted decimals cannot certify rationality."
    },
    {
      "id": "dra-hodge",
      "section": "dra",
      "scope": "",
      "label": "Hodge scope",
      "question": "Does this prove the Hodge conjecture?",
      "reply": "No. We study one particular geometric example. The paper shows why a matching table size and matching turns still leave the observer without a unique map to geometry.",
      "keywords": [
        "hodge",
        "conjecture",
        "solved",
        "proof",
        "prove",
        "millennium",
        "geometry",
        "elliptic",
        "curves",
        "algebraic",
        "cycle",
        "classes",
        "open",
        "hodge",
        "classes"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-size",
        "dra-rational",
        "dra-measured"
      ],
      "paper": "wave",
      "page": 4,
      "action": "maps",
      "detail": "The general question concerns rational classes of type (p,p) on every smooth projective complex variety and rational combinations of algebraic cycle classes. Here one sector from a specified elliptic pair has four rational fixed directions. No independent wave and cycle pairs were measured."
    },
    {
      "id": "dra-projection",
      "section": "dra",
      "scope": "",
      "label": "Four summaries",
      "question": "Is reading four summaries enough?",
      "reply": "A shadow tells you something real about an object. It does not tell you whether the whole object sits in the shadow plane. The four summaries are projections.",
      "keywords": [
        "four",
        "43",
        "summaries",
        "projected",
        "projection",
        "membership",
        "fixed",
        "directions",
        "invariant",
        "coefficients",
        "shadow"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-costs",
        "dra-seven",
        "dra-calibration"
      ],
      "paper": "wave",
      "page": 9,
      "action": "cost",
      "detail": "For the repeated calibration B, obtaining all four coefficients from direct coordinates needs exactly 43 additional words after powers. A whole-table membership claim is separate. Even another compatible calibration can change the four readings."
    },
    {
      "id": "dra-seven",
      "section": "dra",
      "scope": "",
      "label": "Seven readings",
      "question": "Why are seven extra readings enough?",
      "reply": "Put two Zs in any two of four places. Fill the other places with X. There are six choices. Add the word with four Zs. Those seven help answer one specific yes-or-no question.",
      "keywords": [
        "seven",
        "7",
        "xxzz",
        "zzzz",
        "why",
        "minimum",
        "direct",
        "separation",
        "words",
        "witness",
        "extra",
        "tests"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-costs",
        "dra-calibration",
        "dra-projection"
      ],
      "paper": "wave",
      "page": 12,
      "action": "words",
      "detail": "After all 81 powers the seven words separate the normalised positive mixtures from the pulled-back fixed candidates whenever 2a + c > 1 in the repeated calibration family. Six can fail at β = 19/11. A direct combined functional would have a different cost."
    },
    {
      "id": "dra-costs",
      "section": "dra",
      "scope": "",
      "label": "Compare costs",
      "question": "Why do I hear 7, 43 and 175?",
      "reply": "First name the job. Seven can rule out a match in the separated family. Forty-three recover four summaries for one calibration. All 175 remaining words are needed to recover an arbitrary mixture in this model.",
      "keywords": [
        "cost",
        "7",
        "43",
        "175",
        "samples",
        "measurements",
        "readings",
        "counts",
        "how",
        "many",
        "additional",
        "free",
        "adaptive"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-seven",
        "dra-projection",
        "dra-mixers"
      ],
      "paper": "wave",
      "page": 12,
      "action": "cost",
      "detail": "All three start after the power words. Seven is a sharp worst case for direct coordinates in the stated separation problem. A batch of readings, one prepared pair and one scalar are different units. Specify the sensor before comparing costs."
    },
    {
      "id": "dra-calibration",
      "section": "dra",
      "scope": "",
      "label": "Change scale",
      "question": "Can changing the scale change the verdict?",
      "reply": "Yes. With a scale of one and a half, all the power readings can agree while the full sets of tables are disjoint. Changing the calibration again can allow a full match.",
      "keywords": [
        "calibration",
        "scale",
        "sensitivity",
        "threshold",
        "beta",
        "error",
        "noise",
        "condition",
        "number",
        "overlap",
        "positive"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-seven",
        "dra-projection",
        "dra-limits"
      ],
      "paper": "wave",
      "page": 11,
      "action": "scale",
      "detail": "For the scale family β > 0, power overlap begins at √2. Full overlap begins at √3. These are existence statements. Membership for a particular table needs an additional check."
    },
    {
      "id": "dra-pair",
      "section": "dra",
      "scope": "",
      "label": "Why 70 pairs?",
      "question": "What is special about the seventieth pair?",
      "reply": "A pair includes one known launch and all 256 outputs in a known frame. With fewer than seventy pairs an untested direction can remain. Seventy carefully chosen pairs suffice under the model.",
      "keywords": [
        "pair",
        "pairs",
        "69",
        "70",
        "worst",
        "case",
        "known",
        "training",
        "calibration",
        "rival"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-hom",
        "dra-measured",
        "dra-size"
      ],
      "paper": "wave",
      "page": 13,
      "action": "maps",
      "detail": "The largest common-rotation weight block has dimension 70. Each input contributes at most one vector there. This is a worst-case statement for a general real linear compatible map. A repeated local rule needs fewer pairs."
    },
    {
      "id": "dra-media",
      "section": "dra",
      "scope": "",
      "label": "Light & sound",
      "question": "How can light and sound use the same test?",
      "reply": "Compare the gap with the wavelength. Tiny optical distances and much larger acoustic distances can represent the same fraction of a turn. These trials simulate both settings.",
      "keywords": [
        "optics",
        "light",
        "sound",
        "acoustic",
        "simulated",
        "gap",
        "2/11",
        "speed",
        "343",
        "550",
        "nm",
        "beat",
        "colour",
        "resonance",
        "wavelength"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-quarter",
        "dra-measured",
        "dra-calibration"
      ],
      "paper": "wave",
      "page": 14,
      "action": "phase",
      "detail": "At drive one and speed divisor 11/8, a gap of 2/11 reference wavelengths is a quarter wave. That is about 62.36 mm for 0.343 m or 100 nm for 550 nm. The optimum changes with the settings."
    },
    {
      "id": "dra-mixers",
      "section": "dra",
      "scope": "",
      "label": "Six settings",
      "question": "Can six settings recover everything?",
      "reply": "A setting in this experiment gives 81 readings at once. Six specially chosen settings work if we can turn each channel independently. Five cannot recover every possible table.",
      "keywords": [
        "mixer",
        "settings",
        "six",
        "batch",
        "6",
        "readouts",
        "independent",
        "controls",
        "81",
        "rank",
        "255"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-costs",
        "dra-timing",
        "dra-powers"
      ],
      "paper": "wave",
      "page": 17,
      "action": "count",
      "detail": "The block containing only X, Y and Z has 81 independent components. One setting covers at most 16 of them. Five reach at most 80. Tying the mixers together changes the attainable rank."
    },
    {
      "id": "dra-axis",
      "section": "dra",
      "scope": "",
      "label": "Preferred axis",
      "question": "Does a polarised wave imply a preferred medium?",
      "reply": "One pattern points in a direction. That alone cannot tell you if the material favours that direction. Hold the input fixed and turn the response relative to a reference.",
      "keywords": [
        "axis",
        "anisotropy",
        "isotropy",
        "polarisation",
        "polarization",
        "medium",
        "preferred",
        "angle",
        "double",
        "rotation"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-current",
        "dra-path",
        "dra-calibration"
      ],
      "paper": "wave",
      "page": 16,
      "action": "phase",
      "detail": "In the planar quadratic model, orientation appears through cos 2α and sin 2α. Comparing perpendicular angles cancels a common baseline. Circular handedness needs a phase-sensitive comparison."
    },
    {
      "id": "dra-residual",
      "section": "dra",
      "scope": "",
      "label": "What is left?",
      "question": "Can the leftover count as another sensor?",
      "reply": "Subtract the prediction from the observation. That leftover is useful for finding mistakes. It still comes from readings you already had. A separately measured background could tell you something new.",
      "keywords": [
        "residual",
        "fourth",
        "layer",
        "extra",
        "measurement",
        "background",
        "independent",
        "subtraction",
        "noise",
        "mask"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-zeros",
        "dra-limits",
        "dra-measured"
      ],
      "paper": "wave",
      "page": 24,
      "action": "maps",
      "detail": "If two possible inputs give the same raw record, any fixed calculation of that record gives the same result. The scalar chart model counts an independent background only when it is independently specified."
    },
    {
      "id": "dra-measured",
      "section": "dra",
      "scope": "",
      "label": "Real data?",
      "question": "Have real light and sound been measured?",
      "reply": "The reported trials use simulated inputs. The observer can be tested against known answers in this way. No instrument here has measured a wave together with a geometric cycle.",
      "keywords": [
        "physical",
        "actual",
        "experiment",
        "real",
        "data",
        "empirical",
        "hardware",
        "paired",
        "light",
        "sound",
        "synthetic",
        "observation",
        "instruments"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-lean",
        "dra-limits",
        "dra-media"
      ],
      "paper": "wave",
      "page": 14,
      "action": "proof",
      "detail": "The main experiment includes 600 clean pickup trials and also examines interference, rivals and held-out inputs. A real correspondence would need calibrated paired observations, independent tests and uncertainty estimates."
    },
    {
      "id": "dra-lean",
      "section": "dra",
      "scope": "",
      "label": "Lean checks",
      "question": "What did Lean actually check?",
      "reply": "Lean checks whether a formal proof establishes its precise statement. The project also tries deliberately false statements and checks that they fail for the expected reason.",
      "keywords": [
        "lean",
        "validation",
        "code",
        "verify",
        "run",
        "proof",
        "controls",
        "replay",
        "github",
        "tests",
        "check",
        "python",
        "reproduce",
        "784"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-measured",
        "dra-limits",
        "dra-hodge"
      ],
      "paper": "wave",
      "page": 32,
      "action": "proof",
      "detail": "The three-paper bundle lists 784 named theorems across 57 modules and 214 negative controls. The default replay reads the saved transcript. Recompiling needs Lean 4.36.0. Numerical simulations and external mathematics have separate evidence."
    },
    {
      "id": "dra-limits",
      "section": "dra",
      "scope": "",
      "label": "When to stop",
      "question": "What would make the observer say it cannot tell?",
      "reply": "If a second explanation fits every reading, the observer should keep both possibilities. A weak reference or a noise interval that crosses zero is another reason to wait.",
      "keywords": [
        "unknown",
        "abstain",
        "withhold",
        "uncertain",
        "failed",
        "claims",
        "what",
        "remains",
        "open",
        "next",
        "why",
        "worth",
        "publishing"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-pair",
        "dra-measured",
        "dra-start"
      ],
      "paper": "wave",
      "page": 25,
      "action": "proof",
      "detail": "Keep the competing inputs and identify a measurement on which they differ. If the available sensor cannot see that difference, report the remaining ambiguity and the assumptions needed to remove it."
    },
    {
      "id": "dra-current",
      "section": "dra",
      "scope": "",
      "label": "Which flow?",
      "question": "Are scalar and tensor fields opposite flows?",
      "reply": "They tell us different things about a field. Neither label alone gives an arrow. In the ring model two contributions to the same current can agree or oppose along a chosen direction.",
      "keywords": [
        "scalar",
        "tensor",
        "bilinear",
        "psi",
        "dirac",
        "flow",
        "stress",
        "radial",
        "opposing",
        "pressure",
        "current"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-lift",
        "dra-axis",
        "dra-sigma"
      ],
      "paper": "ring",
      "page": 2,
      "action": "phase",
      "detail": "The scalar ψ-bar ψ and antisymmetric tensor with σ carrying two indices classify transformation behaviour. A vector current is decomposed using the Gordon identity. Stress needs its own observable."
    },
    {
      "id": "dra-lift",
      "section": "dra",
      "scope": "",
      "label": "Lift a path",
      "question": "What does lifting a path mean?",
      "reply": "Think of keeping the clock hands as well as the gap between them. A lift supplies information that the projected path leaves out. You need a starting reference or a rule to supply it.",
      "keywords": [
        "lift",
        "lifting",
        "fibre",
        "fiber",
        "smith",
        "sphere",
        "radial",
        "depth",
        "projection",
        "phase",
        "pressure",
        "sign"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-winding",
        "dra-current",
        "dra-path"
      ],
      "paper": "ring",
      "page": 3,
      "action": "phase",
      "detail": "On the unit three-sphere a common phase is forgotten by the ray on a two-sphere. A horizontal lift depends on a connection and initial phase. A geometric lift alone implies no outward force."
    },
    {
      "id": "dra-timing",
      "section": "dra",
      "scope": "",
      "label": "Choose times",
      "question": "Why give each factor a separate clock?",
      "reply": "Two timing choices for each of four channels give sixteen patterns. With the angular scans those choices can tell apart all 256 coefficients in the ring experiment.",
      "keywords": [
        "timing",
        "times",
        "sixteen",
        "patterns",
        "visibility",
        "ring",
        "independent",
        "common",
        "189",
        "clock"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-mixers",
        "dra-costs",
        "dra-calibration"
      ],
      "paper": "ring",
      "page": 13,
      "action": "count",
      "detail": "For positive visibility, the common sweep saturates at 189 while independent endpoint choices reach 256. At zero visibility only 81 remain. This timing design uses a different response model from the six mixer settings."
    },
    {
      "id": "dra-harmonics",
      "section": "dra",
      "scope": "",
      "label": "Harmonic alias",
      "question": "How can two harmonics look identical?",
      "reply": "Play a pattern with seven turns and another with two turns backwards. On nine equally spaced marks they agree exactly. Look between the marks and the patterns can separate.",
      "keywords": [
        "harmonic",
        "harmonics",
        "alias",
        "sampling",
        "grid",
        "triangle",
        "order",
        "frequency",
        "angular",
        "mode",
        "7",
        "minus",
        "2",
        "9"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-nine",
        "dra-cancellation",
        "dra-winding"
      ],
      "paper": "fibre",
      "page": 28,
      "action": "alias",
      "detail": "The orders 7 and −2 differ by 9. At the clock sites their complex phase factors coincide. For the full complex band −8 to 8, order seven needs seven additional point values in the stated model. All orders need eight."
    },
    {
      "id": "dra-resonance",
      "section": "dra",
      "scope": "",
      "label": "Resonance",
      "question": "Are oscillation, frequency and resonance the same?",
      "reply": "Oscillation is repeated motion. Frequency tells you how often. To find resonance, vary the drive and measure the response. Then stop driving and see what keeps ringing.",
      "keywords": [
        "resonance",
        "oscillation",
        "frequency",
        "vibration",
        "background",
        "drive",
        "response",
        "substrate",
        "harmonic",
        "gain"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-cancellation",
        "dra-harmonics",
        "dra-measured"
      ],
      "paper": "fibre",
      "page": 24,
      "action": "alias",
      "detail": "In the finite lattice, a peak of driven gain can differ from the peak during release. State the channel, observation window and normalisation. A large peak alone does not identify a physical substrate."
    },
    {
      "id": "dra-cancellation",
      "section": "dra",
      "scope": "",
      "label": "Quiet readings",
      "question": "Can real motion give a zero reading?",
      "reply": "Yes. A pickup can sit at a quiet point. Two patterns can also agree at every place you sampled and cancel. Try moving a pickup, adding angles or reversing one input.",
      "keywords": [
        "mask",
        "masking",
        "cancellation",
        "zero",
        "quiet",
        "nonlinear",
        "anharmonic",
        "opposite",
        "negative",
        "disappear",
        "interference"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-resonance",
        "dra-harmonics",
        "dra-residual"
      ],
      "paper": "fibre",
      "page": 26,
      "action": "alias",
      "detail": "The quadratic toy response separates a local zero, aliasing across the nine stations and cancellation at every angle. A negative coefficient still belongs to a harmonic. Nonlinearity can create sum and difference tones."
    },
    {
      "id": "dra-contract",
      "section": "dra",
      "scope": "Example",
      "label": "The contract",
      "question": "What is a DRA contract in everyday terms?",
      "reply": "Before changing a description, write down what the numbers mean and what must stay true. Also say when the comparison is allowed and what example would show it failed.",
      "keywords": [
        "contract",
        "preservation",
        "meaning",
        "definitions",
        "types",
        "domain",
        "dra",
        "eight",
        "preconditions",
        "algebra",
        "claims",
        "invertible",
        "identity"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-kinds",
        "dra-parity",
        "dra-layers"
      ],
      "paper": "wave",
      "page": 25,
      "action": "contract",
      "detail": "The minimum contract covers domain and carrier, representation, operation, preconditions, observation, composition, loss or inverse, and evidence. General operator laws in this programme remain open unless proved for a specific construction."
    },
    {
      "id": "dra-kinds",
      "section": "dra",
      "scope": "Example",
      "label": "Three changes",
      "question": "Did we redraw the system, change it or just look differently?",
      "reply": "Changing the labels, changing the machine and changing the sensor are different moves. The same picture can hide which move you made. Ask what was held fixed.",
      "keywords": [
        "representation",
        "classes",
        "coordinates",
        "coupling",
        "model",
        "observer",
        "passive",
        "sensor",
        "invariant",
        "difference",
        "operation"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-contract",
        "dra-parity",
        "dra-residual"
      ],
      "paper": "wave",
      "page": 16,
      "action": "contract",
      "detail": "A coordinate change must preserve the declared observable when all relevant objects are transformed together. A new coupling changes the model. A passive readout can hide information. A loaded receiver may change the dynamics too."
    },
    {
      "id": "dra-parity",
      "section": "dra",
      "scope": "Example",
      "label": "Why 63?",
      "question": "How can a graph and a matrix both give 63?",
      "reply": "Take three points with values one, minus two and four. The two steps are minus three and six. Square them, weight them by two and three, then halve the sum. You get sixty-three.",
      "keywords": [
        "energy",
        "63",
        "graph",
        "matrix",
        "parity",
        "weights",
        "laplacian",
        "example",
        "drawing",
        "weighted",
        "edges"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-matrix",
        "dra-kinds",
        "dra-contract"
      ],
      "paper": "wave",
      "page": 5,
      "action": "graph",
      "detail": "With oriented incidence B and diagonal weights W, the weighted Laplacian is L = BᵀWB. Both (Bx)ᵀW(Bx)/2 and xᵀLx/2 equal 63. This is a worked graph example. Its B is distinct from the paper’s calibration B."
    },
    {
      "id": "dra-layers",
      "section": "dra",
      "scope": "Example",
      "label": "TVA and TVT",
      "question": "Where do TVA, TVT and VisiLang fit?",
      "reply": "DRA asks what must survive a change of description. A typed field tells us what a number means. A tensor or matrix carries the calculation. VisiLang explores how to express it in code.",
      "keywords": [
        "visilang",
        "tva",
        "tvt",
        "stga",
        "coga",
        "cross",
        "dynamics",
        "lineage",
        "computation",
        "representation",
        "code",
        "project",
        "link"
      ],
      "demoAction": "reader",
      "followUps": [
        "dra-zeros",
        "dra-contract",
        "dra-start"
      ],
      "paper": "wave",
      "page": 1,
      "action": "contract",
      "detail": "The TVA field contract fixes meanings for the ternary symbols. TVT is the Topological-Volumetric Tensor representation layer. VisiLang is a separately versioned project. The examples here run independently."
    }
  ]
};

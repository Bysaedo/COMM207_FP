const photo = (name) => `${import.meta.env.BASE_URL}photos/${name}`;

export const slides = [
  {
    id: "1967",
    year: "1967",
    caption: "Kabul. Schoolgirls walk home from class.",
    src: photo("1967.jpg"),
    alt: "Color photo of Kabul in the late 1960s. A group of smiling teenage schoolgirls in dark uniforms and white headscarves walk down a sunny street toward the camera, with a city bus and buildings behind them.",
    drain: false,
    blood: null,
  },
  {
    id: "1989",
    year: "1989",
    caption: "Soviet tanks on the streets of Kabul.",
    src: photo("1989.jpg"),
    alt: "Black-and-white photo of a Kabul street in 1989. Two women in full burqas walk in front of a Soviet tank with soldiers sitting on it, and a thin red drip runs down from the tank's gun barrel.",
    drain: true,
    blood: {
      seed: 11,
      anchors: [
        {
          x: 0.445,
          y: 0.088,
          r: 0.016,
          drips: [
            { dx: 0, len: 0.24, w: 0.012 },
            { dx: 0.014, len: 0.13, w: 0.008 },
          ],
        },
      ],
      topDrips: { count: 2, len: [0.08, 0.16], w: [0.006, 0.008] },
      avoid: [{ x0: 0.1, x1: 0.24, y0: 0.07 }],
      splats: [{ x: 0.66, y: 0.84, r: 0.022 }],
    },
  },
  {
    id: "2003",
    year: "2003",
    caption: "Two years into the U.S. war, women wait outside a clinic.",
    src: photo("2003.jpg"),
    alt: "Black-and-white photo from 2003 of women in burqas sitting in a row outside a health clinic, with a small girl holding a lollipop in front. Red stains spread up the bottom of their burqas.",
    drain: true,
    blood: {
      seed: 23,
      band: 0.025,
      topDrips: { count: 5, len: [0.12, 0.3], w: [0.007, 0.011] },
      avoid: [{ x0: 0.6, x1: 0.95, y0: 0.38 }],
      pool: { height: 0.12, fingers: 5, x: [0, 0.6] },
      splats: [
        { x: 0.22, y: 0.72, r: 0.026 },
        { x: 0.43, y: 0.42, r: 0.022 },
      ],
    },
  },
  {
    id: "2021",
    year: "2021",
    caption: "Kabul airport. The world leaves.",
    src: photo("2021.jpg"),
    alt: "Black-and-white photo from August 2021 at Kabul airport. A mother sits against a concrete barrier holding her children and looks at the camera. Her scarf is the only color, red, and red splatters cover the ground around her.",
    drain: true,
    colorKeep: {
      mask: photo("2021-scarf.png"),
      filter: "saturate(1.2) hue-rotate(10deg)",
    },
    blood: {
      seed: 37,
      band: 0.045,
      topDrips: { count: 9, len: [0.18, 0.45], w: [0.008, 0.013] },
      avoid: [{ x0: 0.37, x1: 0.64, y0: 0.12 }],
      pool: { height: 0.1, fingers: 4 },
      splats: [
        { x: 0.14, y: 0.82, r: 0.04 },
        { x: 0.38, y: 0.93, r: 0.032 },
        { x: 0.6, y: 0.94, r: 0.04 },
        { x: 0.88, y: 0.8, r: 0.034 },
        { x: 0.18, y: 0.56, r: 0.03 },
      ],
    },
  },
  {
    id: "today",
    year: "Today",
    caption: "More than 100 decrees later, women are erased from public life.",
    src: photo("today.jpg"),
    alt: "Photo almost completely covered in red. A group of women in full burqas stand close together, with their faces hidden behind mesh. In front, one woman's bare hand, with a ring and painted nails, rests on a white table. It's the only skin visible in the image.",
    drain: true,
    clear: { x: 0.522, y: 0.9, rx: 0.1, ry: 0.11, soft: 0.55 },
    blood: {
      seed: 53,
      wash: true,
      band: 0.07,
      topDrips: { count: 14, len: [0.25, 0.6], w: [0.009, 0.016] },
      pool: { height: 0.2, fingers: 8 },
      splats: [
        { x: 0.22, y: 0.5, r: 0.05 },
        { x: 0.78, y: 0.42, r: 0.045 },
        { x: 0.6, y: 0.62, r: 0.035 },
      ],
    },
  },
];

export const credits = [
  {
    year: "1967",
    who: "Podlich, W. (ca. 1967).",
    title: "Afghan schoolgirls return home after attending school",
    rest: "[Photograph]. Radio Free Europe/Radio Liberty.",
    url: "https://www.rferl.org/a/kabul-glory-days-kabulis-history-afghanistan/31011399.html",
    note: "Used under fair use for a nonprofit, educational project.",
  },
  {
    year: "1989",
    who: "Ellis, R. (1989, February 2).",
    title:
      "Afghan women wearing full body cover called a burqa walk past a Soviet T-62 tank guarding a street February 2, 1989 in Kabul, Afghanistan",
    rest: "[Photograph]. Alamy.",
    url: "https://www.alamy.com/stock-photo-afghan-women-wearing-full-body-cover-called-a-burqa-walk-past-a-soviet-51039417.html",
    note: "Used under fair use for a nonprofit, educational project. Modified.",
  },
  {
    year: "2003",
    who: "Madhav, N. (2003).",
    title: "A group of women wearing burkas",
    rest: "[Photograph]. Wikimedia Commons.",
    url: "https://commons.wikimedia.org/wiki/File:Group_of_Women_Wearing_Burkas.jpg",
    note: "Public domain (USAID). Modified.",
  },
  {
    year: "2021",
    who: "Andries, M. (2021, August 20).",
    title: "Afghanistan evacuation [Image 1 of 3]",
    rest: "[Photograph]. Defense Visual Information Distribution Service.",
    url: "https://www.dvidshub.net/image/6797449/afghanistan-evacuation",
    note: "Public domain (U.S. Marine Corps). Modified.",
  },
  {
    year: "Today",
    who: "Tokluoğlu, F. (2025).",
    title: "Women in blue burqas standing outdoors in Afghanistan",
    rest: "[Photograph]. Pexels.",
    url: "https://www.pexels.com/photo/women-in-blue-burqas-standing-outdoors-in-afghanistan-31093771/",
    note: "Pexels License. Modified.",
  },
];

export const author = "";

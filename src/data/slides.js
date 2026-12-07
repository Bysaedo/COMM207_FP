const photo = (name) => `${import.meta.env.BASE_URL}photos/${name}`;

export const slides = [
  {
    id: "1967",
    year: "1967",
    caption: "Kabul. Schoolgirls walk home from class.",
    src: photo("1967.jpg"),
    alt: "Picture of Kabul (Afghanistan capital city) in 1967. It shows a group of happy female students walking free and by themselves around the city",
    drain: false,
    blood: null,
  },
  {
    id: "1989",
    year: "1989",
    caption: "Soviet tanks on the streets of Kabul.",
    src: photo("1989.jpg"),
    alt: "Black and white picture of two Afghan women walking in front of a tank in the street, while a soldier looks at them.",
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
    alt: "Picture of multiple Afghan women wearing the burqa holding a kid.",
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
    alt: "A woman is sitting on the ground at Kabul airport hoping to be evacuated. She is not wearing a burqa since the Taliban are not controlling the country at that time, but they are coming back.",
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
    alt: "Group of Afghan women wearing burqas since the Talibans returned to control the country.",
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
    note: "This image is used for nonprofit educational, teaching, or research purposes under Section 107 of the U.S. Copyright Act. All rights remain with the original copyright holder.",
  },
  {
    year: "1989",
    who: "Ellis, R. (1989, February 2).",
    title:
      "Afghan women wearing full body cover called a burqa walk past a Soviet T-62 tank guarding a street February 2, 1989 in Kabul, Afghanistan",
    rest: "[Photograph]. Alamy.",
    url: "https://www.alamy.com/stock-photo-afghan-women-wearing-full-body-cover-called-a-burqa-walk-past-a-soviet-51039417.html",
    note: "This image is used for nonprofit educational, teaching, or research purposes under Section 107 of the U.S. Copyright Act. All rights remain with the original copyright holder.",
  },
  {
    year: "2003",
    who: "Madhav, N. (2003).",
    title: "A group of women wearing burkas",
    rest: "[Photograph]. Wikimedia Commons.",
    url: "https://commons.wikimedia.org/wiki/File:Group_of_Women_Wearing_Burkas.jpg",
    note: "In this case this image is a public domain since it comes from the U.S. Agency for International Development (USAID)",
  },
  {
    year: "2021",
    who: "Andries, M. (2021, August 20).",
    title: "Afghanistan evacuation [Image 1 of 3]",
    rest: "[Photograph]. Defense Visual Information Distribution Service.",
    url: "https://www.dvidshub.net/image/6797449/afghanistan-evacuation",
    note: "In this case this image is a public domain since it comes from the U.S. Marine Corps",
  },
  {
    year: "Today",
    who: "Tokluoğlu, F. (2025).",
    title: "Women in blue burqas standing outdoors in Afghanistan",
    rest: "[Photograph]. Pexels.",
    url: "https://www.pexels.com/photo/women-in-blue-burqas-standing-outdoors-in-afghanistan-31093771/",
    note: "This image is from the website “pexel”. It is free to use and modify. ",
  },
];

export const author = "";

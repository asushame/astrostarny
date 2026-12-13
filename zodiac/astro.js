(() => {
  const { waveFront, defaultStyle, duration, WaveController } =
    window.AstroWaves;
  const zodiac = [
    {
      name: "aries",
      label: "Овен",
      lines: [
        [53, 46.23, 182.99, 102.13],
        [182.99, 102.13, 222.87, 137.34],
        [222.87, 137.34, 227, 157.77],
      ],
      dots: [
        [53, 46.23, 4],
        [182.99, 102.13, 4],
        [222.87, 137.34, 4],
        [227, 157.77, 4],
      ],
    },
    {
      name: "taurus",
      label: "Телец",
      lines: [
        [71.3, 48.52, 123.81, 83.02],
        [123.81, 83.02, 140.47, 103.25],
        [131.2, 117.34, 53, 88.04],
        [151.72, 122, 147.64, 111.89],
        [151.72, 122, 176.89, 138.28],
        [176.89, 138.28, 227, 155.48],
        [140.47, 103.25, 131.2, 117.34],
        [131.2, 117.34, 140.41, 120.77],
        [151.72, 122, 140.41, 120.77],
        [140.47, 103.25, 144.4, 109.87],
        [147.64, 111.89, 144.4, 109.87],
        [147.64, 111.89, 188.74, 75.68],
      ],
      dots: [
        [71.3, 48.52, 4],
        [123.81, 83.02, 4],
        [140.47, 103.25, 4],
        [131.2, 117.34, 4],
        [53, 88.04, 4],
        [151.72, 122, 4],
        [147.64, 111.89, 4],
        [176.89, 138.28, 4],
        [227, 155.48, 4],
        [140.41, 120.77, 4],
        [144.4, 109.87, 4],
        [188.74, 75.68, 4],
      ],
    },
    {
      name: "gemini",
      label: "Близнецы",
      lines: [
        [169.94, 154.39, 122.24, 123.46],
        [122.24, 123.46, 94.45, 112.35],
        [94.45, 112.35, 96.72, 153.56],
        [96.72, 153.56, 156.87, 181.67],
        [94.45, 112.35, 69.04, 74.02],
        [69.04, 74.02, 53, 91.82],
        [69.04, 74.02, 53.68, 64.16],
        [69.04, 74.02, 86.6, 68.25],
        [86.6, 68.25, 111.25, 50.65],
        [111.25, 50.65, 73.58, 36.18],
        [111.25, 50.65, 140.71, 22.33],
        [111.25, 50.65, 156.67, 88.88],
        [156.67, 88.88, 184.33, 124.83],
        [156.67, 88.88, 193.92, 106.84],
        [193.92, 106.84, 208.26, 105.9],
        [208.26, 105.9, 227, 98.47],
      ],
      dots: [
        [169.94, 154.39, 4],
        [122.24, 123.46, 4],
        [94.45, 112.35, 4],
        [96.72, 153.56, 4],
        [156.87, 181.67, 4],
        [69.04, 74.02, 4],
        [53, 91.82, 4],
        [53.68, 64.16, 4],
        [86.6, 68.25, 4],
        [111.25, 50.65, 4],
        [73.58, 36.18, 4],
        [140.71, 22.33, 4],
        [156.67, 88.88, 4],
        [184.33, 124.83, 4],
        [193.92, 106.84, 4],
        [208.26, 105.9, 4],
        [227, 98.47, 4],
      ],
    },
    {
      name: "cancer",
      label: "Рак",
      lines: [
        [121.43, 15, 127.64, 80.09],
        [127.64, 80.09, 173.99, 28.38],
        [127.64, 80.09, 124.49, 109.29],
        [124.49, 109.29, 186.15, 189],
        [124.49, 109.29, 93.85, 164.83],
      ],
      dots: [
        [121.43, 15, 4],
        [127.64, 80.09, 4],
        [173.99, 28.38, 4],
        [124.49, 109.29, 4],
        [186.15, 189, 4],
        [93.85, 164.83, 4],
      ],
    },
    {
      name: "leo",
      label: "Лев",
      lines: [
        [53, 123.94, 105.37, 122.29],
        [105.37, 122.29, 198.83, 143.63],
        [198.83, 143.63, 199.33, 115.5],
        [199.33, 115.5, 181.4, 98.05],
        [181.4, 98.05, 107.39, 92.38],
        [53, 123.94, 107.39, 92.38],
        [181.4, 98.05, 185.43, 77.19],
        [185.43, 77.19, 216.81, 60.37],
        [216.81, 60.37, 227, 72.85],
        [105.37, 122.29, 107.39, 92.38],
      ],
      dots: [
        [53, 123.94, 4],
        [105.37, 122.29, 4],
        [198.83, 143.63, 4],
        [199.33, 115.5, 4],
        [181.4, 98.05, 4],
        [107.39, 92.38, 4],
        [185.43, 77.19, 4],
        [216.81, 60.37, 4],
        [227, 72.85, 4],
      ],
    },
    {
      name: "virgo",
      label: "Дева",
      lines: [
        [227, 75.34, 192.14, 104.89],
        [192.14, 104.89, 169.78, 107.27],
        [169.78, 107.27, 129.58, 142.89],
        [129.58, 142.89, 85.82, 140.27],
        [85.82, 140.27, 82.82, 124.24],
        [82.82, 124.24, 56.41, 123.64],
        [129.58, 142.89, 120.94, 104.06],
        [120.94, 104.06, 96.21, 96.2],
        [96.21, 96.2, 53, 94.58],
        [120.94, 104.06, 156.74, 89.37],
        [156.74, 89.37, 150.71, 61.11],
        [169.78, 107.27, 156.74, 89.37],
      ],
      dots: [
        [227, 75.34, 4],
        [192.14, 104.89, 4],
        [169.78, 107.27, 4],
        [129.58, 142.89, 4],
        [85.82, 140.27, 4],
        [82.82, 124.24, 4],
        [56.41, 123.64, 4],
        [120.94, 104.06, 4],
        [96.21, 96.2, 4],
        [53, 94.58, 4],
        [156.74, 89.37, 4],
        [150.71, 61.11, 4],
      ],
    },
    {
      name: "libra",
      label: "Весы",
      lines: [
        [57.77, 96.82, 105.33, 74.29],
        [105.33, 74.29, 154.14, 15],
        [154.14, 15, 222.23, 88.88],
        [222.23, 88.88, 185.56, 189],
        [105.33, 74.29, 185.56, 189],
      ],
      dots: [
        [57.77, 96.82, 4],
        [105.33, 74.29, 4],
        [154.14, 15, 4],
        [222.23, 88.88, 4],
        [185.56, 189, 4],
      ],
    },
    {
      name: "scorpio",
      label: "Скорпион",
      lines: [
        [72.75, 144.27, 61.19, 160.17],
        [61.19, 160.17, 54.8, 169.44],
        [54.8, 169.44, 71.94, 189],
        [71.94, 189, 106.59, 187.6],
        [106.59, 187.6, 131.26, 180.29],
        [131.26, 180.29, 134.33, 148.15],
        [134.33, 148.15, 137.05, 120.5],
        [137.05, 120.5, 160.73, 76.18],
        [160.73, 76.18, 172.12, 63.31],
        [172.12, 63.31, 225.2, 37.85],
        [172.12, 63.31, 224.21, 64.92],
        [172.12, 63.31, 218.7, 15],
      ],
      dots: [
        [72.75, 144.27, 4],
        [61.19, 160.17, 4],
        [54.8, 169.44, 4],
        [71.94, 189, 4],
        [106.59, 187.6, 4],
        [131.26, 180.29, 4],
        [134.33, 148.15, 4],
        [137.05, 120.5, 4],
        [160.73, 76.18, 4],
        [172.12, 63.31, 4],
        [225.2, 37.85, 4],
        [224.21, 64.92, 4],
        [218.7, 15, 4],
      ],
    },
    {
      name: "sagittarius",
      label: "Стрелец",
      lines: [
        [182.21, 93.88, 175.1, 67.93],
        [182.93, 134.38, 176.28, 119.81],
        [176.28, 119.81, 201.09, 99.22],
        [201.09, 99.22, 227, 87.25],
        [182.21, 93.88, 201.09, 99.22],
        [182.21, 93.88, 176.28, 119.81],
        [176.28, 119.81, 130.41, 92.29],
        [130.41, 92.29, 151.86, 75.98],
        [182.21, 93.88, 151.86, 75.98],
        [175.1, 67.93, 151.86, 75.98],
        [175.1, 67.93, 196.26, 43.77],
        [130.41, 92.29, 124.83, 79.74],
        [124.83, 79.74, 139.65, 71.81],
        [151.86, 75.98, 139.65, 71.81],
        [139.65, 71.81, 136.55, 41.88],
        [136.55, 41.88, 127.25, 45.61],
        [127.25, 45.61, 109.24, 29.63],
        [109.24, 29.63, 103.34, 23.24],
        [124.83, 79.74, 86.42, 64.43],
        [86.42, 64.43, 53, 85.26],
        [53, 85.26, 62.74, 128.86],
        [62.74, 128.86, 73, 167.23],
        [73, 167.23, 107.36, 155.47],
        [73, 167.23, 109.43, 180.76],
      ],
      dots: [
        [182.21, 93.88, 4],
        [175.1, 67.93, 4],
        [182.93, 134.38, 4],
        [176.28, 119.81, 4],
        [201.09, 99.22, 4],
        [227, 87.25, 4],
        [130.41, 92.29, 4],
        [151.86, 75.98, 4],
        [196.26, 43.77, 4],
        [124.83, 79.74, 4],
        [139.65, 71.81, 4],
        [136.55, 41.88, 4],
        [127.25, 45.61, 4],
        [109.24, 29.63, 4],
        [103.34, 23.24, 4],
        [86.42, 64.43, 4],
        [53, 85.26, 4],
        [62.74, 128.86, 4],
        [73, 167.23, 4],
        [107.36, 155.47, 4],
        [109.43, 180.76, 4],
      ],
    },
    {
      name: "capricorn",
      label: "Козерог",
      lines: [
        [227, 45.38, 219.9, 63.34],
        [219.9, 63.34, 132.44, 80.84],
        [132.44, 80.84, 101.33, 78.05],
        [101.33, 78.05, 66.85, 77.83],
        [66.85, 77.83, 53, 74.17],
        [101.33, 78.05, 94.25, 122.84],
        [132.44, 80.84, 94.25, 122.84],
        [219.9, 63.34, 168.58, 145.58],
        [132.44, 80.84, 157.94, 158.62],
      ],
      dots: [
        [227, 45.38, 4],
        [219.9, 63.34, 4],
        [132.44, 80.84, 4],
        [101.33, 78.05, 4],
        [66.85, 77.83, 4],
        [53, 74.17, 4],
        [94.25, 122.84, 4],
        [168.58, 145.58, 4],
        [157.94, 158.62, 4],
      ],
    },
    {
      name: "aquarius",
      label: "Водолей",
      lines: [
        [359.96, 255.45, 350.54, 250.78],
        [350.54, 250.78, 276.91, 219.73],
        [276.91, 219.73, 210.9, 295.25],
        [276.91, 219.73, 212.14, 171.95],
        [212.14, 171.95, 191.23, 239.86],
        [212.14, 171.95, 182.1, 181.66],
        [182.1, 181.66, 168.52, 169.22],
        [168.52, 169.22, 175.25, 156.5],
        [168.52, 169.22, 156.17, 170.1],
        [156.17, 170.1, 123.51, 238.0],
        [123.51, 238.0, 75.65, 252.6],
        [66.0, 352.0, 75.65, 252.6],
        [75.65, 252.6, 92.0, 362.0],
        [75.65, 252.6, 30.5, 331.0],
      ],
      dots: [
        [360, 201.4, 4],
        [350.5, 196.8, 4],
        [276.9, 165.7, 4],
        [212.1, 117.9, 4],
        [182.1, 127.7, 4],
        [168.5, 115.2, 4],
        [156.2, 116.1, 4],
        [123.5, 184, 4],
        [75.6, 198.6, 4],
        [91.7, 307.7, 4],
        [210.9, 241.3, 4],
        [191.2, 185.9, 4],
        [175.3, 102.5, 4],
        [66.1, 298, 4],
        [30.5, 277.2, 4],
      ],
    },
    {
      name: "pisces",
      label: "Рыбы",
      lines: [
        [117.2, 38.21, 106.39, 70.14],
        [117.2, 38.21, 101.19, 58.04],
        [106.39, 70.14, 101.19, 58.04],
        [106.39, 70.14, 87.92, 108.04],
        [87.92, 108.04, 72.56, 132.89],
        [72.56, 132.89, 53, 159.3],
        [53, 159.3, 62.56, 157.64],
        [62.56, 157.64, 76.1, 148.25],
        [76.1, 148.25, 87.99, 145.8],
        [87.99, 145.8, 115.83, 139.15],
        [115.83, 139.15, 130.04, 140.46],
        [130.04, 140.46, 158.06, 137.82],
        [158.06, 137.82, 179.93, 142.78],
        [179.93, 142.78, 200.71, 147.37],
        [200.71, 147.37, 199.22, 163.67],
        [199.22, 163.67, 216.25, 165.79],
        [216.25, 165.79, 227, 156.77],
        [227, 156.77, 213.75, 143.76],
        [200.71, 147.37, 213.75, 143.76],
      ],
      dots: [
        [117.2, 38.21, 4],
        [106.39, 70.14, 4],
        [101.19, 58.04, 4],
        [87.92, 108.04, 4],
        [72.56, 132.89, 4],
        [53, 159.3, 4],
        [62.56, 157.64, 4],
        [76.1, 148.25, 4],
        [87.99, 145.8, 4],
        [115.83, 139.15, 4],
        [130.04, 140.46, 4],
        [158.06, 137.82, 4],
        [179.93, 142.78, 4],
        [200.71, 147.37, 4],
        [199.22, 163.67, 4],
        [216.25, 165.79, 4],
        [227, 156.77, 4],
        [213.75, 143.76, 4],
      ],
    },
  ];
  const source = { x: 39, y: 657, w: 314, h: 56 };
  const style = {
    anticipation: 0.21,
    travel: 3.45,
    // Keep the approved timing and use our continuous sky instead of extra particles.
    particleCount: 0,
  };
  const settings = { ...defaultStyle("vertical"), ...style };
  const total = duration(settings);
  const dustColors = ["#E1D6FF", "#CEC6FC", "#EEEAFF"];
  function skyColor(index) {
    const n = index % 519;
    if (n < 138) return "#BEC9FF";
    if (n < 275) return "#D9DEFF";
    if (n < 363) return "#DDCDF7";
    if (n < 450) return "#ECEDFF";
    if (n < 489) return "#FFE3BD";
    return "#EEBDA3";
  }
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const smooth = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x));

  // Coordinates are data. Every sign uses the same reveal window.
  // Figma result positions in viewport pixels, interpolated between breakpoints.
  function resultLayout(w){
    const y=w<360?602*w/360:w<=390?602+(w-360)*50/30:w<=414?652+(w-390)*30/24:682+Math.min(26,w-414)*20/26;
    return {y, shrink:Math.min(1,w/360),centerY:w<360?234*w/360:259+(y-652)/2};
  }
  function coordinates(sign,w=390) {
    const {shrink,centerY}=resultLayout(w);
    const xs=sign.lines.flatMap(l=>[l[0],l[2]]),ys=sign.lines.flatMap(l=>[l[1],l[3]]);
    const left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...ys),bottom=Math.max(...ys);
    const k=shrink*390/w*Math.min(329.46/(right-left),245/(bottom-top));
    const dx=195-(left+right)*k/2,dy=centerY*390/w-(top+bottom)*k/2;
    return sign.lines.map(([x,y,a,b])=>{
      if(a<x)[x,y,a,b]=[a,b,x,y];
      const position=(x-left)/(right-left);
      return [dx+x*k,dy+y*k,dx+a*k,dy+b*k,1.21+.42*position,.135];
    }).sort((a,b)=>a[0]-b[0]);
  }
  function createSky(sign,width) {
    let seed = 112;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const edges = coordinates(sign,width);
    const points = [
      ...new Map(
        edges.flatMap(([x, y, a, b]) => [
          [x + "," + y, [x, y]],
          [a + "," + b, [a, b]],
        ]),
      ).values(),
    ];
    const mix = (x, y, k) => x + (y - x) * k;
    const fronts = Array.from({ length: 121 }, (_, i) =>
      waveFront(i / 100 / total, source, 390, 844, settings),
    );
    function edge(x, w) {
      const dx = (x - w.ox) * w.squash;
      const h = Math.max(0, Math.abs(dx) - w.spine);
      const y = Math.sqrt(Math.max(0, w.radius * w.radius - h * h));
      return (
        w.oy -
        y -
        w.swell *
          (0.62 * Math.sin(dx * 0.0058 + w.time * 1.1) +
            0.38 * Math.sin(dx * 0.01218 - w.time * 1.5 + 1.7))
      );
    }
    function wave(x, t) {
      if (t < 0.21) return 865 - 208 * smooth(t / 0.21);
      const index = Math.min(119, Math.floor(t * 100));
      return mix(
        edge(x, fronts[index]),
        edge(x, fronts[index + 1]),
        clamp(100 * t - index),
      );
    }
    function makeStar(target, index) {
      const main = !!target;
      const x = main ? target[0] : 5 + 380 * random();
      const y = main ? target[1] : 59 + 770 * random() ** 1.35;
      const sx = clamp((x + 120 * (random() - 0.5)) / 390) * 386 + 2;
      const sy = main
        ? y + 145 + random() * 135
        : 90 + 0.82 * y + random() * 55;
      let lo = 0,
        hi = 1.2;
      for (let j = 0; j < 15; j++) {
        const t = (lo + hi) / 2;
        if (wave(sx, t) > sy) lo = t;
        else hi = t;
      }
      const born = (lo + hi) / 2;
      const bright = main && (sign.name==="aquarius" ? [2,3,6,9].some(i=>Math.abs(edges[i][0]-x)<.01) : index%4===1);
      const k = random() ** 4;
      return {
        color: skyColor(index * 113),
        x,
        y,
        sx,
        sy,
        born,
        settled: main ? 1.17 : born + 0.22 + random() * 0.23,
        bend: (random() - 0.5) * 36,
        lift: 6 + random() * 17,
        phase: 6.28 * random(),
        size: 0.38 + 0.52 * random(),
        radius: 0.27 + 0.51 * k,
        alpha: (0.34 + 0.52 * k) * (y > 490 ? 0.66 : 1),
        bright,
        main,
        accentAt: Infinity,
      };
    }
    const stars = [
      ...points.map(makeStar),
      ...Array.from({ length: 830 }, (_, i) => makeStar(null, i)),
    ];
    const nodes = new Map(
      stars.filter((s) => s.main).map((s) => [s.x + "," + s.y, s]),
    );
    // The same sky particle brightens only as a connected stroke reaches it.
    const links = edges.map(([x, y, a, b, start, duration]) => {
      const from = nodes.get(x + "," + y),
        to = nodes.get(a + "," + b);
      from.accentAt = Math.min(from.accentAt, start);
      to.accentAt = Math.min(to.accentAt, start + duration);
      return { x, y, a, b, start, duration };
    });
    const accent = (s, t) => (s.main ? smooth((t - s.accentAt) / 0.065) : 0);
    // Dust moves with the dissolving edge only. The sky persists independently of the portrait.
    let density = 1;
    let light = true, tint = "#ebe5ff";
    const dust = Array.from({ length: 6960 }, (_, i) => {
      const band = random();
      const spread = random() + random() + random() - 1.5;
      return {
        x: random() * 410 - 10,
        phase: random() * 6.28,
        speed: 8 + random() * 11,
        spread:
          band < 0.48
            ? spread * 12
            : band < 0.83
              ? spread * 30
              : spread * 48 + 19,
        drift: band < 0.48 ? 3 : 9,
        size: 0.25 + 0.75 * random() ** 2,
        color: dustColors[i % 3],
        light: 0.4 + 0.56 * random(),
        spark: random() < 0.019,
      };
    });
    const halo = document.createElement("canvas");
    halo.width = halo.height = 40;
    const brush = halo.getContext("2d");
    const glow = brush.createRadialGradient(20, 20, 0, 20, 20, 20);
    glow.addColorStop(0, "#ffffff");
    glow.addColorStop(0.14, "#EEEAFF");
    glow.addColorStop(0.44, "#E1D6FF44");
    glow.addColorStop(1, "#CEC6FC00");
    brush.fillStyle = glow;
    brush.fillRect(0, 0, 40, 40);
    function setDensity(value) {
      density = value;
    }
    function drawWave(c, t, fallback) {
      const opacity =
        smooth((t - 0.18) / 0.12) * (1 - smooth((t - 1.04) / 0.16));
      c.save();
      c.globalCompositeOperation = "lighter";
      if (light && fallback) {
        for (let x = 0; x < 390; x += 3) {
          const y = wave(x + 1.5, t);
          const wash = c.createLinearGradient(0, y - 100, 0, y + 160);
          wash.addColorStop(0, tint+"00");
          wash.addColorStop(0.30, tint+"52");
          wash.addColorStop(0.38, tint+"b0");
          wash.addColorStop(0.56, tint+"36");
          wash.addColorStop(1, tint+"00");
          c.globalAlpha = opacity;
          c.fillStyle = wash;
          c.fillRect(x, y - 100, 3, 260);
        }
      }
      for (let i = 0; i < 1160 * density; i++) {
        const d = dust[i],
          phase = d.phase + d.speed * t;
        const x = d.x + d.drift * Math.sin(phase * 0.65);
        const y =
          wave(x, t) +
          2 +
          d.spread +
          d.drift * Math.cos(phase) +
          3 * Math.sin(x * 0.078 + t * 12);
        if (y < 0 || y > 844) continue;
        const pulse = 0.5 + 0.5 * Math.sin(phase);
        c.globalAlpha = opacity * d.light * (0.56 + 0.44 * pulse);
        c.fillStyle = d.color;
        const r = d.size * (0.86 + 0.25 * pulse);
        c.fillRect(x - r, y - r, 2 * r, 2 * r);
        if (d.spark) {
          const radius = 3 + 6 * pulse;
          c.globalAlpha = opacity * (0.24 + 0.76 * pulse);
          c.drawImage(halo, x - radius, y - radius, 2 * radius, 2 * radius);
          if (pulse > 0.78) {
            c.globalAlpha = opacity * (pulse - 0.78) * 3;
            c.fillRect(x - 0.36, y - 4, 0.72, 8);
            c.fillRect(x - 3, y - 0.36, 6, 0.72);
          }
        }
      }
      c.restore();
    }
    function paint(canvas, t, fallback) {
      const c = canvas.getContext("2d");
      c.setTransform(canvas.width / 390, 0, 0, canvas.height / 844, 0, 0);
      c.clearRect(0, 0, 390, 844);
      if (t < 1.2) drawWave(c, t, fallback);
      c.strokeStyle = "rgba(232,224,255,.72)";
      c.lineWidth = 0.55;
      for (const { x, y, a, b, start, duration } of links) {
        if (t <= start) continue;
        const f = clamp((t - start) / duration);
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(mix(x, a, f), mix(y, b, f));
        c.stroke();
      }
      c.globalCompositeOperation = "lighter";
      for (const s of stars) {
        if (t < s.born) continue;
        const age = t - s.born;
        const u = clamp(age / (s.settled - s.born));
        const f = smooth(u),
          arc = 6.75 * u * (1 - u) ** 2;
        const x = mix(s.sx, s.x, f) + s.bend * arc,
          y = mix(s.sy, s.y, f) - arc * s.lift;
        const glow = accent(s, t);
        const r = mix(mix(s.size, s.radius, f), s.bright ? 1.59 : 0.96, glow);
        const light = 1 - 0.17 * f * (1 + Math.sin(2.8 * t + s.phase));
        const alpha = mix(
          smooth(age / 0.035) * mix(1, s.alpha, smooth(u * 1.6)) * light,
          1,
          glow,
        );
        c.fillStyle = glow > 0 ? "#FAF7FF" : s.color;
        c.globalAlpha = alpha;
        c.beginPath();
        c.arc(x, y, r, 0, Math.PI * 2);
        c.fill();
        if (r > 0.8) {
          c.globalAlpha = 0.12 * alpha;
          c.beginPath();
          c.arc(x, y, r * 2.7, 0, Math.PI * 2);
          c.fill();
        }
        if (glow > 0) {
          c.globalAlpha = alpha * glow;
          const z = s.bright ? 6 : 2.6;
          c.beginPath();
          c.moveTo(x - z, y);
          c.lineTo(x - 0.57, y - 0.57);
          c.lineTo(x, y - z);
          c.lineTo(x + 0.57, y - 0.57);
          c.lineTo(x + z, y);
          c.lineTo(x + 0.57, y + 0.57);
          c.lineTo(x, y + z);
          c.lineTo(x - 0.57, y + 0.57);
          c.fill();
        }
      }
      c.globalCompositeOperation = "source-over";
      c.globalAlpha = 1;
    }
    return {
      paint,
      setDensity,
      wave,
      setLight(value, color) {
        tint = color;
        light = value;
      },
    };
  }
  function signFor(value) {
    if (!/^\d{2}\.\d{2}\.\d{4}$/.test(value)) return null;
    const [day, month, year] = value.split(".").map(Number);
    const dt = new Date(year, month - 1, day);
    if (
      dt.getFullYear() !== year ||
      dt.getMonth() !== month - 1 ||
      dt.getDate() !== day ||
      dt > new Date()
    )
      return null;
    const next =
      day >= [20, 19, 21, 20, 21, 21, 23, 23, 23, 23, 22, 22][month - 1];
    return zodiac[(month + 8 + Number(next)) % 12];
  }
  function mount(root, { getForecast, onContent } = {}) {
    const get = (selector) => root.querySelector(selector);
    const form = get("form"),
      fields = form.elements,
      button = get("[type=submit]");
    const stage = get(".stage"),
      start = get(".start"),
      night = get(".night"),
      canvas = get(".live canvas");
    const tone = get(".tone input"), renderer = get(".renderer");
    const mode = get(".mode input"),
      wash = get(".wash input"),
      slider = get(".reset input"),
      density = get("aside input[type=range]");
    const forecast = get(".forecast");
    const avatar = get(".avatar"), portrait = get(".avatar img"),
      defaultPortrait = portrait.src,
      caption = get(".reading div");
    const events = new AbortController();
    const listen = (el, event, handler) =>
      el.addEventListener(event, handler, { signal: events.signal });
    let scale = 1, activeSign;
    const resize = new ResizeObserver(([e]) => {
      scale = e.contentRect.width / 390 || 1;
      get(".phone").style.setProperty("--s", e.contentRect.width / 390);
      const {y,shrink}=resultLayout(scale*390);
      get('.reading').style.top=y/scale+'px';
      get('.reading').style.transform='scale('+shrink/scale+')';
      if(sky && activeSign){
        sky=createSky(activeSign,scale*390);
        sky.setLight(wash.checked,tone.value);
        sky.setDensity(+density.value);
      }
      const pixels = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(e.contentRect.width * pixels);
      canvas.height = Math.round(((e.contentRect.width * 844) / 390) * pixels);
      if (sky && !playing && !get(".reset").hidden) draw(elapsed);
    });
    resize.observe(get(".box"));
    let controller,
      sky,
      raf,
      elapsed = 0,
      playing = false,
      busy = false;
    const options = {
      waveStyle: { ...style },
      palette: tone.value,
      source: button,
      type: "vertical",
      scale: 1,
      resolution: 1,
      prewarm: false,
      live: false,
      focus: { x: 195, y: 685 },
    };
    function release() {
      controller?.destroy();
      controller = null;
      start.style.cssText = "";
      start.removeAttribute("aria-hidden");
      start.inert = false;
      night.style.cssText = "";
      form.style.transform = "";
    }
    function draw(time) {
      elapsed = time;
      slider.value = Math.min(time, 5.12);
      if (controller) {
        controller.update({ ...options, scrub: Math.min(1, time / total) });
        if (
          time >= 0.3 &&
          (!controller.debug.webgl ||
            !controller.debug.content.ready ||
            !controller.debug.revealed.ready)
        )
          release();
      }
      const status = controller ? "Distortion Waves · WebGL2" : "Упрощённая волна · Canvas";
      if(renderer.textContent !== status) renderer.textContent = status;
      if (!controller) {
        night.style.opacity = 1;
        start.style.visibility = time >= 1.2 ? "hidden" : "visible";
        if (time < 1.2) {
          const edge = ["0px 0px", "390px 0px"];
          for (let x = 390; x >= 0; x -= 5)
            edge.push(x + "px " + (sky.wave(x, time) + 3) + "px");
          start.style.clipPath = "polygon(" + edge.join(",") + ")";
          form.style.transform =
            "scale(" +
            (1 - 0.045 * Math.sin(Math.PI * Math.min(1, time / 0.38))) +
            ")";
        }
      }
      if(time < 4.76) sky.paint(canvas, time, !controller);
      const flight = smooth((time-4.1)/.66);
      const reveal = smooth((time-4.76)/.36);
      canvas.style.opacity = 1-flight;
      forecast.style.opacity = reveal;
      forecast.inert = reveal < .99;
      const remaining = 1-flight;
      const {y,shrink}=resultLayout(scale*390);
      const size = 48+(120*shrink-48)*remaining;
      const photoSize = 48+(112*shrink-48)*remaining;
      avatar.style.width = avatar.style.height = size+"px";
      portrait.style.width = portrait.style.height = photoSize+"px";
      avatar.style.left = (40*flight+195*scale*remaining-size/2)+"px";
      avatar.style.top = (86*flight+(y-80*shrink)*remaining-size/2)+"px";
      avatar.style.opacity = clamp((time - 2.01) / 0.25);
      caption.style.opacity = clamp((time - 2.26) / 0.28)*(1-smooth((time-4.1)/.18));
    }
    function pause() {
      playing = false;
      cancelAnimationFrame(raf);
      get(".pause").textContent = "Дальше";
    }
    function play() {
      const origin = performance.now() - 1000 * elapsed;
      playing = true;
      get(".pause").textContent = "Пауза";
      function tick(now) {
        draw(Math.min(5.12,Math.max(0, (now - origin) / 1000)));
        if(elapsed >= 5.12) { pause(); get(".pause").textContent="Повтор"; onContent?.(); return; }
        raf = requestAnimationFrame(tick);
      }
      raf = requestAnimationFrame(tick);
    }
    function reset() {
      zoom.close(); toys.reset();
      pause();
      release();
      renderer.textContent = "";
      busy = false;
      elapsed = 0;
      button.disabled = false;
      button.textContent = "Получить прогноз";
      start.inert = false;
      mode.disabled = wash.disabled = false;
      get(".reset").hidden = true;
      forecast.inert=true;forecast.style.opacity = canvas.style.opacity = 0;
      portrait.style.transform = "";
      canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);
      avatar.style.opacity = caption.style.opacity = 0;
    }
    const picker=get(".picker select") || document.createElement("select");
    const dates=zodiac.map((z,i)=>'10.'+String((i+3)%12+1).padStart(2,'0')+'.2001');
    dates[10]='20.01.2001';
    zodiac.forEach((z,i)=>picker.add(new Option(z.label,dates[i])));
    picker.selectedIndex=10;
    let preview=false;
    function preset(quick){
      if(picker.disabled)return;
      reset();
      form.hidden=false; get(".reopen").hidden=true;
      fields.birth.value=picker.value;
      preview=quick;
      form.requestSubmit();
    }
    listen(picker,'change',()=>preset(true));
    if(get('.quick')) listen(get('.quick'),'click',()=>preset(true));
    if(get('.full')) listen(get('.full'),'click',()=>preset(false));
    async function submit(event) {
      event.preventDefault();
      if (busy) return;
      const quick=preview; preview=false;
      const data = Object.fromEntries(new FormData(form));
      const sign = signFor(data.birth);
      const error = get(".error");
      if (!sign) {
        error.textContent = "Введите дату в формате ДД.ММ.ГГГГ";
        return;
      }
      if (!data.city.trim()) {
        error.textContent = "Укажите место рождения";
        return;
      }
      if (!data.unknown && !/^([01]\d|2[0-3]):[0-5]\d$/.test(data.time)) {
        error.textContent = "Проверьте время рождения";
        return;
      }
      picker.selectedIndex=zodiac.indexOf(sign);
      const controls=[picker,get('.quick'),get('.full')].filter(Boolean);
      controls.forEach(c=>c.disabled=true);
      busy = true;
      error.textContent = "";
      mode.disabled = wash.disabled = true;
      document.activeElement?.blur();
      try {
        if (getForecast) button.textContent = "Загрузка…";
        const info = getForecast ? await getForecast(data, events.signal) : {};
        if (events.signal.aborted) return;
        if (getForecast && !info.sign) throw new Error("Missing forecast sign");
        const selected = info.sign
          ? zodiac.find((item) => item.name === info.sign)
          : sign;
        if (!selected) throw Error("sign");
        activeSign=selected; sky = createSky(selected,scale*390);
        sky.setDensity(+density.value);
        get(".stamp").textContent =
          data.birth + (data.unknown ? "" : ", " + data.time);
        get(".reading h2").textContent = "Ваш знак зодиака - " + selected.label;
        get(".profile span").textContent = selected.label;
        get(".profile small").textContent = "рождённый " + get(".stamp").textContent.replace(/(\d{2}\.\d{2}\.)\d{2}(\d{2})/, "$1$2");
        get(".reading p").textContent = info.details ?? "";
        if(!getForecast){const sub=get(".reading p");sub.textContent="Асцендент в Тельце";const moon=document.createElement("span");moon.textContent="Луна в Водолее";sub.append(moon)}
        let portraitUrl = getForecast
          ? info.portraitUrl
          : defaultPortrait;
        avatar.style.visibility = "hidden";
        if (portraitUrl) {
          portrait.src = portraitUrl;
          const loaded = await Promise.race([
            portrait.decode().then(
              () => true,
              () => false,
            ),
            new Promise((resolve) => setTimeout(() => resolve(false), 2000)),
          ]);
          if (loaded) avatar.style.visibility = "";
        } else {
          portrait.removeAttribute("src");
        }
        if (events.signal.aborted) return;
        sky.setLight(wash.checked,tone.value);
        options.waveStyle = wash.checked ? {...style} : {...style, strength:0, rimStrength:0, hairlineOpacity:0, gatherGlow:0, aberration:0};
        options.palette = tone.value;
        button.textContent = "Получить прогноз";
        const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!quick && mode.checked && !reduced) {
          try {
            controller = new WaveController(stage, start, night);
            controller.update({ ...options, revealed: false });
            await Promise.race([
              document.fonts.ready.then(() => controller?.prepare()),
              new Promise((resolve) => setTimeout(resolve, 900)),
            ]);
            if (events.signal.aborted) return;
            if (!controller.debug.webgl) release();
          } catch {
            release();
          }
        }
        start.inert = true;
        if(matchMedia('(max-width:600px)').matches) get('.box').scrollIntoView({block:'start',behavior:'instant'});
        get(".reset").hidden = false;
        if(quick){
          draw(3);pause(); get(".pause").textContent="К хедеру";
        } else if (reduced) {
          draw(5.12);
          pause(); onContent?.();
        } else play();
      } catch {
        reset();
        error.textContent = "Не удалось получить прогноз. Попробуйте ещё раз.";
      }
      finally {controls.forEach(c=>c.disabled=false)}
    }
    listen(tone,"input",()=>{
      get(".tone output").textContent=tone.value.toUpperCase();
      options.palette=tone.value;
      sky?.setLight(wash.checked,tone.value);
      if(!playing && busy && !get(".reset").hidden) draw(elapsed);
    });
    listen(form, "submit", submit);
    listen(
      fields.unknown,
      "change",
      () => (fields.time.disabled = fields.unknown.checked),
    );
    listen(get(".close"), "click", () => {
      form.hidden = true;
      get(".reopen").hidden = false;
    });
    listen(get(".reopen"), "click", () => {
      form.hidden = false;
      get(".reopen").hidden = true;
    });
    listen(get(".back"), "click", reset);
    listen(get(".pause"), "click", () => { if(playing) return pause(); if(elapsed>=5.12) elapsed=0; play(); });
    listen(slider, "input", () => {
      pause();
      draw(+slider.value);
    });
    listen(density, "input", () => {
      get("output").textContent = density.value + "×";
      sky?.setDensity(+density.value);
      if (!playing && busy && !get(".reset").hidden) draw(elapsed);
    });
    return {
      reset,
      destroy() {
        events.abort();
        resize.disconnect();
        reset();
      },
    };
  }
  window.Astrostar = { mount };
})();

// src/types.ts
var BODY_VIEWS = [
  "front",
  "back",
  "side-left",
  "side-right"
];
var BODY_REGIONS = [
  "abdomen",
  "waist",
  "chest",
  "hip",
  "thigh",
  "arm",
  "back"
];

// src/buckets.ts
var BUCKET_IDS = [
  "lt10",
  "10-15",
  "15-20",
  "20-25",
  "25-30",
  "30-35",
  "35-40",
  "gte40"
];
function bucketFor(bodyFatPercent) {
  if (!(bodyFatPercent >= 10)) return "lt10";
  if (bodyFatPercent >= 40) return "gte40";
  const lower = Math.floor(bodyFatPercent / 5) * 5;
  return `${lower}-${lower + 5}`;
}

// assets/regions.json
var regions_default = {
  _comment: "Coords normalizadas 0-1 (origem topo-esquerda; cx e radius em fra\xE7\xE3o da largura, cy da altura). Recalibrado em 2026-12-09 para as imagens da Tripo (issue #6): pose em T, escala fixa (mesmos px por metro em todos os corpos), p\xE9s em y=0.90 e corpo centrado em x=0.5 nas 4 vistas; por isso as coords s\xE3o iguais para as 8 faixas e para os 3 g\xEAneros. Conferir com scripts/preview-regions.py. arm = bra\xE7o superior (entre ombro e cotovelo, bra\xE7o horizontal); thigh = meio da coxa; hip = gl\xFAteo nas vistas de costas e de perfil. side-left = barriga aponta p/ x baixo; side-right = espelho de side-left (cx -> 1-cx).",
  male: {
    front: {
      chest: {
        cx: 0.5,
        cy: 0.36,
        radius: 0.07
      },
      abdomen: {
        cx: 0.5,
        cy: 0.49,
        radius: 0.07
      },
      waist: {
        cx: 0.5,
        cy: 0.45,
        radius: 0.065
      },
      hip: {
        cx: 0.5,
        cy: 0.555,
        radius: 0.09
      },
      thigh: {
        cx: 0.45,
        cy: 0.665,
        radius: 0.035
      },
      arm: {
        cx: 0.35,
        cy: 0.335,
        radius: 0.03
      },
      back: {
        cx: 0.5,
        cy: 0.37,
        radius: 0.08
      }
    },
    back: {
      chest: {
        cx: 0.5,
        cy: 0.36,
        radius: 0.07
      },
      abdomen: {
        cx: 0.5,
        cy: 0.49,
        radius: 0.07
      },
      waist: {
        cx: 0.5,
        cy: 0.45,
        radius: 0.065
      },
      hip: {
        cx: 0.5,
        cy: 0.565,
        radius: 0.09
      },
      thigh: {
        cx: 0.45,
        cy: 0.665,
        radius: 0.035
      },
      arm: {
        cx: 0.35,
        cy: 0.335,
        radius: 0.03
      },
      back: {
        cx: 0.5,
        cy: 0.38,
        radius: 0.08
      }
    },
    "side-left": {
      chest: {
        cx: 0.46,
        cy: 0.365,
        radius: 0.05
      },
      abdomen: {
        cx: 0.44,
        cy: 0.495,
        radius: 0.06
      },
      waist: {
        cx: 0.48,
        cy: 0.45,
        radius: 0.05
      },
      hip: {
        cx: 0.55,
        cy: 0.555,
        radius: 0.05
      },
      thigh: {
        cx: 0.5,
        cy: 0.665,
        radius: 0.04
      },
      arm: {
        cx: 0.51,
        cy: 0.35,
        radius: 0.03
      },
      back: {
        cx: 0.56,
        cy: 0.38,
        radius: 0.05
      }
    },
    "side-right": {
      chest: {
        cx: 0.54,
        cy: 0.365,
        radius: 0.05
      },
      abdomen: {
        cx: 0.56,
        cy: 0.495,
        radius: 0.06
      },
      waist: {
        cx: 0.52,
        cy: 0.45,
        radius: 0.05
      },
      hip: {
        cx: 0.45,
        cy: 0.555,
        radius: 0.05
      },
      thigh: {
        cx: 0.5,
        cy: 0.665,
        radius: 0.04
      },
      arm: {
        cx: 0.49,
        cy: 0.35,
        radius: 0.03
      },
      back: {
        cx: 0.44,
        cy: 0.38,
        radius: 0.05
      }
    }
  },
  female: {
    front: {
      chest: {
        cx: 0.5,
        cy: 0.36,
        radius: 0.07
      },
      abdomen: {
        cx: 0.5,
        cy: 0.49,
        radius: 0.07
      },
      waist: {
        cx: 0.5,
        cy: 0.45,
        radius: 0.065
      },
      hip: {
        cx: 0.5,
        cy: 0.555,
        radius: 0.09
      },
      thigh: {
        cx: 0.45,
        cy: 0.665,
        radius: 0.035
      },
      arm: {
        cx: 0.35,
        cy: 0.335,
        radius: 0.03
      },
      back: {
        cx: 0.5,
        cy: 0.37,
        radius: 0.08
      }
    },
    back: {
      chest: {
        cx: 0.5,
        cy: 0.36,
        radius: 0.07
      },
      abdomen: {
        cx: 0.5,
        cy: 0.49,
        radius: 0.07
      },
      waist: {
        cx: 0.5,
        cy: 0.45,
        radius: 0.065
      },
      hip: {
        cx: 0.5,
        cy: 0.565,
        radius: 0.09
      },
      thigh: {
        cx: 0.45,
        cy: 0.665,
        radius: 0.035
      },
      arm: {
        cx: 0.35,
        cy: 0.335,
        radius: 0.03
      },
      back: {
        cx: 0.5,
        cy: 0.38,
        radius: 0.08
      }
    },
    "side-left": {
      chest: {
        cx: 0.46,
        cy: 0.365,
        radius: 0.05
      },
      abdomen: {
        cx: 0.44,
        cy: 0.495,
        radius: 0.06
      },
      waist: {
        cx: 0.48,
        cy: 0.45,
        radius: 0.05
      },
      hip: {
        cx: 0.55,
        cy: 0.555,
        radius: 0.05
      },
      thigh: {
        cx: 0.5,
        cy: 0.665,
        radius: 0.04
      },
      arm: {
        cx: 0.51,
        cy: 0.35,
        radius: 0.03
      },
      back: {
        cx: 0.56,
        cy: 0.38,
        radius: 0.05
      }
    },
    "side-right": {
      chest: {
        cx: 0.54,
        cy: 0.365,
        radius: 0.05
      },
      abdomen: {
        cx: 0.56,
        cy: 0.495,
        radius: 0.06
      },
      waist: {
        cx: 0.52,
        cy: 0.45,
        radius: 0.05
      },
      hip: {
        cx: 0.45,
        cy: 0.555,
        radius: 0.05
      },
      thigh: {
        cx: 0.5,
        cy: 0.665,
        radius: 0.04
      },
      arm: {
        cx: 0.49,
        cy: 0.35,
        radius: 0.03
      },
      back: {
        cx: 0.44,
        cy: 0.38,
        radius: 0.05
      }
    }
  },
  neutral: {
    front: {
      chest: {
        cx: 0.5,
        cy: 0.36,
        radius: 0.07
      },
      abdomen: {
        cx: 0.5,
        cy: 0.49,
        radius: 0.07
      },
      waist: {
        cx: 0.5,
        cy: 0.45,
        radius: 0.065
      },
      hip: {
        cx: 0.5,
        cy: 0.555,
        radius: 0.09
      },
      thigh: {
        cx: 0.45,
        cy: 0.665,
        radius: 0.035
      },
      arm: {
        cx: 0.35,
        cy: 0.335,
        radius: 0.03
      },
      back: {
        cx: 0.5,
        cy: 0.37,
        radius: 0.08
      }
    },
    back: {
      chest: {
        cx: 0.5,
        cy: 0.36,
        radius: 0.07
      },
      abdomen: {
        cx: 0.5,
        cy: 0.49,
        radius: 0.07
      },
      waist: {
        cx: 0.5,
        cy: 0.45,
        radius: 0.065
      },
      hip: {
        cx: 0.5,
        cy: 0.565,
        radius: 0.09
      },
      thigh: {
        cx: 0.45,
        cy: 0.665,
        radius: 0.035
      },
      arm: {
        cx: 0.35,
        cy: 0.335,
        radius: 0.03
      },
      back: {
        cx: 0.5,
        cy: 0.38,
        radius: 0.08
      }
    },
    "side-left": {
      chest: {
        cx: 0.46,
        cy: 0.365,
        radius: 0.05
      },
      abdomen: {
        cx: 0.44,
        cy: 0.495,
        radius: 0.06
      },
      waist: {
        cx: 0.48,
        cy: 0.45,
        radius: 0.05
      },
      hip: {
        cx: 0.55,
        cy: 0.555,
        radius: 0.05
      },
      thigh: {
        cx: 0.5,
        cy: 0.665,
        radius: 0.04
      },
      arm: {
        cx: 0.51,
        cy: 0.35,
        radius: 0.03
      },
      back: {
        cx: 0.56,
        cy: 0.38,
        radius: 0.05
      }
    },
    "side-right": {
      chest: {
        cx: 0.54,
        cy: 0.365,
        radius: 0.05
      },
      abdomen: {
        cx: 0.56,
        cy: 0.495,
        radius: 0.06
      },
      waist: {
        cx: 0.52,
        cy: 0.45,
        radius: 0.05
      },
      hip: {
        cx: 0.45,
        cy: 0.555,
        radius: 0.05
      },
      thigh: {
        cx: 0.5,
        cy: 0.665,
        radius: 0.04
      },
      arm: {
        cx: 0.49,
        cy: 0.35,
        radius: 0.03
      },
      back: {
        cx: 0.44,
        cy: 0.38,
        radius: 0.05
      }
    }
  }
};

// src/assetUrls.ts
var ASSET_URL = {
  "male-lt10-front.webp": new URL("./assets/male-lt10-front.webp", import.meta.url).href,
  "male-lt10-back.webp": new URL("./assets/male-lt10-back.webp", import.meta.url).href,
  "male-lt10-side-left.webp": new URL("./assets/male-lt10-side-left.webp", import.meta.url).href,
  "male-lt10-side-right.webp": new URL("./assets/male-lt10-side-right.webp", import.meta.url).href,
  "male-10-15-front.webp": new URL("./assets/male-10-15-front.webp", import.meta.url).href,
  "male-10-15-back.webp": new URL("./assets/male-10-15-back.webp", import.meta.url).href,
  "male-10-15-side-left.webp": new URL("./assets/male-10-15-side-left.webp", import.meta.url).href,
  "male-10-15-side-right.webp": new URL("./assets/male-10-15-side-right.webp", import.meta.url).href,
  "male-15-20-front.webp": new URL("./assets/male-15-20-front.webp", import.meta.url).href,
  "male-15-20-back.webp": new URL("./assets/male-15-20-back.webp", import.meta.url).href,
  "male-15-20-side-left.webp": new URL("./assets/male-15-20-side-left.webp", import.meta.url).href,
  "male-15-20-side-right.webp": new URL("./assets/male-15-20-side-right.webp", import.meta.url).href,
  "male-20-25-front.webp": new URL("./assets/male-20-25-front.webp", import.meta.url).href,
  "male-20-25-back.webp": new URL("./assets/male-20-25-back.webp", import.meta.url).href,
  "male-20-25-side-left.webp": new URL("./assets/male-20-25-side-left.webp", import.meta.url).href,
  "male-20-25-side-right.webp": new URL("./assets/male-20-25-side-right.webp", import.meta.url).href,
  "male-25-30-front.webp": new URL("./assets/male-25-30-front.webp", import.meta.url).href,
  "male-25-30-back.webp": new URL("./assets/male-25-30-back.webp", import.meta.url).href,
  "male-25-30-side-left.webp": new URL("./assets/male-25-30-side-left.webp", import.meta.url).href,
  "male-25-30-side-right.webp": new URL("./assets/male-25-30-side-right.webp", import.meta.url).href,
  "male-30-35-front.webp": new URL("./assets/male-30-35-front.webp", import.meta.url).href,
  "male-30-35-back.webp": new URL("./assets/male-30-35-back.webp", import.meta.url).href,
  "male-30-35-side-left.webp": new URL("./assets/male-30-35-side-left.webp", import.meta.url).href,
  "male-30-35-side-right.webp": new URL("./assets/male-30-35-side-right.webp", import.meta.url).href,
  "male-35-40-front.webp": new URL("./assets/male-35-40-front.webp", import.meta.url).href,
  "male-35-40-back.webp": new URL("./assets/male-35-40-back.webp", import.meta.url).href,
  "male-35-40-side-left.webp": new URL("./assets/male-35-40-side-left.webp", import.meta.url).href,
  "male-35-40-side-right.webp": new URL("./assets/male-35-40-side-right.webp", import.meta.url).href,
  "male-gte40-front.webp": new URL("./assets/male-gte40-front.webp", import.meta.url).href,
  "male-gte40-back.webp": new URL("./assets/male-gte40-back.webp", import.meta.url).href,
  "male-gte40-side-left.webp": new URL("./assets/male-gte40-side-left.webp", import.meta.url).href,
  "male-gte40-side-right.webp": new URL("./assets/male-gte40-side-right.webp", import.meta.url).href,
  "female-lt10-front.webp": new URL("./assets/female-lt10-front.webp", import.meta.url).href,
  "female-lt10-back.webp": new URL("./assets/female-lt10-back.webp", import.meta.url).href,
  "female-lt10-side-left.webp": new URL("./assets/female-lt10-side-left.webp", import.meta.url).href,
  "female-lt10-side-right.webp": new URL("./assets/female-lt10-side-right.webp", import.meta.url).href,
  "female-10-15-front.webp": new URL("./assets/female-10-15-front.webp", import.meta.url).href,
  "female-10-15-back.webp": new URL("./assets/female-10-15-back.webp", import.meta.url).href,
  "female-10-15-side-left.webp": new URL("./assets/female-10-15-side-left.webp", import.meta.url).href,
  "female-10-15-side-right.webp": new URL("./assets/female-10-15-side-right.webp", import.meta.url).href,
  "female-15-20-front.webp": new URL("./assets/female-15-20-front.webp", import.meta.url).href,
  "female-15-20-back.webp": new URL("./assets/female-15-20-back.webp", import.meta.url).href,
  "female-15-20-side-left.webp": new URL("./assets/female-15-20-side-left.webp", import.meta.url).href,
  "female-15-20-side-right.webp": new URL("./assets/female-15-20-side-right.webp", import.meta.url).href,
  "female-20-25-front.webp": new URL("./assets/female-20-25-front.webp", import.meta.url).href,
  "female-20-25-back.webp": new URL("./assets/female-20-25-back.webp", import.meta.url).href,
  "female-20-25-side-left.webp": new URL("./assets/female-20-25-side-left.webp", import.meta.url).href,
  "female-20-25-side-right.webp": new URL("./assets/female-20-25-side-right.webp", import.meta.url).href,
  "female-25-30-front.webp": new URL("./assets/female-25-30-front.webp", import.meta.url).href,
  "female-25-30-back.webp": new URL("./assets/female-25-30-back.webp", import.meta.url).href,
  "female-25-30-side-left.webp": new URL("./assets/female-25-30-side-left.webp", import.meta.url).href,
  "female-25-30-side-right.webp": new URL("./assets/female-25-30-side-right.webp", import.meta.url).href,
  "female-30-35-front.webp": new URL("./assets/female-30-35-front.webp", import.meta.url).href,
  "female-30-35-back.webp": new URL("./assets/female-30-35-back.webp", import.meta.url).href,
  "female-30-35-side-left.webp": new URL("./assets/female-30-35-side-left.webp", import.meta.url).href,
  "female-30-35-side-right.webp": new URL("./assets/female-30-35-side-right.webp", import.meta.url).href,
  "female-35-40-front.webp": new URL("./assets/female-35-40-front.webp", import.meta.url).href,
  "female-35-40-back.webp": new URL("./assets/female-35-40-back.webp", import.meta.url).href,
  "female-35-40-side-left.webp": new URL("./assets/female-35-40-side-left.webp", import.meta.url).href,
  "female-35-40-side-right.webp": new URL("./assets/female-35-40-side-right.webp", import.meta.url).href,
  "female-gte40-front.webp": new URL("./assets/female-gte40-front.webp", import.meta.url).href,
  "female-gte40-back.webp": new URL("./assets/female-gte40-back.webp", import.meta.url).href,
  "female-gte40-side-left.webp": new URL("./assets/female-gte40-side-left.webp", import.meta.url).href,
  "female-gte40-side-right.webp": new URL("./assets/female-gte40-side-right.webp", import.meta.url).href,
  "neutral-lt10-front.webp": new URL("./assets/neutral-lt10-front.webp", import.meta.url).href,
  "neutral-lt10-back.webp": new URL("./assets/neutral-lt10-back.webp", import.meta.url).href,
  "neutral-lt10-side-left.webp": new URL("./assets/neutral-lt10-side-left.webp", import.meta.url).href,
  "neutral-lt10-side-right.webp": new URL("./assets/neutral-lt10-side-right.webp", import.meta.url).href,
  "neutral-10-15-front.webp": new URL("./assets/neutral-10-15-front.webp", import.meta.url).href,
  "neutral-10-15-back.webp": new URL("./assets/neutral-10-15-back.webp", import.meta.url).href,
  "neutral-10-15-side-left.webp": new URL("./assets/neutral-10-15-side-left.webp", import.meta.url).href,
  "neutral-10-15-side-right.webp": new URL("./assets/neutral-10-15-side-right.webp", import.meta.url).href,
  "neutral-15-20-front.webp": new URL("./assets/neutral-15-20-front.webp", import.meta.url).href,
  "neutral-15-20-back.webp": new URL("./assets/neutral-15-20-back.webp", import.meta.url).href,
  "neutral-15-20-side-left.webp": new URL("./assets/neutral-15-20-side-left.webp", import.meta.url).href,
  "neutral-15-20-side-right.webp": new URL("./assets/neutral-15-20-side-right.webp", import.meta.url).href,
  "neutral-20-25-front.webp": new URL("./assets/neutral-20-25-front.webp", import.meta.url).href,
  "neutral-20-25-back.webp": new URL("./assets/neutral-20-25-back.webp", import.meta.url).href,
  "neutral-20-25-side-left.webp": new URL("./assets/neutral-20-25-side-left.webp", import.meta.url).href,
  "neutral-20-25-side-right.webp": new URL("./assets/neutral-20-25-side-right.webp", import.meta.url).href,
  "neutral-25-30-front.webp": new URL("./assets/neutral-25-30-front.webp", import.meta.url).href,
  "neutral-25-30-back.webp": new URL("./assets/neutral-25-30-back.webp", import.meta.url).href,
  "neutral-25-30-side-left.webp": new URL("./assets/neutral-25-30-side-left.webp", import.meta.url).href,
  "neutral-25-30-side-right.webp": new URL("./assets/neutral-25-30-side-right.webp", import.meta.url).href,
  "neutral-30-35-front.webp": new URL("./assets/neutral-30-35-front.webp", import.meta.url).href,
  "neutral-30-35-back.webp": new URL("./assets/neutral-30-35-back.webp", import.meta.url).href,
  "neutral-30-35-side-left.webp": new URL("./assets/neutral-30-35-side-left.webp", import.meta.url).href,
  "neutral-30-35-side-right.webp": new URL("./assets/neutral-30-35-side-right.webp", import.meta.url).href,
  "neutral-35-40-front.webp": new URL("./assets/neutral-35-40-front.webp", import.meta.url).href,
  "neutral-35-40-back.webp": new URL("./assets/neutral-35-40-back.webp", import.meta.url).href,
  "neutral-35-40-side-left.webp": new URL("./assets/neutral-35-40-side-left.webp", import.meta.url).href,
  "neutral-35-40-side-right.webp": new URL("./assets/neutral-35-40-side-right.webp", import.meta.url).href,
  "neutral-gte40-front.webp": new URL("./assets/neutral-gte40-front.webp", import.meta.url).href,
  "neutral-gte40-back.webp": new URL("./assets/neutral-gte40-back.webp", import.meta.url).href,
  "neutral-gte40-side-left.webp": new URL("./assets/neutral-gte40-side-left.webp", import.meta.url).href,
  "neutral-gte40-side-right.webp": new URL("./assets/neutral-gte40-side-right.webp", import.meta.url).href
};

// src/resolve.ts
var GENDERS = ["male", "female", "neutral"];
var DEFAULT_VIEW = "front";
var MAX_SPOTS = 3;
var INTENSITY_STEP = 0.3;
var MIN_INTENSITY = 0.2;
var regions = regions_default;
function normalizeGender(gender) {
  return GENDERS.includes(gender) ? gender : "neutral";
}
function normalizeView(view) {
  return BODY_VIEWS.includes(view) ? view : DEFAULT_VIEW;
}
function buildHeatmap(dominant, coords) {
  if (!dominant?.length) return [];
  const spots = [];
  for (const region of dominant.slice(0, MAX_SPOTS)) {
    const c = coords[region];
    if (!c) continue;
    spots.push({
      region,
      cx: c.cx,
      cy: c.cy,
      radius: c.radius,
      intensity: Math.max(MIN_INTENSITY, 1 - spots.length * INTENSITY_STEP)
    });
  }
  return spots;
}
function resolveBodyImage(input) {
  const gender = normalizeGender(input.gender);
  const view = normalizeView(input.view);
  const bucket = bucketFor(input.bodyFatPercent);
  const file = `${gender}-${bucket}-${view}.webp`;
  const baseImageUrl = ASSET_URL[file] ?? "";
  const coords = regions[gender]?.[view] ?? {};
  return { baseImageUrl, heatmap: buildHeatmap(input.dominantRegions, coords) };
}
export {
  BODY_REGIONS,
  BODY_VIEWS,
  BUCKET_IDS,
  bucketFor,
  resolveBodyImage
};

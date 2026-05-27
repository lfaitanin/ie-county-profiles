// ── Irish County Profiles — Compiled Data ─────────────────────────────────
// Sources:
//   Population: Census 2022 (CSO)
//   Earnings:   CSO County Earnings Analysis 2024 (median weekly, full-time)
//   Rent:       RTB via ie-rent-tracker (latest monthly all-property avg, ~Q1 2025)
//   Crime rate: CSO CJQ06 via ie-crime-map (incidents/100k, annual avg 2024)
//   Area:       Ordnance Survey Ireland

export type Province = 'Leinster' | 'Munster' | 'Connacht' | 'Ulster'

export interface County {
  name: string
  slug: string
  province: Province
  area_km2: number
  population: number           // Census 2022
  earnings_weekly: number      // median € / week, CSO 2024
  rent_monthly: number         // average monthly rent €, RTB ~Q1 2025
  crime_rate: number           // incidents per 100k, annual avg 2024
  rent_yoy: number             // rent YoY change %
}

export const COUNTIES: County[] = [
  { name: 'Carlow',     slug: 'carlow',     province: 'Leinster',  area_km2: 896,   population: 61_928,    earnings_weekly: 677.77, rent_monthly: 1357,  crime_rate: 1297.8, rent_yoy: 12.4 },
  { name: 'Cavan',      slug: 'cavan',      province: 'Ulster',    area_km2: 1_931, population: 82_678,    earnings_weekly: 682.62, rent_monthly: 1103,  crime_rate: 910.5,  rent_yoy: 11.1 },
  { name: 'Clare',      slug: 'clare',      province: 'Munster',   area_km2: 3_440, population: 130_027,   earnings_weekly: 718.22, rent_monthly: 1156,  crime_rate: 883.5,  rent_yoy: 7.2  },
  { name: 'Cork',       slug: 'cork',       province: 'Munster',   area_km2: 7_459, population: 608_617,   earnings_weekly: 765.64, rent_monthly: 1556,  crime_rate: 1025.7, rent_yoy: 8.7  },
  { name: 'Donegal',    slug: 'donegal',    province: 'Ulster',    area_km2: 4_861, population: 168_427,   earnings_weekly: 603.67, rent_monthly: 994,   crime_rate: 993.2,  rent_yoy: 10.1 },
  { name: 'Dublin',     slug: 'dublin',     province: 'Leinster',  area_km2: 921,   population: 1_458_154, earnings_weekly: 821.42, rent_monthly: 2173,  crime_rate: 2000.8, rent_yoy: 4.6  },
  { name: 'Galway',     slug: 'galway',     province: 'Connacht',  area_km2: 6_148, population: 286_312,   earnings_weekly: 728.49, rent_monthly: 1662,  crime_rate: 1085.3, rent_yoy: 9.2  },
  { name: 'Kerry',      slug: 'kerry',      province: 'Munster',   area_km2: 4_807, population: 158_268,   earnings_weekly: 634.62, rent_monthly: 1204,  crime_rate: 1054.8, rent_yoy: 10.0 },
  { name: 'Kildare',    slug: 'kildare',    province: 'Leinster',  area_km2: 1_693, population: 246_977,   earnings_weekly: 797.73, rent_monthly: 1720,  crime_rate: 1250.8, rent_yoy: 6.8  },
  { name: 'Kilkenny',   slug: 'kilkenny',   province: 'Leinster',  area_km2: 2_072, population: 103_529,   earnings_weekly: 716.28, rent_monthly: 1229,  crime_rate: 776.4,  rent_yoy: 10.2 },
  { name: 'Laois',      slug: 'laois',      province: 'Leinster',  area_km2: 1_719, population: 91_527,    earnings_weekly: 720.02, rent_monthly: 1258,  crime_rate: 1130.0, rent_yoy: 12.4 },
  { name: 'Leitrim',    slug: 'leitrim',    province: 'Connacht',  area_km2: 1_589, population: 35_087,    earnings_weekly: 668.41, rent_monthly: 997,   crime_rate: 1402.9, rent_yoy: 10.9 },
  { name: 'Limerick',   slug: 'limerick',   province: 'Munster',   area_km2: 2_756, population: 208_080,   earnings_weekly: 740.95, rent_monthly: 1658,  crime_rate: 1687.8, rent_yoy: 13.6 },
  { name: 'Longford',   slug: 'longford',   province: 'Leinster',  area_km2: 1_091, population: 46_634,    earnings_weekly: 663.86, rent_monthly: 1140,  crime_rate: 1178.9, rent_yoy: 12.2 },
  { name: 'Louth',      slug: 'louth',      province: 'Leinster',  area_km2: 826,   population: 143_522,   earnings_weekly: 696.63, rent_monthly: 1435,  crime_rate: 1569.0, rent_yoy: 9.0  },
  { name: 'Mayo',       slug: 'mayo',       province: 'Connacht',  area_km2: 5_586, population: 137_240,   earnings_weekly: 668.01, rent_monthly: 1122,  crime_rate: 751.8,  rent_yoy: 12.5 },
  { name: 'Meath',      slug: 'meath',      province: 'Leinster',  area_km2: 2_342, population: 219_034,   earnings_weekly: 765.61, rent_monthly: 1548,  crime_rate: 812.6,  rent_yoy: 7.8  },
  { name: 'Monaghan',   slug: 'monaghan',   province: 'Ulster',    area_km2: 1_295, population: 65_656,    earnings_weekly: 646.50, rent_monthly: 1031,  crime_rate: 1146.5, rent_yoy: 12.9 },
  { name: 'Offaly',     slug: 'offaly',     province: 'Leinster',  area_km2: 2_000, population: 82_404,    earnings_weekly: 694.55, rent_monthly: 1216,  crime_rate: 1255.1, rent_yoy: 10.3 },
  { name: 'Roscommon',  slug: 'roscommon',  province: 'Connacht',  area_km2: 2_548, population: 70_951,    earnings_weekly: 697.12, rent_monthly: 1097,  crime_rate: 774.9,  rent_yoy: 9.4  },
  { name: 'Sligo',      slug: 'sligo',      province: 'Connacht',  area_km2: 1_837, population: 67_634,    earnings_weekly: 698.12, rent_monthly: 1195,  crime_rate: 727.8,  rent_yoy: 13.0 },
  { name: 'Tipperary',  slug: 'tipperary',  province: 'Munster',   area_km2: 4_305, population: 170_628,   earnings_weekly: 692.47, rent_monthly: 1094,  crime_rate: 1443.5, rent_yoy: 12.0 },
  { name: 'Waterford',  slug: 'waterford',  province: 'Munster',   area_km2: 1_857, population: 119_711,   earnings_weekly: 697.34, rent_monthly: 1264,  crime_rate: 1664.8, rent_yoy: 10.7 },
  { name: 'Westmeath',  slug: 'westmeath',  province: 'Leinster',  area_km2: 1_840, population: 95_175,    earnings_weekly: 720.84, rent_monthly: 1288,  crime_rate: 1551.9, rent_yoy: 10.1 },
  { name: 'Wexford',    slug: 'wexford',    province: 'Leinster',  area_km2: 2_365, population: 163_262,   earnings_weekly: 653.41, rent_monthly: 1189,  crime_rate: 1188.0, rent_yoy: 7.5  },
  { name: 'Wicklow',    slug: 'wicklow',    province: 'Leinster',  area_km2: 2_025, population: 155_699,   earnings_weekly: 755.06, rent_monthly: 1752,  crime_rate: 1021.2, rent_yoy: 7.2  },
]

export const STATE_AVGS = {
  earnings_weekly: 730.89,
  rent_monthly: COUNTIES.reduce((s, c) => s + c.rent_monthly, 0) / COUNTIES.length,
  crime_rate: COUNTIES.reduce((s, c) => s + c.crime_rate, 0) / COUNTIES.length,
  population_density: COUNTIES.reduce((s, c) => s + c.population / c.area_km2, 0) / COUNTIES.length,
}

export type SortKey = 'name' | 'population' | 'rent_monthly' | 'earnings_weekly' | 'crime_rate' | 'affordability' | 'density'
export type Province_ = 'All' | Province

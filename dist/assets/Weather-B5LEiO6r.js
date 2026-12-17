import{u as c,r as d,j as e}from"./index-CGE08Anh.js";import{C as r}from"./CodeBlock-DOUTC_HC.js";/* empty css                   */function h(){const{t:a}=c(),[i,t]=d.useState("phenology"),l=[{id:"phenology",label:a("weather.tab_phenology")},{id:"hydrology",label:a("weather.tab_hydrology")},{id:"risk",label:a("weather.tab_risk")},{id:"data",label:a("weather.tab_data")}],n=[{name:"Zone Nord",cities:["Malanville","Kandi","Natitingou"],algo:"Sivakumar",color:"var(--module-weather-color)",desc:"Climat soudano-sahélien. Une saison des pluies (mai–oct). Algorithme Sivakumar."},{name:"Zone Centre",cities:["Parakou","Djougou","Abomey"],algo:"Sivakumar",color:"var(--color-primary)",desc:"Climat soudano-guinéen. Une saison des pluies (avr–oct). Transition."},{name:"Zone Sud",cities:["Cotonou","Porto-Novo","Lokossa"],algo:"Walter-Anyadike",color:"var(--color-accent)",desc:"Climat subéquatorial. Deux saisons des pluies (avr–juil & sept–nov)."}];return e.jsxDEV("div",{className:"page-module",children:[e.jsxDEV("div",{className:"page-header",children:e.jsxDEV("div",{className:"container",children:[e.jsxDEV("span",{className:"page-header__module page-header__module--weather",children:"Module"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:37,columnNumber:11},this),e.jsxDEV("h1",{className:"page-header__title",children:a("weather.title")},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:38,columnNumber:11},this),e.jsxDEV("p",{className:"page-header__sub",children:a("weather.desc")},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:39,columnNumber:11},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:36,columnNumber:9},this)},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:35,columnNumber:7},this),e.jsxDEV("div",{className:"container page-content",children:[e.jsxDEV("section",{className:"content-section",id:"architecture",children:[e.jsxDEV("h2",{children:a("weather.arch_title")},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:47,columnNumber:11},this),e.jsxDEV("div",{className:"arch-diagram",children:`WeatherSession(latitude, longitude, name)
├── .forecast(days=7)                           → list[dict]
├── .historical(metric, months_back=12)          → DataFrame
├── .phenology
│   ├── .onset()                                 → dict
│   ├── .cessation()                             → dict
│   ├── .growing_degree_days(crop, start_date)   → DataFrame
│   └── .sowing_window(crop)                     → dict
├── .hydrology
│   ├── .water_balance(crop, soil_type)          → dict
│   ├── .evapotranspiration()                    → float
│   └── .potential_evapotranspiration()          → float
└── .risk
    ├── .drought_index(method, window_months)    → dict
    ├── .rain_probability(days_ahead)            → float
    └── .temperature_stress(crop)               → dict`},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:48,columnNumber:11},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:46,columnNumber:9},this),e.jsxDEV("section",{className:"content-section",id:"zones",children:[e.jsxDEV("h2",{children:a("weather.zones_title")},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:70,columnNumber:11},this),e.jsxDEV("div",{className:"zones-grid",children:n.map(s=>e.jsxDEV("div",{className:"zone-card",style:{"--zc":s.color},children:[e.jsxDEV("div",{className:"zone-card__header",children:[e.jsxDEV("span",{className:"zone-card__name",children:s.name},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:75,columnNumber:19},this),e.jsxDEV("span",{className:"zone-card__algo",children:["Algo : ",s.algo]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:76,columnNumber:19},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:74,columnNumber:17},this),e.jsxDEV("p",{className:"zone-card__desc",children:s.desc},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:78,columnNumber:17},this),e.jsxDEV("div",{className:"zone-card__cities",children:s.cities.map(o=>e.jsxDEV("span",{className:"zone-city",children:o},o,!1,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:80,columnNumber:38},this))},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:79,columnNumber:17},this)]},s.name,!0,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:73,columnNumber:15},this))},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:71,columnNumber:11},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:69,columnNumber:9},this),e.jsxDEV("section",{className:"content-section",id:"modules-weather",children:e.jsxDEV("div",{className:"tabs",children:[e.jsxDEV("div",{className:"tabs__nav",role:"tablist",children:l.map(s=>e.jsxDEV("button",{className:`tab-btn ${i===s.id?"active":""}`,onClick:()=>t(s.id),role:"tab","aria-selected":i===s.id,children:s.label},s.id,!1,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:92,columnNumber:17},this))},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:90,columnNumber:13},this),i==="phenology"&&e.jsxDEV("div",{id:"phenology",className:"tab-content",children:[e.jsxDEV("h3",{children:"Phénologie — Démarrage de saison et GDD"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:106,columnNumber:17},this),e.jsxDEV("p",{className:"lead-text",children:"Détecte le démarrage de la saison des pluies, estime la date de semis optimale et calcule les degrés-jours de croissance."},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:107,columnNumber:17},this),e.jsxDEV(r,{code:`from kadi.weather import WeatherSession

# Zone nord — algorithme Sivakumar
session_nord = WeatherSession(latitude=9.33, longitude=2.63, name="Parakou")

# Démarrage de la saison des pluies
onset = session_nord.phenology.onset()
print(f"Début de saison  : {onset['date']}")
print(f"DOY              : {onset['doy']}")
print(f"Fiabilité        : {onset['reliability']}")
# → Début de saison : 2026-04-22
# → DOY : 112
# → Fiabilité : haute (critère 10mm/3j suivi de 20mm/10j satisfait)

# Fenêtre de semis optimale pour le maïs
fenetre = session_nord.phenology.sowing_window(crop="maize")
print(f"Semis optimal    : {fenetre['optimal_date']}")
print(f"Fenêtre          : {fenetre['window_start']} → {fenetre['window_end']}")

# Degrés-Jours de Croissance maïs (base 10°C)
gdd_df = session_nord.phenology.growing_degree_days(
    crop="maize",
    start_date="2026-05-01"
)
print(gdd_df[['date', 'gdd_cumul', 'stage']].head(10))`,language:"python",output:`date          gdd_cumul  stage
2026-05-01     12.4       Germination
2026-05-05     58.2       Levée
2026-05-15    148.7       Tallage
2026-05-25    274.1       Montaison
...`},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:111,columnNumber:17},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:105,columnNumber:15},this),i==="hydrology"&&e.jsxDEV("div",{id:"hydrology",className:"tab-content",children:[e.jsxDEV("h3",{children:"Hydrologie — Bilan hydrique FAO-56"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:150,columnNumber:17},this),e.jsxDEV("p",{className:"lead-text",children:"Calcul de l'évapotranspiration (Hargreaves-Samani) et du bilan hydrique selon la méthode FAO-56, adapté aux sols béninois."},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:151,columnNumber:17},this),e.jsxDEV(r,{code:`session = WeatherSession(latitude=10.32, longitude=1.38, name="Natitingou")

# Bilan hydrique pour du coton (sol ferrugineux tropical)
bilan = session.hydrology.water_balance(
    crop="cotton",
    soil_type="ferrugineux",
)

print(f"ET0 (Hargreaves-Samani) : {bilan['et0_mm_day']:.2f} mm/j")
print(f"ETc culture             : {bilan['etc_mm_day']:.2f} mm/j")
print(f"Précip efficaces        : {bilan['precip_eff_mm']:.1f} mm")
print(f"Déficit hydrique        : {bilan['water_deficit_mm']:.1f} mm")
print(f"Besoin irrigation       : {bilan['irrigation_needed_mm']:.1f} mm")
print(f"Statut                  : {bilan['status']}")`,language:"python",output:`{
  "et0_mm_day": 4.82,
  "etc_mm_day": 6.26,
  "precip_eff_mm": 48.3,
  "water_deficit_mm": 26.9,
  "irrigation_needed_mm": 26.9,
  "status": "Stress modéré — Irrigation recommandée"
}`},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:155,columnNumber:17},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:149,columnNumber:15},this),i==="risk"&&e.jsxDEV("div",{id:"risk",className:"tab-content",children:[e.jsxDEV("h3",{children:"Risques climatiques"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:185,columnNumber:17},this),e.jsxDEV(r,{code:`session = WeatherSession(latitude=9.33, longitude=2.63, name="Parakou")

# Indice de sécheresse SPI (3 mois)
spi = session.risk.drought_index(method="spi", window_months=3)
print(f"Valeur SPI       : {spi['value']:.2f}")
print(f"Catégorie        : {spi['category']}")  # "Sécheresse modérée"
print(f"Probabilité      : {spi['probability']:.0%}")

# Probabilité de pluie pour les 3 prochains jours
pluie = session.risk.rain_probability(days_ahead=3)
print(f"P(pluie 3j)      : {pluie:.0%}")

# Stress thermique pour le maïs
stress = session.risk.temperature_stress(crop="maize")
print(f"Nb jours > 36°C  : {stress['days_above_max']}")
print(f"Impact rendement : {stress['yield_impact_pct']}%")`,language:"python",output:`{
  "spi_value": -1.42,
  "category": "Sécheresse modérée",
  "probability": 0.79,
  "rain_probability_3j": 0.68,
  "temperature_stress": {
    "days_above_max": 3,
    "yield_impact_pct": -8.5
  }
}`},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:186,columnNumber:17},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:184,columnNumber:15},this),i==="data"&&e.jsxDEV("div",{id:"weather-data",className:"tab-content",children:[e.jsxDEV("h3",{children:"Données météo brutes"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:220,columnNumber:17},this),e.jsxDEV(r,{code:`session = WeatherSession(latitude=9.33, longitude=2.63, name="Parakou")

# Prévisions 7 jours
previsions = session.forecast(days=7)
for jour in previsions[:3]:
    print(f"{jour['date']} : {jour['temp_max']}°C / {jour['temp_min']}°C "
          f"— {jour['precipitation_mm']}mm — {jour['description']}")

# Historique des précipitations sur 12 mois
historique = session.historical(metric="precipitation", months_back=12)
print(f"\\nTotal annuel : {historique['annual_total_mm']:.1f} mm")
print(f"Mois le + pluvieux : {historique['wettest_month']}")`,language:"python",output:`2026-07-15 : 32.4°C / 22.1°C — 12.5mm — Pluies modérées
2026-07-16 : 30.1°C / 21.8°C — 28.3mm — Fortes pluies
2026-07-17 : 29.5°C / 21.2°C — 5.1mm — Averses légères

Total annuel : 1248.6 mm
Mois le + pluvieux : Août (241.3 mm)`},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:221,columnNumber:17},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:219,columnNumber:15},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:89,columnNumber:11},this)},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:88,columnNumber:9},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:43,columnNumber:7},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Weather.jsx",lineNumber:34,columnNumber:5},this)}export{h as default};

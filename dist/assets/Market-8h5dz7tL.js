import{u as d,r as u,j as e}from"./index-CGE08Anh.js";import{C as i}from"./CodeBlock-DOUTC_HC.js";/* empty css                   */function k(){const{t:s}=d(),[r,l]=u.useState("decision"),n=[{id:"decision",label:s("market.tab_decision")},{id:"forecasting",label:s("market.tab_forecasting")},{id:"logistics",label:s("market.tab_logistics")},{id:"pricing",label:s("market.tab_pricing")},{id:"ingestion",label:s("market.tab_ingestion")},{id:"backtesting",label:s("market.tab_backtesting")}];return e.jsxDEV("div",{className:"page-module",children:[e.jsxDEV("div",{className:"page-header",children:e.jsxDEV("div",{className:"container",children:[e.jsxDEV("span",{className:"page-header__module page-header__module--market",children:"Module"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:30,columnNumber:11},this),e.jsxDEV("h1",{className:"page-header__title",children:s("market.title")},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:31,columnNumber:11},this),e.jsxDEV("p",{className:"page-header__sub",children:s("market.desc")},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:32,columnNumber:11},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:29,columnNumber:9},this)},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:28,columnNumber:7},this),e.jsxDEV("div",{className:"container page-content",children:[e.jsxDEV("section",{className:"content-section",id:"architecture",children:[e.jsxDEV("h2",{children:s("market.arch_title")},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:40,columnNumber:11},this),e.jsxDEV("div",{className:"arch-diagram",children:`Market(location, latitude, longitude, weather_session?)
├── .data_ingestion
│   ├── get_market_prices(crop, market, weeks_back)  → DataFrame
│   ├── get_available_crops()                         → list[str]
│   └── get_price_series(crop, market, start, end)   → DataFrame
├── .pricing
│   ├── normalize_prices(df)                          → DataFrame
│   ├── detect_anomalies(df, method='zscore')         → DataFrame
│   └── interpolate_missing(df, method='linear')      → DataFrame
├── .forecasting
│   ├── predict_price(crop, market, days_ahead)       → dict
│   ├── get_seasonal_pattern(crop, market)             → dict
│   └── evaluate_model(crop, market)                   → dict
├── .logistics
│   ├── calculate_transfer_cost(origin, dest, qty_tons, crop) → dict
│   ├── geocode_market(name)                           → tuple
│   └── get_road_distance(origin, dest)                → float
├── .decision_support
│   ├── arbitrage_decision(crop, origin, dest, qty_tons) → dict
│   ├── storage_decision(crop, market, qty_tons, months)  → dict
│   ├── portfolio_decision(crops, origin, dest)           → list
│   └── confidence_score(crop, market)                    → float
└── .backtesting
    ├── run_price_forecast_backtest(crop, market, n_windows) → dict
    └── generate_report()                                    → dict`},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:41,columnNumber:11},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:39,columnNumber:9},this),e.jsxDEV("section",{className:"content-section",id:"sous-modules",children:e.jsxDEV("div",{className:"tabs",children:[e.jsxDEV("div",{className:"tabs__nav",role:"tablist","aria-label":"Sous-modules kadi.market",children:n.map(a=>e.jsxDEV("button",{className:`tab-btn ${r===a.id?"active":""}`,onClick:()=>l(a.id),role:"tab","aria-selected":r===a.id,"aria-controls":`tab-panel-${a.id}`,id:`tab-${a.id}`,children:a.label},a.id,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:75,columnNumber:17},this))},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:73,columnNumber:13},this),r==="decision"&&e.jsxDEV("div",{id:"decision-support",className:"tab-content",role:"tabpanel",children:[e.jsxDEV("h3",{children:"decision_support — Aide à la décision"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:92,columnNumber:17},this),e.jsxDEV("p",{className:"lead-text",children:"Le module de décision combine prévisions, logistique et données météo pour produire une recommandation actionnable avec un score de confiance."},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:93,columnNumber:17},this),e.jsxDEV("div",{className:"api-table-wrapper",children:e.jsxDEV("table",{className:"api-table",children:[e.jsxDEV("thead",{children:e.jsxDEV("tr",{children:[e.jsxDEV("th",{children:"Méthode"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:101,columnNumber:25},this),e.jsxDEV("th",{children:"Paramètres"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:101,columnNumber:41},this),e.jsxDEV("th",{children:"Retour"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:101,columnNumber:60},this),e.jsxDEV("th",{children:"Description"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:101,columnNumber:75},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:100,columnNumber:23},this)},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:99,columnNumber:21},this),e.jsxDEV("tbody",{children:[["arbitrage_decision()","crop, origine, destination, qty_tons","dict","Recommandation vendre/ne pas transporter avec gain net"],["storage_decision()","crop, market, qty_tons, months","dict","Stockage vs vente immédiate"],["portfolio_decision()","crops, origin, dest","list[dict]","Arbitrage multi-cultures trié par gain"],["confidence_score()","crop, market","float 0–1","Score composite qualité historique + météo"]].map(([a,t,o,c])=>e.jsxDEV("tr",{children:[e.jsxDEV("td",{children:e.jsxDEV("code",{children:a},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:111,columnNumber:41},this)},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:111,columnNumber:37},this),e.jsxDEV("td",{children:t},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:111,columnNumber:62},this),e.jsxDEV("td",{children:e.jsxDEV("code",{children:o},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:111,columnNumber:78},this)},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:111,columnNumber:74},this),e.jsxDEV("td",{children:c},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:111,columnNumber:99},this)]},a,!0,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:111,columnNumber:25},this))},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:104,columnNumber:21},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:98,columnNumber:19},this)},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:97,columnNumber:17},this),e.jsxDEV(i,{code:`from kadi.market import Market
from kadi.weather import WeatherSession

# Initialisation avec intégration météo
session = WeatherSession(latitude=9.33, longitude=2.63, name="Parakou")
marche  = Market(latitude=9.30, longitude=2.08,
                 location="Parakou", weather_session=session)

# Arbitrage spatial : Parakou → Cotonou pour 10 t de maïs
decision = marche.decision_support.arbitrage_decision(
    crop="maize",
    origine="Parakou",
    destination="Cotonou",
    qty_tons=10.0,
)

print(decision["recommandation"])        # VENDRE — Le transfert est rentable.
print(f"Gain net : {decision['gain_net_xof']:,} XOF ({decision['gain_net_percent']}%)")
print(f"Confiance : {decision['confidence_score']:.0%}")
# → Gain net : 185 000 XOF (8.2%)
# → Confiance : 74%

# Comparaison de 3 cultures
portfolio = marche.decision_support.portfolio_decision(
    crops=["maize", "cowpea", "yam"],
    origin="Parakou",
    dest="Cotonou",
)
for item in portfolio:
    print(f"{item['crop']:10} → gain : {item['gain_net_xof']:>8,} XOF | {item['recommandation']}")`,language:"python",title:"Arbitrage spatial + portfolio multi-cultures",output:`{
  "recommandation": "VENDRE — Le transfert est rentable.",
  "confidence_score": 0.74,
  "gain_net_xof": 185000,
  "gain_net_percent": 8.2,
  "details": {
    "prix_origine_xof_kg": 225,
    "prix_destination_xof_kg": 310,
    "cout_transfert_total_xof": 665000,
    "distance_km": 418,
    "ajustement_pluie": "Coefficient logistique dégradé de +12%"
  }
}`},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:116,columnNumber:17},this),e.jsxDEV("h3",{children:"Décision de stockage stratégique"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:165,columnNumber:17},this),e.jsxDEV(i,{code:`# Stocker 5 tonnes de niébé à Parakou pendant 2 mois ?
storage = marche.decision_support.storage_decision(
    crop="cowpea",
    market="Parakou",
    qty_tons=5.0,
    months=2,
)

print(storage["recommandation"])
# → STOCKER — La hausse anticipée couvre les coûts.
print(f"Prix actuel   : {storage['details']['prix_actuel_xof_kg']} XOF/kg")
print(f"Prix prévu +2m: {storage['details']['prix_prevu_xof_kg']} XOF/kg")
print(f"Gain brut     : {storage['details']['gain_brut_xof']:,} XOF")
print(f"Coût stockage : {storage['details']['cout_stockage_xof']:,} XOF")
print(f"Gain net      : {storage['details']['gain_net_xof']:,} XOF")`,language:"python",output:`{
  "recommandation": "STOCKER — La hausse anticipée couvre les coûts.",
  "confidence_score": 0.68,
  "gain_net_xof": 142500,
  "details": {
    "prix_actuel_xof_kg": 450,
    "prix_prevu_xof_kg": 520,
    "gain_brut_xof": 350000,
    "cout_stockage_xof": 207500,
    "duree_mois": 2
  }
}`},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:166,columnNumber:17},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:91,columnNumber:15},this),r==="forecasting"&&e.jsxDEV("div",{id:"forecasting",className:"tab-content",role:"tabpanel",children:[e.jsxDEV("h3",{children:"forecasting — Prévision de prix"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:202,columnNumber:17},this),e.jsxDEV("p",{className:"lead-text",children:"Régression harmonique de Fourier sur historique WFP. Retourne le prix prévu avec intervalles de confiance à 90%."},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:203,columnNumber:17},this),e.jsxDEV("div",{className:"api-table-wrapper",children:e.jsxDEV("table",{className:"api-table",children:[e.jsxDEV("thead",{children:e.jsxDEV("tr",{children:[e.jsxDEV("th",{children:"Paramètre"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:209,columnNumber:32},this),e.jsxDEV("th",{children:"Type"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:209,columnNumber:50},this),e.jsxDEV("th",{children:"Défaut"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:209,columnNumber:63},this),e.jsxDEV("th",{children:"Description"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:209,columnNumber:78},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:209,columnNumber:28},this)},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:209,columnNumber:21},this),e.jsxDEV("tbody",{children:[["crop","str","requis",'Code FAO de la culture (ex: "maize")'],["market","str","requis",'Nom du marché (ex: "Parakou")'],["days_ahead","int","30","Horizon de prévision en jours (max 90)"]].map(([a,t,o,c])=>e.jsxDEV("tr",{children:[e.jsxDEV("td",{children:e.jsxDEV("code",{children:a},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:216,columnNumber:41},this)},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:216,columnNumber:37},this),e.jsxDEV("td",{children:e.jsxDEV("code",{children:t},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:216,columnNumber:66},this)},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:216,columnNumber:62},this),e.jsxDEV("td",{children:e.jsxDEV("code",{children:o},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:216,columnNumber:91},this)},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:216,columnNumber:87},this),e.jsxDEV("td",{children:c},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:216,columnNumber:112},this)]},a,!0,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:216,columnNumber:25},this))},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:210,columnNumber:21},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:208,columnNumber:19},this)},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:207,columnNumber:17},this),e.jsxDEV(i,{code:`# Prévision de prix à 30 jours pour le maïs à Parakou
prevision = marche.forecasting.predict_price(
    crop="maize",
    market="Parakou",
    days_ahead=30,
)

print(f"Prix prévu     : {prevision['predicted_price_xof_kg']} XOF/kg")
print(f"Intervalle 90% : [{prevision['low_90_xof_kg']} – {prevision['high_90_xof_kg']}] XOF/kg")
print(f"RMSE modèle    : {prevision['rmse']} XOF/kg")
print(f"Qualité données: {prevision['data_quality']}")

# Tendance saisonnière
pattern = marche.forecasting.get_seasonal_pattern("maize", "Parakou")
print(f"Mois de pic    : {pattern['month_peak_name']}")  # Juin (soudure)
print(f"Mois de creux  : {pattern['month_trough_name']}") # Octobre (post-récolte)`,language:"python",output:`{
  "predicted_price_xof_kg": 328,
  "low_90_xof_kg": 291,
  "high_90_xof_kg": 365,
  "rmse": 18.4,
  "data_quality": "bonne (45 observations)",
  "model": "Fourier regression (k=3)",
  "horizon_days": 30
}`},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:221,columnNumber:17},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:201,columnNumber:15},this),r==="logistics"&&e.jsxDEV("div",{id:"logistics",className:"tab-content",role:"tabpanel",children:[e.jsxDEV("h3",{children:"logistics — Coûts de transport réels"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:255,columnNumber:17},this),e.jsxDEV("p",{className:"lead-text",children:"Géocodage des marchés via Nominatim/OSM, routage réel via OSRM, modèle de coût paramétrable avec intégration météo."},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:256,columnNumber:17},this),e.jsxDEV(i,{code:`# Calcul de coût de transfert Parakou → Cotonou (10 t maïs)
cout = marche.logistics.calculate_transfer_cost(
    origin="Parakou",
    destination="Cotonou",
    qty_tons=10.0,
    crop="maize",
)

print(f"Distance route : {cout['distance_km']} km")
print(f"Durée estimée  : {cout['duree_h']:.1f} h")
print(f"Coût total     : {cout['cout_total_xof']:,} XOF")
print(f"  - Carburant  : {cout['details']['cout_carburant_xof']:,} XOF")
print(f"  - Info marché: {cout['details']['cout_info_xof']:,} XOF")
print(f"  - Pertes qual: {cout['details']['perte_qualite_xof']:,} XOF")
print(f"  - Coeff route: γ = {cout['details']['gamma_route']}")
print(f"Impact pluie   : {cout['details']['ajustement_pluie']}")`,language:"python",output:`{
  "distance_km": 418,
  "duree_h": 5.8,
  "cout_total_xof": 665000,
  "details": {
    "cout_carburant_xof": 486000,
    "cout_info_xof": 25000,
    "perte_qualite_xof": 154000,
    "gamma_route": 1.12,
    "ajustement_pluie": true
  }
}`},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:260,columnNumber:17},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:254,columnNumber:15},this),r==="pricing"&&e.jsxDEV("div",{id:"pricing",className:"tab-content",role:"tabpanel",children:[e.jsxDEV("h3",{children:"pricing — Normalisation et anomalies"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:297,columnNumber:17},this),e.jsxDEV(i,{code:`import pandas as pd
from kadi.market import Market

marche = Market(latitude=9.30, longitude=2.08, location="Parakou")

# Récupération des prix bruts
df = marche.data_ingestion.get_market_prices(crop="maize",
                                              market="Parakou",
                                              weeks_back=52)

# Conversion en XOF/kg et détection des anomalies
df_norm = marche.pricing.normalize_prices(df)
df_clean = marche.pricing.detect_anomalies(df_norm, method="zscore")
df_final = marche.pricing.interpolate_missing(df_clean, method="linear")

print(f"Points retenus : {len(df_final)} / {len(df)}")
print(df_final[['date', 'price_xof_kg', 'is_anomaly']].tail(5))`,language:"python"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:298,columnNumber:17},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:296,columnNumber:15},this),r==="ingestion"&&e.jsxDEV("div",{id:"data-ingestion",className:"tab-content",role:"tabpanel",children:[e.jsxDEV("h3",{children:"data_ingestion — Client WFP DataBridges"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:324,columnNumber:17},this),e.jsxDEV("p",{className:"lead-text",children:"Récupère les prix via l'API WFP DataBridges. Stocke en cache local (SQLite) avec invalidation automatique à 24h."},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:325,columnNumber:17},this),e.jsxDEV(i,{code:`from kadi.market import Market

marche = Market(latitude=9.30, longitude=2.08, location="Parakou")

# Lister les cultures disponibles
cultures = marche.data_ingestion.get_available_crops()
print("Cultures disponibles :", cultures)
# → ['maize', 'cowpea', 'yam', 'cassava', 'sorghum', 'millet', ...]

# Récupération sur 1 an (avec fallback local si API inaccessible)
df = marche.data_ingestion.get_market_prices(
    crop="yam",
    market="Parakou",
    weeks_back=52,
)
print(df.dtypes)
print(df.describe())`,language:"python"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:329,columnNumber:17},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:323,columnNumber:15},this),r==="backtesting"&&e.jsxDEV("div",{id:"backtesting",className:"tab-content",role:"tabpanel",children:[e.jsxDEV("h3",{children:"backtesting — Évaluation des prévisions"},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:355,columnNumber:17},this),e.jsxDEV(i,{code:`# Backtesting du modèle de prévision sur 24 fenêtres glissantes
rapport = marche.backtesting.run_price_forecast_backtest(
    crop="maize",
    market="Parakou",
    n_windows=24,
)

print(f"MAE   : {rapport['mae']} XOF/kg")
print(f"RMSE  : {rapport['rmse']} XOF/kg")
print(f"MAPE  : {rapport['mape_pct']}%")
print(f"Dir.  : {rapport['directional_accuracy_pct']}% (hausse/baisse correcte)")
print(f"Meilleure période : {rapport['best_window']['period']}")`,language:"python",output:`{
  "mae": 14.3,
  "rmse": 18.7,
  "mape_pct": 6.2,
  "directional_accuracy_pct": 71.4,
  "best_window": {
    "period": "2025-04 → 2025-09",
    "mae": 9.1,
    "note": "Saison post-récolte, prix stables"
  },
  "worst_window": {
    "period": "2024-06 → 2024-08",
    "mae": 22.8,
    "note": "Période de soudure, forte volatilité"
  }
}`},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:356,columnNumber:17},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:354,columnNumber:15},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:72,columnNumber:11},this)},void 0,!1,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:71,columnNumber:9},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:36,columnNumber:7},this)]},void 0,!0,{fileName:"/workspaces/default/code/src/pages/Market.jsx",lineNumber:27,columnNumber:5},this)}export{k as default};

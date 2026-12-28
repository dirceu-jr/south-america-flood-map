/* Lightweight zero-dependency i18n (pt-BR default + South American es + en) for South America Live Flood Map */

const I18N_STORAGE_KEY = "south-america-flood-map-lang";

const TRANSLATIONS = {
  "pt-BR": {
    "meta.title": "Mapa de Áreas Inundadas da América do Sul",
    "brand.title": "Mapa de Áreas Inundadas",
    "brand.homeAria": "Mapa de Áreas Inundadas — Visão geral",

    "kpi.groupAria": "Filtrar bacias por situação de cheia ao vivo",
    "kpi.flood": "Inundação",
    "kpi.floodTitle": "Bacias com vazão igual ou acima da calha cheia (TR ≥ 2 anos) ou cota ≥ 1,4× profundidade de calha",
    "kpi.forecast": "Previsão 7d",
    "kpi.forecastTitle": "Bacias com previsão GloFAS de inundação ou cheia severa em algum dos próximos 7 dias",
    "kpi.attention": "Vazão Alta",
    "kpi.attentionTitle": "Bacias acima do percentil 90% histórico (P90, top 10% das vazões) e abaixo da calha cheia",
    "kpi.live": "Ao Vivo",
    "kpi.liveTitle": "Bacias com telemetria ANA ativa nas últimas 48h (ou com previsão válida ao selecionar +1d…+7d)",
    "kpi.forecasted": "Previstas",
    "kpi.all": "Todas",
    "kpi.allTitle": "Exibir todas as 897 bacias hidrográficas CAMELS-BR (incluindo estações sem telemetria ativa)",

    "topbar.loadingSnapshot": "Carregando dados da ANA…",
    "topbar.errorSnapshot": "Erro ao carregar dados",
    "topbar.snapshotMeta": "ANA · {date}",
    "topbar.snapshotStale": "ANA · {date} · Desatualizado ({rel})",
    "topbar.staleTitle": "Última coleta da ANA: {full} ({rel}) — acima de 90 min (possível instabilidade na API ANA).",
    "topbar.freshTitle": "Última coleta da ANA: {full} ({rel}). Atualização automática a cada 5 min.",
    "topbar.justNow": "agora",
    "rel.minAgo": "há {m} min",
    "rel.hourAgo": "há {h}h",
    "rel.hourMinAgo": "há {h}h{m}min",
    "rel.dayAgo": "há {d}d",
    "rel.dayHourAgo": "há {d}d {h}h",
    "topbar.info": "Info",
    "topbar.infoAria": "Sobre os dados e metodologia",
    "topbar.criteria": "Critérios",
    "topbar.criteriaAria": "Critérios de classificação hidrológica",
    "topbar.githubAria": "Abrir repositório do projeto no GitHub",
    "topbar.langAria": "Selecionar idioma",

    "sidebar.aria": "Navegador de bacias e estações",
    "sidebar.searchLabel": "Buscar rio, município, UF ou código da estação ANA",
    "sidebar.searchPlaceholder": "Buscar rio, cidade, UF ou código ANA…",
    "sidebar.loadingBasins": "Carregando bacias…",
    "sidebar.overview": "Visão geral",
    "sidebar.listAria": "Bacias ordenadas por severidade de cheia",
    "sidebar.countOne": "1 bacia",
    "sidebar.countMany": "{n} bacias",
    "sidebar.bfShort": "{pct}% calha",
    "sidebar.qMedianPrefix": "Mediana {q} m³/s",
    "sidebar.forecastFlood": "↗ Cheia 7d",

    "severity.severe": "Cheia Severa",
    "severity.flood": "Inundação",
    "severity.attention": "Atenção",
    "severity.normal": "Normal",
    "severity.offline": "Sem Telemetria",

    "rp.normal": "Normal",
    "rp.highFlow": "Vazão alta",
    "rp.flood2_5": "Cheia 2–5 anos",
    "rp.flood5_10": "Cheia 5–10 anos",
    "rp.flood10plus": "Cheia ≥ 10 anos",
    "rp.highStage": "Cota elevada",
    "rp.elevatedStage": "Cota em atenção",
    "rp.noTelemetry": "Sem telemetria",

    "map.title": "Inundação Estimada",
    "map.selectPrompt": "Selecione uma bacia para visualizar a inundação estimada",
    "map.loadError": "Não foi possível carregar o relevo desta bacia.",
    "map.areaBadge": "{area} km² de bacia",
    "map.basemapAria": "Estilo do mapa base",
    "map.basemap.light": "Claro",
    "map.basemap.terrain": "Relevo",
    "map.basemap.satellite": "Satélite",
    "map.regionAria": "Mapa interativo mostrando bacias hidrográficas e áreas inundadas",
    "map.loadingDefault": "Calculando relevo e área inundada…",
    "map.loadingInitial": "Carregando bacias e telemetria ANA ao vivo…",
    "map.loadingBasin": "Carregando relevo e calculando inundação…",
    "map.toggle.terrain": "Terreno",
    "map.toggle.streams": "Drenagem",
    "map.toggle.transect": "Corte A–A′",
    "map.fitBasin": "Enquadrar Bacia",
    "map.legendAria": "Legenda do mapa",
    "map.legend.water": "Área potencialmente alagável (estimativa)",
    "map.estimateBadge": "Estimativa topográfica (HAND)",
    "map.estimateSub": "Não indica área efetivamente inundada",
    "map.estimateNoteTitle": "Área azul estimada pelo relevo (modelo HAND) para o nível d'água considerado. Não representa áreas efetivamente inundadas em campo nem modela diques, drenagem urbana ou remanso. Clique para ver as limitações metodológicas.",
    "map.estimateNoteWithPx": "Estimativa topográfica (HAND) · grade efetiva desta bacia: ~{px} m/pixel (fonte MDS ~30 m). Não indica área efetivamente inundada nem modela diques, drenagem urbana ou remanso. Clique para ver as limitações metodológicas.",
    "map.legend.terrain": "Planície de inundação e relevo",
    "map.legend.gaugeDefault": "Estação ANA / Calha cheia",
    "map.legend.gaugeBankfull": "Estação ANA / Calha cheia ({m} m)",
    "map.legend.overviewHint": "Clique em uma bacia para explorar a inundação estimada",
    "map.legend.hint": "Arraste <strong>A</strong> ou <strong>A′</strong> no mapa para cortar qualquer vale",
    "map.gaugeTooltip": "<strong>Estação ANA {id}</strong><br>{name}",
    "map.noDischarge": "Sem vazão",
    "map.cotaLabel": "Cota {m} m",
    "map.forecastTooltip": "Previsão · {date} (+{n}d)",

    "playback.aria": "Reproduzir previsão de cheias para os próximos 7 dias",
    "playback.playAria": "Reproduzir previsão de 7 dias",
    "playback.pauseAria": "Pausar previsão de 7 dias",
    "playback.today": "Hoje",
    "playback.forecastLabel": "Previsão",

    "inspector.aria": "Análise hidrológica da bacia selecionada",
    "inspector.closeAria": "Fechar painel da bacia e voltar à visão geral",
    "inspector.closeTitle": "Fechar painel da bacia",

    "cs.title": "Perfil Transversal do Vale (A–A′)",
    "cs.dragHint": "Arraste os pontos A / A′ no mapa para reposicionar",
    "cs.emptyPrompt": "Selecione uma bacia no mapa ou na lista para visualizar o perfil e a inundação",
    "cs.meta": "Extensão {km} km{custom}",
    "cs.customSuffix": " · Corte A–A′ personalizado",
    "cs.unit": "Altura acima do rio (m)",
    "cs.fullRelief": "Relevo Total",
    "cs.svgTitle": "Perfil transversal do vale ao longo do corte A até A-linha",
    "cs.svgDesc": "Perfil do vale ao longo de {km} km com calha cheia em {bf} m e nível d'água em {wl} m.",
    "cs.bankfullLine": "Calha cheia {m} m",
    "cs.simCallout": "sim {m} m",
    "cs.cotaCallout": "cota {cota} m (+{wl} m do leito)",
    "cs.handCallout": "+{wl} m do leito",
    "cs.tipTerrain": "Terreno",
    "cs.tipWaterDepth": "Lâmina estimada",
    "cs.tipDry": "Seco",
    "cs.tipAboveWater": "+{m} m acima da água",

    "sim.label": "Nível acima do leito:",
    "sim.sliderAria": "Simular nível d'água em metros acima do canal do rio",
    "sim.resetLive": "Voltar ao valor ao vivo",
    "sim.previewPeak": "Pico 7d (~{m} m)",
    "sim.modeLive": "Estimativa (ANA)",
    "sim.modeSim": "Simulado",
    "sim.modeForecast": "Previsão 7d",
    "sim.modeBaseline": "Referência",
    "sim.floodedArea": "Área Estimada",
    "sim.pctOfBasin": "{pct}% da bacia",
    "sim.overbankDepth": "Lâmina Fora da Calha",
    "sim.bankfullSub": "Calha cheia {m} m",
    "sim.liveDischarge": "Vazão ao Vivo",
    "sim.pctBankfullQ": "{pct}% da vazão de calha cheia",
    "sim.medianFallback": "Mediana histórica (sem telemetria)",
    "sim.cotaRain": "Cota / Chuva (24h)",
    "sim.rainSub": "Chuva 24h: {mm} mm",
    "sim.offlineSub": "Estação convencional / sem telemetria",
    "sim.popAtRisk": "População Estimada em Risco",
    "sim.popValue": "~{n} habitantes",
    "sim.popSubHand": "{pct}% de {total} habitantes · Estimativa",
    "sim.popSubDensity": "{pct}% de {total} habitantes · Estimativa",
    "sim.popUnavailable": "Dados populacionais indisponíveis",

    "hydro.title": "Telemetria ANA (48h) e Histórico",
    "hydro.subtitleDefault": "Cota, vazão e períodos de retorno históricos",
    "hydro.emptyPrompt": "Selecione uma bacia para ver a série telemétrica ANA (48h) e os limiares históricos",
    "hydro.subtitleLive": "Última leitura ANA: {ts} ({rel}) · {n} amostras em 48h",
    "hydro.subtitleOffline": "Estação sem transmissão telemétrica ativa; exibindo estatísticas históricas",
    "hydro.subtitleOfflineForecast": "Previsão modelada (7d) · sem estação telemétrica ativa",
    "hydro.noLiveSeries": "Sem leituras telemétricas nas últimas 48h para a estação {id}. Use o controle acima para simular a cheia.",
    "hydro.yDischarge": "Vazão (m³/s) + Barras de chuva",
    "hydro.yDischargeForecast": "Vazão (m³/s) · 48h ANA + Previsão 7d",
    "hydro.yForecastOnly": "Vazão prevista (m³/s) · 7 dias",
    "hydro.yStage": "Cota (m) + Barras de chuva",
    "hydro.nowTick": "Agora",
    "hydro.peakToday": "Pico hoje ({date})",
    "hydro.peakTomorrow": "Pico amanhã ({date})",
    "hydro.peakInDays": "Pico em {n}d ({date})",
    "hydro.peakTitle": "Pico previsto de {q} m³/s em {date}",
    "hydro.bankfullQ": "Calha cheia {q} m³/s",
    "hydro.contextTitle": "Histórico de Vazões",
    "hydro.criteriaAria": "Ver critérios e limiares de classificação hidrológica",
    "hydro.years": "{min}–{max} ({n} anos)",
    "hydro.q50": "Mediana Histórica",
    "hydro.q50Tip": "P50 (mediana): vazão igualada ou superada em 50% dos dias da série histórica.",
    "hydro.q90": "Vazão Alta",
    "hydro.q90Tip": "P90 (percentil 90% / permanência Q10%): vazão igualada ou superada em apenas 10% dos dias históricos. Limiar da classe Vazão Alta.",
    "hydro.qbf": "Calha Cheia (~2a)",
    "hydro.qbfTip": "Limiar de transbordamento (Inundação): max(P95, 0,85 × Q_TR2), onde Q_TR2 é a cheia de 2 anos (Gumbel Tipo I).",
    "hydro.q10": "Cheia 10 anos",
    "hydro.q10Tip": "Q_TR10: vazão de período de retorno de 10 anos estimada por Gumbel Tipo I sobre máximas anuais. Limiar da classe Cheia Severa.",
    "hydro.sevTipDischarge": "Classificação por vazão observada ({q} m³/s) frente à série histórica ({years}): P90 = {q90}, Calha cheia = {qbf}, TR 10a = {q10} m³/s. Clique em ? para detalhes.",
    "hydro.sevTipStage": "Classificação por fallback de cota ({cota} m, estação sem vazão reportada) frente à profundidade de referência d_bf = {dbf} m (Atenção ≥ {dbf} m; Inundação ≥ {dbf14} m).",
    "hydro.sevTipOffline": "Estação sem telemetria ANA ativa nas últimas 48h.",
    "hydro.tipDischarge": "Vazão",
    "hydro.tipStage": "Cota",
    "hydro.tipRain": "Chuva (1h)",
    "hydro.tipForecastHead": "Previsão · {date}",
    "hydro.tipExpected": "Esperada",
    "hydro.tipRange": "Faixa",
    "hydro.tipAnchored": "Ajustada à ANA",
    "hydro.tipModeled": "Modelada",

    "facts.code": "Código ANA",
    "facts.codeLinkTitle": "Abrir estação {id} no portal HidroWeb da ANA (nova aba)",
    "facts.river": "Rio",
    "facts.location": "Localização",
    "facts.operator": "Operadora",
    "facts.elev": "Alt. Estação",
    "facts.slope": "Decliv. Média",
    "facts.population": "População da Bacia",

    "info.title": "Sobre os Dados e Metodologia",
    "info.github": "Código-fonte no GitHub",
    "info.close": "Fechar",
    "info.closeAria": "Fechar janela de informações",
    "info.criteriaCloseAria": "Fechar critérios de classificação",
    "info.classTitle": "Critérios de Classificação Hidrológica",
    "info.classColClass": "Classe",
    "info.classColQ": "Critério por Vazão (Q)",
    "info.classColStage": "Fallback (somente Cota)",
    "info.classRuleNormalQ": "Q &lt; P90",
    "info.classRuleAttnQ": "P90 &le; Q &lt; Q<sub>calha</sub>",
    "info.classRuleFloodQ": "Q<sub>calha</sub> &le; Q &lt; Q<sub>TR10</sub>",
    "info.classRuleSevereQ": "Q &ge; Q<sub>TR10</sub>",
    "info.classRuleNormalS": "cota &lt; d<sub>bf</sub>",
    "info.classRuleAttnS": "d<sub>bf</sub> &le; cota &lt; 1,4 &times; d<sub>bf</sub>",
    "info.classRuleFloodS": "cota &ge; 1,4 &times; d<sub>bf</sub>",
    "info.classNotePercentiles": "<strong>Percentis históricos (P50, P90, P95):</strong> calculados sobre a série diária histórica da estação no CAMELS-BR. <em>Nota:</em> <code>P90</code> representa o <strong>percentil estatístico de 90%</strong> (vazão igualada ou superada em apenas 10% do tempo, equivalente à <code>Q10%</code> na curva de permanência) — não confundir com a vazão de estiagem <code>Q90%</code> de permanência.",
    "info.classNoteReturn": "<strong>Calha cheia e períodos de retorno (TR 2, 5 e 10 anos):</strong> estimados pelo ajuste da distribuição <strong>Gumbel Tipo I</strong> (método dos momentos) às máximas anuais em anos com &ge; 200 dias válidos, definindo <code>Q<sub>calha</sub> = max(P95, 0,85 &times; Q<sub>TR2</sub>)</code>.",
    "info.classNoteDepth": "<strong>Profundidade de referência (d<sub>bf</sub>) e lâmina HAND:</strong> quando não há vazão reportada, aplica-se o fallback por cota usando geometria hidráulica regional <code>d<sub>bf</sub> = clip(0,65 &middot; A<sup>0,22</sup>, 1,2, 8,0) m</code>. Para a mancha HAND, o nível é escalonado por <code>d = d<sub>bf</sub> &middot; (Q / Q<sub>calha</sub>)<sup>0,40</sup></code>.",
    "info.classNoteForecast": "<strong>Previsão de 7 dias (GloFAS):</strong> usa os mesmos limiares de vazão acima, ancorada à vazão observada da ANA (quando dentro da razão de 0,04&times;–25&times;) e omitida sem ancoragem em bacias &lt; 500 km&sup2;.",
    "info.sourcesTitle": "Fontes de Dados",
    "info.camelsTitle": "Bacias e Referências Históricas (CAMELS-BR v1.2)",
    "info.camelsDesc": "897 bacias brasileiras com séries diárias históricas usadas para calcular percentis estatísticos (P50, P90, P95) e cheias de 2, 5 e 10 anos (CC BY 4.0).",
    "info.anaTitle": "Telemetria em Tempo Real (ANA HidroWebService)",
    "info.anaDesc": "Leituras de cota, vazão e chuva das últimas 48 h coletadas a cada 30 minutos; todos os horários em Brasília (BRT).",
    "info.handTitle": "Relevo e Modelo Topográfico (HAND / AWS Terrarium)",
    "info.handDesc": "Elevação SRTM/Terrarium (~30 m) processada com drenagem D8 e HAND (Height Above Nearest Drainage) para estimar áreas potencialmente alagáveis e o perfil do vale (A–A′).",
    "info.popTitle": "População Potencialmente Exposta (WorldPop 2025)",
    "info.popDesc": "Grade demográfica restrita de ~1 km combinada ao HAND para estimar moradores na área alagável (CC BY 4.0).",
    "info.forecastTitle": "Previsão Hidrológica 7 Dias (Open-Meteo / GloFAS v4)",
    "info.forecastDesc": "Previsão diária por conjunto (faixa mín.–máx.) atualizada diariamente e ancorada à vazão observada da ANA quando disponível (CC BY 4.0).",
    "info.limTitle": "Limitações Metodológicas e Precisão",
    "info.limDem": "<strong>Relevo (MDS e resolução adaptativa):</strong> a base ~30 m é um <em>Modelo Digital de Superfície</em> (dossel florestal e edificações elevam artificialmente o terreno) reamostrada para até <code>220&times;220</code> células por bacia — variando de ~30 m em pequenas bacias a centenas de metros nas maiores.",
    "info.limHand": "<strong>Modelo HAND:</strong> assume lâmina uniforme em estado estacionário (sem propagação hidrodinâmica) e não modela diques, drenagem urbana, reservatórios, remanso (<em>backwater</em>) ou marés.",
    "info.limPop": "<strong>População:</strong> assume distribuição uniforme dentro de cada célula de 1 km, sem distinguir pavimentos elevados ou obras de proteção local.",
    "info.limTelemetry": "<strong>Telemetria e Previsão:</strong> leituras em tempo real da ANA estão sujeitas a falhas de sensor, curva-chave desatualizada e revisão posterior; o GloFAS (<code>0,05&deg;</code>, ~5 km) apresenta incerteza crescente até +7d e menor destreza em rios regulados ou bacias &lt; 500 km&sup2;.",
    "info.disclaimer": "Aviso: ferramenta exploratória e informativa. As manchas e níveis exibidos são estimativas topográficas e hidrológicas — não representam áreas efetivamente inundadas em campo nem substituem alertas oficiais da Defesa Civil, CEMADEN, ANA ou Serviço Geológico do Brasil (SGB).",
    "info.criteriaDisclaimer": "Aviso: os limiares acima são critérios estatísticos padronizados com base em séries históricas e não substituem cotas locais oficiais de atenção, alerta ou inundação da Defesa Civil, CEMADEN, ANA ou Serviço Geológico do Brasil (SGB).",
  },

  es: {
    "meta.title": "Mapa de Áreas Inundables de Sudamérica",
    "brand.title": "Mapa de Áreas Inundables",
    "brand.homeAria": "Mapa de Áreas Inundables — Vista general",

    "kpi.groupAria": "Filtrar cuencas por situación hidrológica en vivo",
    "kpi.flood": "Inundación",
    "kpi.floodTitle": "Cuencas con caudal igual o superior a cauce lleno (TR ≥ 2 años) o nivel ≥ 1,4× profundidad de cauce",
    "kpi.forecast": "Pronóstico 7d",
    "kpi.forecastTitle": "Cuencas con pronóstico GloFAS de inundación o crecida severa en alguno de los próximos 7 días",
    "kpi.attention": "Caudal Alto",
    "kpi.attentionTitle": "Cuencas por encima del percentil 90% histórico (P90, top 10% de los caudales) y por debajo de cauce lleno",
    "kpi.live": "En Vivo",
    "kpi.liveTitle": "Cuencas con telemetría ANA activa en las últimas 48h (o con pronóstico válido al seleccionar +1d…+7d)",
    "kpi.forecasted": "Pronosticadas",
    "kpi.all": "Todas",
    "kpi.allTitle": "Mostrar las 897 cuencas hidrográficas CAMELS-BR (incluyendo estaciones sin telemetría activa)",

    "topbar.loadingSnapshot": "Cargando datos de la ANA…",
    "topbar.errorSnapshot": "Error al cargar datos",
    "topbar.snapshotMeta": "ANA · {date}",
    "topbar.snapshotStale": "ANA · {date} · Desactualizado ({rel})",
    "topbar.staleTitle": "Última captura de la ANA: {full} ({rel}) — más de 90 min (posible inestabilidad en la API ANA).",
    "topbar.freshTitle": "Última captura de la ANA: {full} ({rel}). Actualización automática cada 5 min.",
    "topbar.justNow": "ahora",
    "rel.minAgo": "hace {m} min",
    "rel.hourAgo": "hace {h}h",
    "rel.hourMinAgo": "hace {h}h{m}min",
    "rel.dayAgo": "hace {d}d",
    "rel.dayHourAgo": "hace {d}d {h}h",
    "topbar.info": "Info",
    "topbar.infoAria": "Sobre los datos y la metodología",
    "topbar.criteria": "Criterios",
    "topbar.criteriaAria": "Criterios de clasificación hidrológica",
    "topbar.githubAria": "Abrir repositorio del proyecto en GitHub",
    "topbar.langAria": "Seleccionar idioma",

    "sidebar.aria": "Navegador de cuencas y estaciones",
    "sidebar.searchLabel": "Buscar río, ciudad, estado (UF) o código de estación ANA",
    "sidebar.searchPlaceholder": "Buscar río, ciudad, UF o código ANA…",
    "sidebar.loadingBasins": "Cargando cuencas…",
    "sidebar.overview": "Vista general",
    "sidebar.listAria": "Cuencas ordenadas por severidad de crecida",
    "sidebar.countOne": "1 cuenca",
    "sidebar.countMany": "{n} cuencas",
    "sidebar.bfShort": "{pct}% cauce",
    "sidebar.qMedianPrefix": "Mediana {q} m³/s",
    "sidebar.forecastFlood": "↗ Crecida 7d",

    "severity.severe": "Crecida Severa",
    "severity.flood": "Inundación",
    "severity.attention": "Atención",
    "severity.normal": "Normal",
    "severity.offline": "Sin Telemetría",

    "rp.normal": "Normal",
    "rp.highFlow": "Caudal alto",
    "rp.flood2_5": "Crecida 2–5 años",
    "rp.flood5_10": "Crecida 5–10 años",
    "rp.flood10plus": "Crecida ≥ 10 años",
    "rp.highStage": "Nivel elevado",
    "rp.elevatedStage": "Nivel en atención",
    "rp.noTelemetry": "Sin telemetría",

    "map.title": "Inundación Estimada",
    "map.selectPrompt": "Seleccione una cuenca para visualizar la inundación estimada",
    "map.loadError": "No se pudo cargar el relieve de esta cuenca.",
    "map.areaBadge": "{area} km² de cuenca",
    "map.basemapAria": "Estilo del mapa base",
    "map.basemap.light": "Claro",
    "map.basemap.terrain": "Relieve",
    "map.basemap.satellite": "Satélite",
    "map.regionAria": "Mapa interactivo con cuencas hidrográficas y áreas estimadas de inundación",
    "map.loadingDefault": "Calculando relieve y área estimada…",
    "map.loadingInitial": "Cargando cuencas y telemetría ANA en vivo…",
    "map.loadingBasin": "Cargando relieve y calculando inundación…",
    "map.toggle.terrain": "Terreno",
    "map.toggle.streams": "Drenaje",
    "map.toggle.transect": "Corte A–A′",
    "map.fitBasin": "Encuadrar Cuenca",
    "map.legendAria": "Leyenda del mapa",
    "map.legend.water": "Área potencialmente inundable (estimación)",
    "map.estimateBadge": "Estimación topográfica (HAND)",
    "map.estimateSub": "No indica área efectivamente inundada",
    "map.estimateNoteTitle": "Área azul estimada a partir del relieve (modelo HAND) para el nivel de agua considerado. No representa áreas efectivamente inundadas en terreno ni modela defensas, drenaje urbano o remanso. Haga clic para ver las limitaciones metodológicas.",
    "map.estimateNoteWithPx": "Estimación topográfica (HAND) · grilla efectiva de esta cuenca: ~{px} m/píxel (fuente MDS ~30 m). No indica área efectivamente inundada ni modela defensas, drenaje urbano o remanso. Haga clic para ver las limitaciones metodológicas.",
    "map.legend.terrain": "Planicie de inundación y relieve",
    "map.legend.gaugeDefault": "Estación ANA / Cauce lleno",
    "map.legend.gaugeBankfull": "Estación ANA / Cauce lleno ({m} m)",
    "map.legend.overviewHint": "Haga clic en una cuenca para explorar la inundación estimada",
    "map.legend.hint": "Arrastre <strong>A</strong> o <strong>A′</strong> en el mapa para cortar cualquier valle",
    "map.gaugeTooltip": "<strong>Estación ANA {id}</strong><br>{name}",
    "map.noDischarge": "Sin caudal",
    "map.cotaLabel": "Nivel {m} m",
    "map.forecastTooltip": "Pronóstico · {date} (+{n}d)",

    "playback.aria": "Reproducir pronóstico de crecidas para los próximos 7 días",
    "playback.playAria": "Reproducir pronóstico de 7 días",
    "playback.pauseAria": "Pausar pronóstico de 7 días",
    "playback.today": "Hoy",
    "playback.forecastLabel": "Pronóstico",

    "inspector.aria": "Análisis hidrológico de la cuenca seleccionada",
    "inspector.closeAria": "Cerrar panel de la cuenca y volver a la vista general",
    "inspector.closeTitle": "Cerrar panel de la cuenca",

    "cs.title": "Perfil Transversal del Valle (A–A′)",
    "cs.dragHint": "Arrastre los puntos A / A′ en el mapa para reposicionar",
    "cs.emptyPrompt": "Seleccione una cuenca en el mapa o en la lista para visualizar el perfil y la inundación",
    "cs.meta": "Extensión {km} km{custom}",
    "cs.customSuffix": " · Corte A–A′ personalizado",
    "cs.unit": "Altura sobre el río (m)",
    "cs.fullRelief": "Relieve Total",
    "cs.svgTitle": "Perfil transversal del valle a lo largo del corte A hasta A-prima",
    "cs.svgDesc": "Perfil del valle a lo largo de {km} km con cauce lleno en {bf} m y nivel de agua en {wl} m.",
    "cs.bankfullLine": "Cauce lleno {m} m",
    "cs.simCallout": "sim {m} m",
    "cs.cotaCallout": "nivel {cota} m (+{wl} m del lecho)",
    "cs.handCallout": "+{wl} m del lecho",
    "cs.tipTerrain": "Terreno",
    "cs.tipWaterDepth": "Lámina estimada",
    "cs.tipDry": "Seco",
    "cs.tipAboveWater": "+{m} m sobre el agua",

    "sim.label": "Nivel sobre el lecho:",
    "sim.sliderAria": "Simular nivel de agua en metros sobre el cauce del río",
    "sim.resetLive": "Volver al valor en vivo",
    "sim.previewPeak": "Pico 7d (~{m} m)",
    "sim.modeLive": "Estimación (ANA)",
    "sim.modeSim": "Simulado",
    "sim.modeForecast": "Pronóstico 7d",
    "sim.modeBaseline": "Referencia",
    "sim.floodedArea": "Área Estimada",
    "sim.pctOfBasin": "{pct}% de la cuenca",
    "sim.overbankDepth": "Lámina Fuera de Cauce",
    "sim.bankfullSub": "Cauce lleno {m} m",
    "sim.liveDischarge": "Caudal en Vivo",
    "sim.pctBankfullQ": "{pct}% del caudal de cauce lleno",
    "sim.medianFallback": "Mediana histórica (sin telemetría)",
    "sim.cotaRain": "Nivel / Lluvia (24h)",
    "sim.rainSub": "Lluvia 24h: {mm} mm",
    "sim.offlineSub": "Estación convencional / sin telemetría",
    "sim.popAtRisk": "Población Estimada en Riesgo",
    "sim.popValue": "~{n} habitantes",
    "sim.popSubHand": "{pct}% de {total} habitantes · Estimación",
    "sim.popSubDensity": "{pct}% de {total} habitantes · Estimación",
    "sim.popUnavailable": "Datos poblacionales no disponibles",

    "hydro.title": "Telemetría ANA (48h) e Histórico",
    "hydro.subtitleDefault": "Nivel, caudal y períodos de retorno históricos",
    "hydro.emptyPrompt": "Seleccione una cuenca para ver la serie telemétrica ANA (48h) y los umbrales históricos",
    "hydro.subtitleLive": "Última lectura ANA: {ts} ({rel}) · {n} registros en 48h",
    "hydro.subtitleOffline": "Estación sin transmisión telemétrica activa; mostrando estadísticas históricas",
    "hydro.subtitleOfflineForecast": "Pronóstico modelado (7d) · sin estación telemétrica activa",
    "hydro.noLiveSeries": "Sin lecturas telemétricas en las últimas 48h para la estación {id}. Use el control superior para simular la crecida.",
    "hydro.yDischarge": "Caudal (m³/s) + Barras de lluvia",
    "hydro.yDischargeForecast": "Caudal (m³/s) · 48h ANA + Pronóstico 7d",
    "hydro.yForecastOnly": "Caudal pronosticado (m³/s) · 7 días",
    "hydro.yStage": "Nivel (m) + Barras de lluvia",
    "hydro.nowTick": "Ahora",
    "hydro.peakToday": "Pico hoy ({date})",
    "hydro.peakTomorrow": "Pico mañana ({date})",
    "hydro.peakInDays": "Pico en {n}d ({date})",
    "hydro.peakTitle": "Pico pronosticado de {q} m³/s el {date}",
    "hydro.bankfullQ": "Cauce lleno {q} m³/s",
    "hydro.contextTitle": "Histórico de Caudales",
    "hydro.criteriaAria": "Ver criterios y umbrales de clasificación hidrológica",
    "hydro.years": "{min}–{max} ({n} años)",
    "hydro.q50": "Mediana Histórica",
    "hydro.q50Tip": "P50 (mediana): caudal igualado o superado en el 50% de los días de la serie histórica.",
    "hydro.q90": "Caudal Alto",
    "hydro.q90Tip": "P90 (percentil 90% / permanencia Q10%): caudal igualado o superado solo el 10% de los días históricos. Umbral de la clase Caudal Alto.",
    "hydro.qbf": "Cauce Lleno (~2a)",
    "hydro.qbfTip": "Umbral de desborde (Inundación): max(P95, 0,85 × Q_TR2), donde Q_TR2 es la crecida de 2 años (Gumbel Tipo I).",
    "hydro.q10": "Crecida 10 años",
    "hydro.q10Tip": "Q_TR10: caudal con período de retorno de 10 años estimado por Gumbel Tipo I sobre máximos anuales. Umbral de la clase Crecida Severa.",
    "hydro.sevTipDischarge": "Clasificación según caudal observado ({q} m³/s) frente a la serie histórica ({years}): P90 = {q90}, Cauce lleno = {qbf}, TR 10a = {q10} m³/s. Haga clic en ? para ver detalles.",
    "hydro.sevTipStage": "Clasificación por respaldo de nivel ({cota} m, estación sin caudal reportado) frente a la profundidad de referencia d_bf = {dbf} m (Atención ≥ {dbf} m; Inundación ≥ {dbf14} m).",
    "hydro.sevTipOffline": "Estación sin telemetría ANA activa en las últimas 48h.",
    "hydro.tipDischarge": "Caudal",
    "hydro.tipStage": "Nivel",
    "hydro.tipRain": "Lluvia (1h)",
    "hydro.tipForecastHead": "Pronóstico · {date}",
    "hydro.tipExpected": "Esperado",
    "hydro.tipRange": "Rango",
    "hydro.tipAnchored": "Ajustado a ANA",
    "hydro.tipModeled": "Modelado",

    "facts.code": "Código ANA",
    "facts.codeLinkTitle": "Abrir estación {id} en el portal HidroWeb de la ANA (nueva pestaña)",
    "facts.river": "Río",
    "facts.location": "Ubicación",
    "facts.operator": "Operadora",
    "facts.elev": "Alt. Estación",
    "facts.slope": "Pend. Media",
    "facts.population": "Población de la Cuenca",

    "info.title": "Sobre los Datos y la Metodología",
    "info.github": "Código fuente en GitHub",
    "info.close": "Cerrar",
    "info.closeAria": "Cerrar ventana de información",
    "info.criteriaCloseAria": "Cerrar criterios de clasificación",
    "info.classTitle": "Criterios de Clasificación Hidrológica",
    "info.classColClass": "Clase",
    "info.classColQ": "Criterio por Caudal (Q)",
    "info.classColStage": "Respaldo (solo Nivel)",
    "info.classRuleNormalQ": "Q &lt; P90",
    "info.classRuleAttnQ": "P90 &le; Q &lt; Q<sub>cauce</sub>",
    "info.classRuleFloodQ": "Q<sub>cauce</sub> &le; Q &lt; Q<sub>TR10</sub>",
    "info.classRuleSevereQ": "Q &ge; Q<sub>TR10</sub>",
    "info.classRuleNormalS": "nivel &lt; d<sub>bf</sub>",
    "info.classRuleAttnS": "d<sub>bf</sub> &le; nivel &lt; 1,4 &times; d<sub>bf</sub>",
    "info.classRuleFloodS": "nivel &ge; 1,4 &times; d<sub>bf</sub>",
    "info.classNotePercentiles": "<strong>Percentiles históricos (P50, P90, P95):</strong> calculados sobre la serie diaria histórica de la estación en CAMELS-BR. <em>Nota:</em> <code>P90</code> representa el <strong>percentil estadístico del 90%</strong> (caudal igualado o superado solo el 10% del tiempo, equivalente a <code>Q10%</code> en la curva de permanencia) — no confundir con el caudal de estiaje <code>Q90%</code> de permanencia.",
    "info.classNoteReturn": "<strong>Cauce lleno y períodos de retorno (TR 2, 5 y 10 años):</strong> estimados ajustando la distribución <strong>Gumbel Tipo I</strong> (método de los momentos) a los máximos anuales en años con &ge; 200 días válidos, definiendo <code>Q<sub>cauce</sub> = max(P95, 0,85 &times; Q<sub>TR2</sub>)</code>.",
    "info.classNoteDepth": "<strong>Profundidad de referencia (d<sub>bf</sub>) y lámina HAND:</strong> cuando no se reporta caudal, se aplica el respaldo por nivel mediante geometría hidráulica regional <code>d<sub>bf</sub> = clip(0,65 &middot; A<sup>0,22</sup>, 1,2, 8,0) m</code>. Para el área HAND, la altura se escala como <code>d = d<sub>bf</sub> &middot; (Q / Q<sub>cauce</sub>)<sup>0,40</sup></code>.",
    "info.classNoteForecast": "<strong>Pronóstico de 7 días (GloFAS):</strong> emplea los mismos umbrales de caudal, anclado al caudal observado de la ANA (cuando la razón está entre 0,04&times;–25&times;) y omitido sin anclaje en cuencas &lt; 500 km&sup2;.",
    "info.sourcesTitle": "Fuentes de Datos",
    "info.camelsTitle": "Cuencas y Referencias Históricas (CAMELS-BR v1.2)",
    "info.camelsDesc": "897 cuencas brasileñas con series diarias históricas usadas para calcular percentiles estadísticos (P50, P90, P95) y crecidas de 2, 5 y 10 años (CC BY 4.0).",
    "info.anaTitle": "Telemetría en Tiempo Real (ANA HidroWebService)",
    "info.anaDesc": "Lecturas de nivel, caudal y lluvia de las últimas 48 h recolectadas cada 30 minutos; todos los horarios en hora de Brasilia (BRT).",
    "info.handTitle": "Relieve y Modelo Topográfico (HAND / AWS Terrarium)",
    "info.handDesc": "Elevación SRTM/Terrarium (~30 m) procesada con drenaje D8 y HAND (Height Above Nearest Drainage) para estimar áreas potencialmente inundables y el perfil del valle (A–A′).",
    "info.popTitle": "Población Potencialmente Expuesta (WorldPop 2025)",
    "info.popDesc": "Grilla demográfica restringida de ~1 km combinada con HAND para estimar habitantes en el área potencialmente inundable (CC BY 4.0).",
    "info.forecastTitle": "Pronóstico Hidrológico 7 Días (Open-Meteo / GloFAS v4)",
    "info.forecastDesc": "Pronóstico diario por ensamble (rango mín.–máx.) actualizado una vez al día y anclado al caudal observado de la ANA cuando está disponible (CC BY 4.0).",
    "info.limTitle": "Limitaciones Metodológicas y Precisión",
    "info.limDem": "<strong>Relieve (MDS y resolución adaptativa):</strong> la base ~30 m es un <em>Modelo Digital de Superficie</em> (el dosel forestal y las edificaciones elevan artificialmente el terreno) remuestreada a hasta <code>220&times;220</code> celdas por cuenca — variando de ~30 m en cuencas pequeñas a cientos de metros en las grandes.",
    "info.limHand": "<strong>Modelo HAND:</strong> asume una lámina uniforme en estado estacionario (sin propagación hidrodinámica) y no modela defensas, drenaje urbano, embalses, efectos de remanso (<em>backwater</em>) ni mareas.",
    "info.limPop": "<strong>Población:</strong> asume distribución uniforme dentro de cada celda de 1 km, sin distinguir pisos elevados ni obras de protección local.",
    "info.limTelemetry": "<strong>Telemetría y Pronóstico:</strong> las lecturas en tiempo real de la ANA están sujetas a fallas de sensor, curvas de descarga desactualizadas y revisión posterior; GloFAS (<code>0,05&deg;</code>, ~5 km) presenta incertidumbre creciente hasta +7d y menor precisión en ríos regulados o cuencas &lt; 500 km&sup2;.",
    "info.disclaimer": "Aviso: herramienta exploratoria e informativa. Las áreas y niveles mostrados son estimaciones topográficas e hidrológicas — no representan zonas efectivamente inundadas en terreno ni sustituyen alertas oficiales de Defensa Civil, CEMADEN, ANA o el Servicio Geológico de Brasil (SGB).",
    "info.criteriaDisclaimer": "Aviso: los umbrales anteriores son criterios estadísticos estandarizados a partir de series históricas y no sustituyen niveles locales oficiales de atención, alerta o evacuación de Defensa Civil, CEMADEN, ANA o el Servicio Geológico de Brasil (SGB).",
  },

  en: {
    "meta.title": "South America Live Flood Map",
    "brand.title": "South America Live Flood Map",
    "brand.homeAria": "South America Live Flood Map — Overview",

    "kpi.groupAria": "Filter basins by live flood status",
    "kpi.flood": "Flooding",
    "kpi.floodTitle": "Basins at or above bankfull discharge (≥ 2-year return period) or stage ≥ 1.4× bankfull depth",
    "kpi.forecast": "7d Forecast",
    "kpi.forecastTitle": "Basins with a GloFAS flood or severe flood forecast on any day in the next 7 days",
    "kpi.attention": "High Flow",
    "kpi.attentionTitle": "Basins above the 90th historical percentile (P90, top 10% of daily flows) and below bankfull",
    "kpi.live": "Live Gauges",
    "kpi.liveTitle": "Basins with active ANA telemetry in the last 48h (or valid forecast coverage when viewing +1d…+7d)",
    "kpi.forecasted": "Forecasted",
    "kpi.all": "All Basins",
    "kpi.allTitle": "Show all 897 CAMELS-BR catchments (including gauges without live telemetry)",

    "topbar.loadingSnapshot": "Loading ANA snapshot…",
    "topbar.errorSnapshot": "Error loading data",
    "topbar.snapshotMeta": "ANA · {date}",
    "topbar.snapshotStale": "ANA · {date} · Stale ({rel})",
    "topbar.staleTitle": "Latest ANA Cron fetch: {full} ({rel}) — over 90 min old (ANA API may be experiencing downtime).",
    "topbar.freshTitle": "Latest ANA Cron fetch: {full} ({rel}). Auto-refreshes every 5 min.",
    "topbar.justNow": "just now",
    "rel.minAgo": "{m} min ago",
    "rel.hourAgo": "{h}h ago",
    "rel.hourMinAgo": "{h}h {m}m ago",
    "rel.dayAgo": "{d}d ago",
    "rel.dayHourAgo": "{d}d {h}h ago",
    "topbar.info": "Info",
    "topbar.infoAria": "About data sources and methodology",
    "topbar.criteria": "Criteria",
    "topbar.criteriaAria": "Hydrological classification criteria",
    "topbar.githubAria": "Open project repository on GitHub",
    "topbar.langAria": "Select language",

    "sidebar.aria": "Catchment and gauge browser",
    "sidebar.searchLabel": "Search river, city, state, or ANA gauge code",
    "sidebar.searchPlaceholder": "Search river, city, UF, or gauge ID…",
    "sidebar.loadingBasins": "Loading basins…",
    "sidebar.overview": "Overview",
    "sidebar.listAria": "Catchments sorted by flood severity",
    "sidebar.countOne": "1 catchment",
    "sidebar.countMany": "{n} catchments",
    "sidebar.bfShort": "{pct}% bf",
    "sidebar.qMedianPrefix": "Median {q} m³/s",
    "sidebar.forecastFlood": "↗ 7d Flood",

    "severity.severe": "Severe Flood",
    "severity.flood": "Flooding",
    "severity.attention": "High Flow",
    "severity.normal": "Normal",
    "severity.offline": "No Telemetry",

    "rp.normal": "Normal",
    "rp.highFlow": "High flow",
    "rp.flood2_5": "2–5 yr flood",
    "rp.flood5_10": "5–10 yr flood",
    "rp.flood10plus": "≥ 10-yr flood",
    "rp.highStage": "High stage",
    "rp.elevatedStage": "Elevated stage",
    "rp.noTelemetry": "No telemetry",

    "map.title": "Estimated Flood Extent",
    "map.selectPrompt": "Select a basin to inspect estimated inundation",
    "map.loadError": "Could not load elevation data for this basin.",
    "map.areaBadge": "{area} km² catchment",
    "map.basemapAria": "Basemap style",
    "map.basemap.light": "Light",
    "map.basemap.terrain": "Terrain",
    "map.basemap.satellite": "Satellite",
    "map.regionAria": "Interactive map showing river basins and estimated flooded areas",
    "map.loadingDefault": "Computing terrain and flooded area…",
    "map.loadingInitial": "Loading basins and live ANA telemetry…",
    "map.loadingBasin": "Loading terrain and computing flood extent…",
    "map.toggle.terrain": "Terrain",
    "map.toggle.streams": "Streams",
    "map.toggle.transect": "A–A′ Line",
    "map.fitBasin": "Fit Basin",
    "map.legendAria": "Map legend",
    "map.legend.water": "Potential flood extent (estimate)",
    "map.estimateBadge": "Topographic estimate (HAND)",
    "map.estimateSub": "Not observed ground flooding",
    "map.estimateNoteTitle": "Blue area is a terrain-based estimate (HAND model) for the selected water level. It does not represent observed ground flooding and does not model levees, urban drainage, or backwater. Click for methodological limitations.",
    "map.estimateNoteWithPx": "Topographic estimate (HAND) · effective grid for this basin: ~{px} m/pixel (~30 m DSM source). Does not represent observed ground flooding or model levees, urban drainage, or backwater. Click for methodological limitations.",
    "map.legend.terrain": "Floodplain & divide terrain",
    "map.legend.gaugeDefault": "ANA Gauge / Bankfull",
    "map.legend.gaugeBankfull": "ANA Gauge / Bankfull ({m} m)",
    "map.legend.overviewHint": "Click a basin to explore estimated inundation",
    "map.legend.hint": "Drag <strong>A</strong> or <strong>A′</strong> on map to slice any valley",
    "map.gaugeTooltip": "<strong>ANA Gauge {id}</strong><br>{name}",
    "map.noDischarge": "No discharge",
    "map.cotaLabel": "Stage {m} m",
    "map.forecastTooltip": "Forecast · {date} (+{n}d)",

    "playback.aria": "Play 7-day flood forecast on map",
    "playback.playAria": "Play 7-day forecast",
    "playback.pauseAria": "Pause 7-day forecast",
    "playback.today": "Today",
    "playback.forecastLabel": "Forecast",

    "inspector.aria": "Hydrological analysis for the selected basin",
    "inspector.closeAria": "Close basin panel and return to overview",
    "inspector.closeTitle": "Close basin panel",

    "cs.title": "Valley Cross-Section (A–A′)",
    "cs.dragHint": "Drag A / A′ handles on the map to relocate",
    "cs.emptyPrompt": "Select a basin on the map or sidebar to view the valley profile and inundation",
    "cs.meta": "Span {km} km{custom}",
    "cs.customSuffix": " · Custom A–A′",
    "cs.unit": "Height above river (m)",
    "cs.fullRelief": "Full Relief",
    "cs.svgTitle": "Valley Cross-Section along transect A to A-prime",
    "cs.svgDesc": "Valley profile across {km} km with bankfull at {bf} meters and water level at {wl} meters.",
    "cs.bankfullLine": "Bankfull {m} m",
    "cs.simCallout": "sim {m} m",
    "cs.cotaCallout": "stage {cota} m (+{wl} m above bed)",
    "cs.handCallout": "+{wl} m above bed",
    "cs.tipTerrain": "Terrain",
    "cs.tipWaterDepth": "Estimated depth",
    "cs.tipDry": "Dry",
    "cs.tipAboveWater": "+{m} m above water",

    "sim.label": "Height above riverbed:",
    "sim.sliderAria": "Simulate flood water level in meters above river channel",
    "sim.resetLive": "Reset to Live",
    "sim.previewPeak": "7d Peak (~{m} m)",
    "sim.modeLive": "Estimated (ANA)",
    "sim.modeSim": "Simulated",
    "sim.modeForecast": "7d Forecast",
    "sim.modeBaseline": "Baseline",
    "sim.floodedArea": "Estimated Extent",
    "sim.pctOfBasin": "{pct}% of basin",
    "sim.overbankDepth": "Overbank Depth",
    "sim.bankfullSub": "Bankfull {m} m",
    "sim.liveDischarge": "Live Discharge",
    "sim.pctBankfullQ": "{pct}% of bankfull Q",
    "sim.medianFallback": "Historical median (no live telemetry)",
    "sim.cotaRain": "River Stage / Rain (24h)",
    "sim.rainSub": "24h rain {mm} mm",
    "sim.offlineSub": "Offline / conventional gauge",
    "sim.popAtRisk": "Estimated Population at Risk",
    "sim.popValue": "~{n} residents",
    "sim.popSubHand": "{pct}% of {total} residents · Estimate",
    "sim.popSubDensity": "{pct}% of {total} residents · Estimate",
    "sim.popUnavailable": "Population data unavailable",

    "hydro.title": "Live ANA 48h Telemetry & History",
    "hydro.subtitleDefault": "Observed stage, discharge, and historical return periods",
    "hydro.emptyPrompt": "Select a basin to view 48h ANA telemetry and historical thresholds",
    "hydro.subtitleLive": "Latest ANA reading: {ts} ({rel}) · {n} samples in 48h",
    "hydro.subtitleOffline": "Station has no active ANA telemetric feed; showing historical statistics",
    "hydro.subtitleOfflineForecast": "7-day modeled forecast · no active live gauge",
    "hydro.noLiveSeries": "No live 48h telemetric readings for station {id}. Use the slider above to simulate flood depth.",
    "hydro.yDischarge": "Discharge (m³/s) + Rain bars",
    "hydro.yDischargeForecast": "Discharge (m³/s) · 48h ANA + 7d Forecast",
    "hydro.yForecastOnly": "Forecast discharge (m³/s) · 7 days",
    "hydro.yStage": "Stage (m) + Rain bars",
    "hydro.nowTick": "Now",
    "hydro.peakToday": "Peak today ({date})",
    "hydro.peakTomorrow": "Peak tomorrow ({date})",
    "hydro.peakInDays": "Peak in {n}d ({date})",
    "hydro.peakTitle": "Forecast peak of {q} m³/s on {date}",
    "hydro.bankfullQ": "Bankfull {q} m³/s",
    "hydro.contextTitle": "Historical Flow Reference",
    "hydro.criteriaAria": "View hydrological classification criteria and thresholds",
    "hydro.years": "{min}–{max} ({n} yrs)",
    "hydro.q50": "Historical Median",
    "hydro.q50Tip": "P50 (median): daily discharge equaled or exceeded 50% of the time in the historical record.",
    "hydro.q90": "High Flow",
    "hydro.q90Tip": "P90 (90th percentile / 10% exceedance Q10%): daily discharge exceeded only 10% of the time historically. Threshold for High Flow.",
    "hydro.qbf": "Bankfull (~2yr)",
    "hydro.qbfTip": "Overbank threshold (Flooding): max(P95, 0.85 × Q_2yr), where Q_2yr is the 2-year flood (Gumbel Type I).",
    "hydro.q10": "10-yr Flood",
    "hydro.q10Tip": "Q_10yr: 10-year return-period flood estimated via Gumbel Type I on annual maxima. Threshold for Severe Flood.",
    "hydro.sevTipDischarge": "Classified from live discharge ({q} m³/s) against historical record ({years}): P90 = {q90}, Bankfull = {qbf}, 10-yr = {q10} m³/s. Click ? for details.",
    "hydro.sevTipStage": "Classified via stage-only fallback ({cota} m, no live discharge reported) against bankfull depth d_bf = {dbf} m (High Flow ≥ {dbf} m; Flooding ≥ {dbf14} m).",
    "hydro.sevTipOffline": "No active ANA telemetry readings in the last 48 hours.",
    "hydro.tipDischarge": "Discharge",
    "hydro.tipStage": "Stage",
    "hydro.tipRain": "Rain (1h)",
    "hydro.tipForecastHead": "Forecast · {date}",
    "hydro.tipExpected": "Expected",
    "hydro.tipRange": "Range",
    "hydro.tipAnchored": "ANA-anchored",
    "hydro.tipModeled": "Modeled",

    "facts.code": "ANA Code",
    "facts.codeLinkTitle": "Open station {id} on ANA HidroWeb portal (opens in new tab)",
    "facts.river": "River",
    "facts.location": "Location",
    "facts.operator": "Operator",
    "facts.elev": "Gauge Elev.",
    "facts.slope": "Mean Slope",
    "facts.population": "Basin Population",

    "info.title": "About Data & Methodology",
    "info.github": "Source code on GitHub",
    "info.close": "Close",
    "info.closeAria": "Close information dialog",
    "info.criteriaCloseAria": "Close classification criteria dialog",
    "info.classTitle": "Hydrological Classification Criteria",
    "info.classColClass": "Class",
    "info.classColQ": "Discharge Rule (Q)",
    "info.classColStage": "Stage-Only Fallback",
    "info.classRuleNormalQ": "Q &lt; P90",
    "info.classRuleAttnQ": "P90 &le; Q &lt; Q<sub>bf</sub>",
    "info.classRuleFloodQ": "Q<sub>bf</sub> &le; Q &lt; Q<sub>10yr</sub>",
    "info.classRuleSevereQ": "Q &ge; Q<sub>10yr</sub>",
    "info.classRuleNormalS": "stage &lt; d<sub>bf</sub>",
    "info.classRuleAttnS": "d<sub>bf</sub> &le; stage &lt; 1.4 &times; d<sub>bf</sub>",
    "info.classRuleFloodS": "stage &ge; 1.4 &times; d<sub>bf</sub>",
    "info.classNotePercentiles": "<strong>Historical percentiles (P50, P90, P95):</strong> computed from each station's daily CAMELS-BR record. <em>Note:</em> <code>P90</code> is the <strong>90th statistical percentile</strong> (high flow exceeded only 10% of the time, equivalent to <code>Q10%</code> on a flow-duration curve) — not the low-flow <code>Q90%</code> permanence index.",
    "info.classNoteReturn": "<strong>Bankfull &amp; return periods (2-, 5-, and 10-year):</strong> estimated via <strong>Gumbel Type I</strong> (method of moments) fitted to annual maxima in years with &ge; 200 valid daily observations, with <code>Q<sub>bf</sub> = max(P95, 0.85 &times; Q<sub>2yr</sub>)</code>.",
    "info.classNoteDepth": "<strong>Reference depth (d<sub>bf</sub>) &amp; HAND stage:</strong> when a station reports stage without discharge, stage-only fallback compares against regional hydraulic geometry <code>d<sub>bf</sub> = clip(0.65 &middot; A<sup>0.22</sup>, 1.2, 8.0) m</code>. HAND water depth scales as <code>d = d<sub>bf</sub> &middot; (Q / Q<sub>bf</sub>)<sup>0.40</sup></code>.",
    "info.classNoteForecast": "<strong>7-day forecast (GloFAS):</strong> evaluated with the same discharge thresholds, anchored to live ANA discharge when within 0.04&times;–25&times; and suppressed unanchored for basins &lt; 500 km&sup2;.",
    "info.sourcesTitle": "Data Sources",
    "info.camelsTitle": "Catchments & Historical Baselines (CAMELS-BR v1.2)",
    "info.camelsDesc": "897 Brazilian catchments with daily historical streamflow records used to compute statistical percentiles (P50, P90, P95) and 2-, 5-, and 10-year floods (CC BY 4.0).",
    "info.anaTitle": "Live Telemetry (ANA HidroWebService)",
    "info.anaDesc": "48-hour river stage, discharge, and rainfall readings fetched every 30 minutes; all timestamps shown in Brasília Time (BRT).",
    "info.handTitle": "Elevation & Topographic Model (HAND / AWS Terrarium)",
    "info.handDesc": "SRTM/Terrarium (~30 m) elevation processed with D8 flow routing and HAND (Height Above Nearest Drainage) to estimate potential flood extent and the A–A′ valley profile.",
    "info.popTitle": "Potentially Exposed Population (WorldPop 2025)",
    "info.popDesc": "Constrained ~1 km demographic grid intersected with HAND to estimate residents within the modeled flood extent (CC BY 4.0).",
    "info.forecastTitle": "7-Day Hydrological Forecast (Open-Meteo / GloFAS v4)",
    "info.forecastDesc": "Daily ensemble river discharge forecast (min–max spread) updated once daily and anchored to live ANA discharge when available (CC BY 4.0).",
    "info.limTitle": "Methodological Limitations & Accuracy",
    "info.limDem": "<strong>Elevation (DSM &amp; adaptive grid):</strong> the ~30 m source is a <em>Digital Surface Model</em> (forest canopy and buildings artificially raise terrain height) resampled to up to <code>220&times;220</code> cells per basin — ranging from ~30 m in small basins to hundreds of meters in large ones.",
    "info.limHand": "<strong>HAND model:</strong> assumes a steady-state uniform water depth (no hydrodynamic routing) and does not model levees, urban drainage, reservoirs, backwater effects, or coastal tides.",
    "info.limPop": "<strong>Population:</strong> assumes uniform distribution inside each 1 km cell and does not account for multi-story buildings or local flood defenses.",
    "info.limTelemetry": "<strong>Telemetry &amp; Forecast:</strong> live ANA readings are subject to sensor outages, rating-curve drift, and later review; GloFAS (<code>0.05&deg;</code>, ~5 km) has growing uncertainty through +7d and reduced skill on regulated rivers or basins &lt; 500 km&sup2;.",
    "info.disclaimer": "Disclaimer: exploratory informational tool. Displayed flood extents and levels are topographic and hydrological estimates — they do not represent observed ground flooding and do not replace official warnings from Defesa Civil, CEMADEN, ANA, or the Geological Survey of Brazil (SGB).",
    "info.criteriaDisclaimer": "Disclaimer: these thresholds are standardized statistical criteria derived from historical records and do not replace official local flood warning levels issued by Defesa Civil, CEMADEN, ANA, or the Geological Survey of Brazil (SGB).",
  },
};

const RETURN_PERIOD_MAP = {
  "Normal": "rp.normal",
  "High flow (>Q90)": "rp.highFlow",
  "2-5 yr flood": "rp.flood2_5",
  "5-10 yr flood": "rp.flood5_10",
  ">= 10-yr flood": "rp.flood10plus",
  "High stage": "rp.highStage",
  "Elevated stage": "rp.elevatedStage",
  "No telemetry": "rp.noTelemetry",
};

const I18N = {
  lang: "pt-BR",
  listeners: [],

  init() {
    const saved = localStorage.getItem(I18N_STORAGE_KEY);
    if (saved && TRANSLATIONS[saved]) {
      this.lang = saved;
    } else {
      this.lang = "pt-BR";
    }
    this.applyDom();
  },

  setLang(lang) {
    if (!TRANSLATIONS[lang] || lang === this.lang) return;
    this.lang = lang;
    localStorage.setItem(I18N_STORAGE_KEY, lang);
    this.applyDom();
    for (const fn of this.listeners) fn(lang);
  },

  onChange(fn) {
    this.listeners.push(fn);
  },

  t(key, vars = {}) {
    const dict = TRANSLATIONS[this.lang] || TRANSLATIONS["pt-BR"];
    let str = dict[key] ?? TRANSLATIONS["pt-BR"][key] ?? key;
    for (const [k, v] of Object.entries(vars)) {
      str = str.replaceAll(`{${k}}`, String(v));
    }
    return str;
  },

  tReturnPeriod(rawLabel) {
    const key = RETURN_PERIOD_MAP[rawLabel];
    return key ? this.t(key) : rawLabel || "";
  },

  fmtNum(val, decimals = 1) {
    if (val == null || Number.isNaN(Number(val))) return "—";
    return new Intl.NumberFormat(this.lang, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(Number(val));
  },

  parseTimestamp(raw) {
    if (!raw) return null;
    if (raw instanceof Date) return Number.isNaN(raw.getTime()) ? null : raw;
    let s = String(raw).trim();
    if (!s) return null;
    // Normalize legacy naive ANA BRT strings ("YYYY-MM-DD HH:MM" or "YYYY-MM-DD HH:MM:SS") as UTC-3
    if (/^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}(:\d{2})?$/.test(s)) {
      s = s.replace(" ", "T");
      if (s.length === 16) s += ":00";
      s += "-03:00";
    }
    const dt = new Date(s);
    return Number.isNaN(dt.getTime()) ? null : dt;
  },

  toIso(raw) {
    const dt = this.parseTimestamp(raw);
    return dt ? dt.toISOString() : "";
  },

  _brtParts(dt) {
    const parts = new Intl.DateTimeFormat(this.lang, {
      timeZone: "America/Sao_Paulo",
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).formatToParts(dt);
    const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
    const month = (map.month || "").replace(/\.$/, "");
    return { day: map.day || "", month, hour: map.hour || "00", minute: map.minute || "00" };
  },

  fmtDate(raw, { includeTz = true } = {}) {
    const dt = this.parseTimestamp(raw);
    if (!dt) return "—";
    const { day, month, hour, minute } = this._brtParts(dt);
    const datePart = this.lang === "en" ? `${month} ${day}` : `${day} ${month}`;
    return `${datePart}, ${hour}:${minute}${includeTz ? " BRT" : ""}`;
  },

  fmtAxisTick(raw) {
    const dt = this.parseTimestamp(raw);
    if (!dt) return "";
    const { day, month, hour, minute } = this._brtParts(dt);
    const datePart = this.lang === "en" ? `${month} ${day}` : `${day} ${month}`;
    return `${datePart} ${hour}:${minute}`;
  },

  fmtShortDay(isoDate) {
    if (!isoDate) return "";
    const dt = new Date(`${String(isoDate).slice(0, 10)}T12:00:00Z`);
    if (Number.isNaN(dt.getTime())) return String(isoDate);
    const parts = new Intl.DateTimeFormat(this.lang, {
      timeZone: "UTC",
      day: "2-digit",
      month: "short",
    }).formatToParts(dt);
    const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
    const month = (map.month || "").replace(/\.$/, "");
    return this.lang === "en" ? `${month} ${map.day}` : `${map.day} ${month}`;
  },

  fmtFullDateTime(raw) {
    const dt = this.parseTimestamp(raw);
    if (!dt) return "—";
    const formatted = new Intl.DateTimeFormat(this.lang, {
      timeZone: "America/Sao_Paulo",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).format(dt);
    return `${formatted} BRT`;
  },

  fmtRelative(raw) {
    const dt = this.parseTimestamp(raw);
    if (!dt) return "";
    const diffSec = Math.round((Date.now() - dt.getTime()) / 1000);
    // Treat < 60 s (or minor client/server clock skew ahead) as "just now"
    if (diffSec < 60) {
      if (diffSec >= -300) return this.t("topbar.justNow");
      const rtf = new Intl.RelativeTimeFormat(this.lang, { numeric: "auto", style: "short" });
      return rtf.format(Math.round(-diffSec / 60), "minute");
    }
    const totalMin = Math.round(diffSec / 60);
    if (totalMin < 60) {
      return this.t("rel.minAgo", { m: totalMin });
    }
    const hours = Math.floor(totalMin / 60);
    const mins = totalMin % 60;
    if (hours < 24) {
      return mins > 0
        ? this.t("rel.hourMinAgo", { h: hours, m: mins })
        : this.t("rel.hourAgo", { h: hours });
    }
    const days = Math.floor(hours / 24);
    const remH = hours % 24;
    return remH > 0
      ? this.t("rel.dayHourAgo", { d: days, h: remH })
      : this.t("rel.dayAgo", { d: days });
  },

  applyDom() {
    document.documentElement.lang = this.lang;
    document.title = this.t("meta.title");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = this.t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      el.innerHTML = this.t(el.dataset.i18nHtml);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", this.t(el.dataset.i18nPlaceholder));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", this.t(el.dataset.i18nAria));
    });
    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      el.setAttribute("title", this.t(el.dataset.i18nTitle));
    });
    document.querySelectorAll(".seg-btn[data-lang]").forEach((btn) => {
      const active = btn.dataset.lang === this.lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  },
};

window.I18N = I18N;

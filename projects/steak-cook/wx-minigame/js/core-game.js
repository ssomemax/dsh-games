/* Auto-generated WeChat WASubContext sandbox bridge — edit root game.js instead */
var __wxRoot = (typeof GameGlobal !== "undefined") ? GameGlobal : ((typeof globalThis !== "undefined") ? globalThis : this);
var window = __wxRoot.window || __wxRoot;
var self = __wxRoot.self || window;
var document = __wxRoot.document;
var navigator = __wxRoot.navigator;
var performance = __wxRoot.performance;
var localStorage = __wxRoot.__wxStorage;
try { if (!localStorage) localStorage = __wxRoot.localStorage; } catch (_e) {}
var Image = __wxRoot.Image;
var AudioContext = __wxRoot.AudioContext || window.AudioContext;
var webkitAudioContext = __wxRoot.webkitAudioContext || window.webkitAudioContext || AudioContext;
var HTMLCanvasElement = __wxRoot.HTMLCanvasElement;
var FinalizationRegistry = __wxRoot.FinalizationRegistry;
var CustomEvent = __wxRoot.CustomEvent;
var requestAnimationFrame = function (cb) { return (__wxRoot.requestAnimationFrame || window.requestAnimationFrame).call(window, cb); };
var cancelAnimationFrame = function (id) { return (__wxRoot.cancelAnimationFrame || window.cancelAnimationFrame).call(window, id); };
/* ============================================================================
 * 《你会煎牛排吗》— 单 Canvas 2D 微信小游戏（方案 D：现代极简触觉风）
 * 严格 SI 国际单位制 20 层热质耦合引擎 + 部位解剖纹理 + 旋钮/牛排夹/逆纹切刀/六维雷达图
 * ============================================================================ */
(function () {
  'use strict';

  /* __EMBED_KB_START__ */
  var EMBEDDED_KB = {"metadata":{"name":"Steak Culinary & Thermal Physics Knowledge Base","schema_version":"1.2.0","created_at":"2026-12-03","domain":"steak_searing_simulation","units":{"temperature":"celsius (_c) / fahrenheit (_f)","mass":"grams (_g) / kilograms (_kg)","length":"millimeters (_mm)","time":"seconds (_s) / minutes (_min) / hours (_h)","percentage":"percent (_pct, 0-100)","ratio":"unitless fraction (_ratio, 0-1)","thermal_conductivity":"W/(m*K) (_w_m_k)","heat_transfer_coeff":"W/(m^2*K) (_w_m2_k)","specific_heat":"J/(kg*K) (_j_kg_k)"},"thermal_constants":{"lean_beef_conductivity_w_m_k":0.48,"beef_fat_conductivity_w_m_k":0.19,"boiling_point_clamp_c":100,"maillard_onset_c":140,"maillard_rapid_range_c":{"min":165,"max":177},"pyrolysis_charring_onset_c":232,"gray_band_threshold_c":65,"severe_moisture_squeeze_c":68},"food_safety_standards":{"source":"USDA FSIS","intact_whole_muscle_min_c":62.8,"intact_whole_muscle_min_f":145,"intact_whole_muscle_rest_min":3,"non_intact_or_ground_min_c":71.1,"non_intact_or_ground_min_f":160,"non_intact_categories":["mechanically_tenderized_blade_or_needle","injected_or_marinated_commercial","reconstituted_or_transglutaminase_glued","ground_beef"],"whole_muscle_sub_63c_rationale":"Pathogens reside primarily on the intact exterior surface and are inactivated rapidly during high-heat surface searing; non-intact meats carry surface pathogens into the core and must reach 71.1 C."},"updated_at":"2026-12-03","wechat_pure_chinese_ui_ready":true},"cuts":[{"id":"filet_mignon","name_zh":"菲力","name_en":"Filet Mignon / Tenderloin","anatomy":"Psoas major (腰大肌)","imf_pct":{"min":3,"max":6,"default":4.5},"fat_distribution":"very_lean_no_fat_cap","connective_tissue":"very_low","tenderness_score":10,"beef_flavor_score":5,"typical_thickness_mm":{"min":30,"max":55,"default":40},"recommended_doneness_ids":["rare","medium_rare"],"recommended_core_temp_c":{"min":50,"max":54,"ideal":53},"has_fat_cap":false,"requires_fat_cap_presear":false,"has_bone":false,"bone_contact_efficiency_modifier":1,"requires_against_grain_slicing":false,"basting_importance":"high","physics_notes":"高含水率、导热快、极易过熟发柴；因脂肪极少，需要后段黄油淋油或搭配浓酱补偿风味与润滑感。"},{"id":"ribeye","name_zh":"眼肉 / 肉眼","name_en":"Ribeye","anatomy":"Longissimus dorsi + Spinalis dorsi (肋脊核心 + 老饕上盖肉)","imf_pct":{"min":12,"max":24,"default":16},"fat_distribution":"heavy_marbling_plus_central_fat_eye","connective_tissue":"medium","tenderness_score":8.5,"beef_flavor_score":9.5,"typical_thickness_mm":{"min":25,"max":45,"default":30},"recommended_doneness_ids":["medium_rare","medium"],"recommended_core_temp_c":{"min":56,"max":60,"ideal":58},"has_fat_cap":true,"requires_fat_cap_presear":false,"has_bone":false,"bone_contact_efficiency_modifier":1,"requires_against_grain_slicing":true,"basting_importance":"medium","physics_notes":"谷饲眼肉中心有大块脂肪眼，中心温度过低（<54 C）会导致脂肪未充分融化而产生蜡状油腻感，推荐五分熟区间。"},{"id":"striploin","name_zh":"西冷 / 沙朗","name_en":"Striploin / NY Strip","anatomy":"Longissimus lumborum (后腰脊外侧)","imf_pct":{"min":8,"max":15,"default":11},"fat_distribution":"even_marbling_plus_side_fat_cap","connective_tissue":"low_medium","tenderness_score":8,"beef_flavor_score":9,"typical_thickness_mm":{"min":25,"max":40,"default":30},"recommended_doneness_ids":["medium_rare"],"recommended_core_temp_c":{"min":53,"max":57,"ideal":55},"has_fat_cap":true,"requires_fat_cap_presear":true,"has_bone":false,"bone_contact_efficiency_modifier":1,"requires_against_grain_slicing":true,"basting_importance":"medium","physics_notes":"单侧带厚白色脂肪帽，建议开局竖立先煎脂肪边 45-60 秒逼出牛油润锅并使脂肪边酥脆。"},{"id":"chuck_eye","name_zh":"上脑","name_en":"Chuck Eye","anatomy":"Anterior Longissimus + adjacent chuck muscles (肩颈近眼肉前段)","imf_pct":{"min":10,"max":18,"default":13},"fat_distribution":"ribeye_like_marbling_with_seams","connective_tissue":"medium_high","tenderness_score":7.5,"beef_flavor_score":9,"typical_thickness_mm":{"min":20,"max":35,"default":25},"recommended_doneness_ids":["medium_rare","medium"],"recommended_core_temp_c":{"min":55,"max":59,"ideal":57},"has_fat_cap":false,"requires_fat_cap_presear":false,"has_bone":false,"bone_contact_efficiency_modifier":1,"requires_against_grain_slicing":true,"basting_importance":"medium","physics_notes":"紧邻眼肉，油花丰富但含少量筋膜分隔，控温逻辑近似眼肉，切片需逆纹。"},{"id":"flat_iron","name_zh":"板腱 / 牡蛎肉","name_en":"Flat Iron / Top Blade","anatomy":"Infraspinatus (肩胛外侧)","imf_pct":{"min":8,"max":14,"default":10.5},"fat_distribution":"fine_marbling_with_central_gristle_seam","connective_tissue":"medium_high","tenderness_score":8.5,"beef_flavor_score":8.5,"typical_thickness_mm":{"min":15,"max":25,"default":18},"recommended_doneness_ids":["medium_rare"],"recommended_core_temp_c":{"min":54,"max":57,"ideal":55.5},"has_fat_cap":false,"requires_fat_cap_presear":false,"has_bone":false,"bone_contact_efficiency_modifier":1,"requires_against_grain_slicing":true,"basting_importance":"medium_low","physics_notes":"通常厚度偏薄（15-20 mm），灰边容错率极低，需高锅温短时快煎，且出锅后必须严格逆纹斜切。"},{"id":"t_bone_porterhouse","name_zh":"丁骨 / 红屋牛排","name_en":"T-Bone / Porterhouse","anatomy":"Composite lumbar cross-section (Striploin + Tenderloin + T-shaped bone)","imf_pct":{"min":7,"max":14,"default":10},"fat_distribution":"asymmetric_dual_muscle_with_bone","connective_tissue":"low_medium","tenderness_score":9,"beef_flavor_score":9,"typical_thickness_mm":{"min":30,"max":50,"default":38},"recommended_doneness_ids":["medium_rare"],"recommended_core_temp_c":{"min":53,"max":56,"ideal":54.5},"has_fat_cap":true,"requires_fat_cap_presear":true,"has_bone":true,"bone_contact_efficiency_modifier":0.78,"requires_against_grain_slicing":true,"basting_importance":"high","physics_notes":"骨头导热慢且易架空附近肉面导致局部接触不良；菲力侧比西冷侧熟得更快，适合低温反煎或淋油平衡温差。"}],"marbling_grades":{"systems_overview":{"USDA":{"origin":"USA","tiers_ordered":["Select","Choice","Prime"],"primary_metric":"Marbling + Maturity"},"AUS_MEAT_MSA":{"origin":"Australia","tiers_ordered":["M1","M2","M3","M4","M5","M6","M7","M8","M9","M9+"],"primary_metric":"AUS-MEAT Marbling Score (M1-M9+) & MSA Star Grade"},"JMGA":{"origin":"Japan","yield_grades":{"A":">=72% yield","B":"69-72% yield","C":"<69% yield"},"quality_grades":[1,2,3,4,5],"bms_scale":{"min":1,"max":12,"a5_threshold_min":8},"quality_to_bms":{"1":{"min":1,"max":1},"2":{"min":2,"max":2},"3":{"min":3,"max":4},"4":{"min":5,"max":7},"5":{"min":8,"max":12}}}},"normalized_tiers":[{"id":"usda_select","name_zh":"美国标准级","origin_zh":"美国","system":"USDA","label":"USDA Select","bms_equivalent":{"min":1,"max":2},"imf_pct":{"min":2,"max":4,"default":3},"fat_melting_point_c":{"min":50,"max":55,"default":52.5},"thermal_conductivity_w_m_k":0.46,"specific_heat_j_kg_k":3520,"external_oil_needed":true,"butter_basting_recommended":true,"recommended_portion_g":{"min":220,"max":350},"searing_strategy":"极瘦易柴，严格控温在三分至五分熟，依赖额外高烟点油与黄油淋油。"},{"id":"usda_choice","name_zh":"美国特选级","origin_zh":"美国","system":"USDA","label":"USDA Choice","bms_equivalent":{"min":2,"max":4},"imf_pct":{"min":4.5,"max":8,"default":6.5},"fat_melting_point_c":{"min":48,"max":54,"default":51},"thermal_conductivity_w_m_k":0.44,"specific_heat_j_kg_k":3420,"external_oil_needed":true,"butter_basting_recommended":true,"recommended_portion_g":{"min":250,"max":380},"searing_strategy":"性价比主流等级，标准厚切高温直煎加末段黄油香料淋油表现稳定。"},{"id":"usda_prime","name_zh":"美国极佳级","origin_zh":"美国","system":"USDA","label":"USDA Prime","bms_equivalent":{"min":4,"max":6},"imf_pct":{"min":8.5,"max":13.5,"default":11},"fat_melting_point_c":{"min":45,"max":51,"default":48},"thermal_conductivity_w_m_k":0.41,"specific_heat_j_kg_k":3280,"external_oil_needed":true,"butter_basting_recommended":true,"recommended_portion_g":{"min":250,"max":400},"searing_strategy":"肉香与油花达到黄金平衡，非常适合厚切直煎或低温反煎。"},{"id":"aus_m1","name_zh":"澳洲一级","origin_zh":"澳洲","system":"AUS_MEAT","label":"AUS-MEAT M1","bms_equivalent":{"min":1,"max":1},"imf_pct":{"min":1.5,"max":3,"default":2.2},"fat_melting_point_c":{"min":50,"max":55,"default":52.5},"thermal_conductivity_w_m_k":0.47,"specific_heat_j_kg_k":3540,"external_oil_needed":true,"butter_basting_recommended":true,"recommended_portion_g":{"min":200,"max":320},"searing_strategy":"极瘦草饲常见档位，含水高、导热快、极易煎柴，必须高烟点油起锅并辅以黄油淋油。"},{"id":"aus_m2","name_zh":"澳洲二级","origin_zh":"澳洲","system":"AUS_MEAT","label":"AUS-MEAT M2","bms_equivalent":{"min":2,"max":2},"imf_pct":{"min":3,"max":5,"default":4},"fat_melting_point_c":{"min":49,"max":54,"default":51.5},"thermal_conductivity_w_m_k":0.46,"specific_heat_j_kg_k":3490,"external_oil_needed":true,"butter_basting_recommended":true,"recommended_portion_g":{"min":220,"max":350},"searing_strategy":"偏瘦日常口粮牛排，需严格控制三分至五分熟，避免中心过温发干。"},{"id":"aus_m3","name_zh":"澳洲三级","origin_zh":"澳洲","system":"AUS_MEAT","label":"AUS-MEAT M3","bms_equivalent":{"min":2,"max":3},"imf_pct":{"min":5,"max":7.5,"default":6.2},"fat_melting_point_c":{"min":47,"max":52,"default":49.5},"thermal_conductivity_w_m_k":0.44,"specific_heat_j_kg_k":3430,"external_oil_needed":true,"butter_basting_recommended":true,"recommended_portion_g":{"min":250,"max":380},"searing_strategy":"商超常见百日谷饲安格斯基准，肉香扎实，适合高温直煎配黄油百里香淋油。"},{"id":"aus_m4","name_zh":"澳洲四级","origin_zh":"澳洲","system":"AUS_MEAT","label":"AUS-MEAT M4","bms_equivalent":{"min":3,"max":4},"imf_pct":{"min":7.5,"max":10.5,"default":9},"fat_melting_point_c":{"min":45,"max":50,"default":47.5},"thermal_conductivity_w_m_k":0.42,"specific_heat_j_kg_k":3340,"external_oil_needed":true,"butter_basting_recommended":true,"recommended_portion_g":{"min":250,"max":380},"searing_strategy":"油花分布开始均匀，接近中上等谷饲水准，厚切直煎与高频翻面表现均衡。"},{"id":"aus_m5","name_zh":"澳洲五级","origin_zh":"澳洲","system":"AUS_MEAT","label":"AUS-MEAT M5","bms_equivalent":{"min":4,"max":5},"imf_pct":{"min":10.5,"max":14,"default":12.2},"fat_melting_point_c":{"min":42,"max":48,"default":45},"thermal_conductivity_w_m_k":0.4,"specific_heat_j_kg_k":3240,"external_oil_needed":true,"butter_basting_recommended":true,"recommended_portion_g":{"min":220,"max":350},"searing_strategy":"入门澳和与顶级谷饲交界，兼顾浓郁肉香与油润汁水，适合常规厚切。"},{"id":"aus_m6","name_zh":"澳洲六级","origin_zh":"澳洲","system":"AUS_MEAT","label":"AUS-MEAT M6","bms_equivalent":{"min":5,"max":6},"imf_pct":{"min":14,"max":18,"default":16},"fat_melting_point_c":{"min":38,"max":44,"default":41},"thermal_conductivity_w_m_k":0.38,"specific_heat_j_kg_k":3130,"external_oil_needed":false,"butter_basting_recommended":true,"recommended_portion_g":{"min":200,"max":300},"searing_strategy":"澳和黄金性价比档，薄刷底油即可起锅，后段轻度黄油淋油增香而不腻。"},{"id":"aus_m7","name_zh":"澳洲七级","origin_zh":"澳洲","system":"AUS_MEAT","label":"AUS-MEAT M7","bms_equivalent":{"min":6,"max":7},"imf_pct":{"min":18,"max":22,"default":20},"fat_melting_point_c":{"min":35,"max":41,"default":38},"thermal_conductivity_w_m_k":0.36,"specific_heat_j_kg_k":3020,"external_oil_needed":false,"butter_basting_recommended":true,"recommended_portion_g":{"min":180,"max":260},"searing_strategy":"雪花丰腴且保留明显肉感，可免额外底油下锅，末段少量黄油点香即可。"},{"id":"aus_m8","name_zh":"澳洲八级","origin_zh":"澳洲","system":"AUS_MEAT","label":"AUS-MEAT M8","bms_equivalent":{"min":7,"max":8},"imf_pct":{"min":22,"max":27,"default":24.5},"fat_melting_point_c":{"min":32,"max":38,"default":35},"thermal_conductivity_w_m_k":0.34,"specific_heat_j_kg_k":2910,"external_oil_needed":false,"butter_basting_recommended":false,"recommended_portion_g":{"min":140,"max":220},"searing_strategy":"高油花澳和，下锅迅速析出牛脂，无需额外倒油，不建议大块黄油久淋。"},{"id":"aus_m9","name_zh":"澳洲九级","origin_zh":"澳洲","system":"AUS_MEAT","label":"AUS-MEAT M9","bms_equivalent":{"min":8,"max":9},"imf_pct":{"min":27,"max":32,"default":29.5},"fat_melting_point_c":{"min":29,"max":35,"default":32},"thermal_conductivity_w_m_k":0.32,"specific_heat_j_kg_k":2800,"external_oil_needed":false,"butter_basting_recommended":false,"recommended_portion_g":{"min":120,"max":180},"searing_strategy":"接近日本五级和牛入门，自带充沛低熔点油脂，建议中高火快封并控制份量。"},{"id":"aus_m9_plus","name_zh":"澳洲九级以上","origin_zh":"澳洲","system":"AUS_MEAT","label":"AUS-MEAT M9+ (M10-M12)","bms_equivalent":{"min":9,"max":12},"imf_pct":{"min":32,"max":42,"default":36},"fat_melting_point_c":{"min":26,"max":33,"default":29.5},"thermal_conductivity_w_m_k":0.3,"specific_heat_j_kg_k":2690,"external_oil_needed":false,"butter_basting_recommended":false,"recommended_portion_g":{"min":90,"max":150},"searing_strategy":"澳洲纯血和牛顶配，严禁外加油脂与黄油淋油，建议切小块高温快煎配海盐解腻。"},{"id":"jmga_a1_wagyu","name_zh":"日本一级和牛","origin_zh":"日本","system":"JMGA","label":"JMGA A1 (BMS 1)","bms_equivalent":{"min":1,"max":1},"imf_pct":{"min":2,"max":4,"default":3},"fat_melting_point_c":{"min":46,"max":52,"default":49},"thermal_conductivity_w_m_k":0.46,"specific_heat_j_kg_k":3510,"external_oil_needed":true,"butter_basting_recommended":true,"recommended_portion_g":{"min":220,"max":320},"searing_strategy":"几乎无雪花纹路，极瘦易老，需高烟点油煎封并配合黄油淋油保持润口。"},{"id":"jmga_a2_wagyu","name_zh":"日本二级和牛","origin_zh":"日本","system":"JMGA","label":"JMGA A2 (BMS 2)","bms_equivalent":{"min":2,"max":2},"imf_pct":{"min":4.5,"max":7.5,"default":6},"fat_melting_point_c":{"min":43,"max":49,"default":46},"thermal_conductivity_w_m_k":0.44,"specific_heat_j_kg_k":3430,"external_oil_needed":true,"butter_basting_recommended":true,"recommended_portion_g":{"min":220,"max":340},"searing_strategy":"仅有稀疏油花，类似常规瘦牛肉，控温至三分至五分熟并适度淋油提香。"},{"id":"jmga_a3_wagyu","name_zh":"日本三级和牛","origin_zh":"日本","system":"JMGA","label":"JMGA A3 (BMS 3-4)","bms_equivalent":{"min":3,"max":4},"imf_pct":{"min":9,"max":15,"default":12},"fat_melting_point_c":{"min":38,"max":44,"default":41},"thermal_conductivity_w_m_k":0.4,"specific_heat_j_kg_k":3250,"external_oil_needed":true,"butter_basting_recommended":true,"recommended_portion_g":{"min":200,"max":320},"searing_strategy":"肉味与细腻油花均衡，类似顶级谷饲牛排但脂香更柔和，非常适合大块厚切直煎。"},{"id":"jmga_a4_wagyu","name_zh":"日本四级和牛","origin_zh":"日本","system":"JMGA","label":"JMGA A4 (BMS 5-7)","bms_equivalent":{"min":5,"max":7},"imf_pct":{"min":18,"max":28,"default":23},"fat_melting_point_c":{"min":31,"max":38,"default":34.5},"thermal_conductivity_w_m_k":0.35,"specific_heat_j_kg_k":2940,"external_oil_needed":false,"butter_basting_recommended":false,"recommended_portion_g":{"min":140,"max":220},"searing_strategy":"入口即化与牛肉咀嚼感的黄金平衡点，比五级更耐吃；免外加油脂，高温快封锁汁。"},{"id":"jmga_a5_wagyu","name_zh":"日本五级和牛","origin_zh":"日本","system":"JMGA","label":"JMGA A5 (BMS 8-12)","bms_equivalent":{"min":8,"max":12},"imf_pct":{"min":32,"max":50,"default":38},"fat_melting_point_c":{"min":25,"max":35,"default":30},"thermal_conductivity_w_m_k":0.29,"specific_heat_j_kg_k":2650,"external_oil_needed":false,"butter_basting_recommended":false,"recommended_portion_g":{"min":80,"max":140},"searing_strategy":"高油酸极低熔点，严禁额外多加油或大块黄油久淋；推荐切小块或薄厚切高温快封，配海盐山葵解腻。"}],"feeding_and_aging_modifiers":{"grain_fed":{"name_zh":"谷饲","fat_color":"creamy_white","fat_melting_point_offset_c":-2,"flavor_profile":["sweet_milky","buttery","clean_beef"]},"grass_fed":{"name_zh":"草饲","fat_color":"yellowish_beta_carotene","fat_melting_point_offset_c":2,"imf_multiplier":0.75,"flavor_profile":["earthy","mineral","intense_beef"],"note":"整体偏瘦且熟度容错窗口更窄，建议比谷饲提前 1-2 C 离锅。"},"wet_aged":{"name_zh":"湿式熟成","moisture_loss_pct":1,"maillard_rate_multiplier":1,"flavor_profile":["fresh_metallic","clean_juicy"]},"dry_aged_21_45d":{"name_zh":"干式熟成","storage_temp_c":{"min":1,"max":3},"storage_rh_pct":{"min":75,"max":85},"moisture_loss_pct":{"min":12,"max":25},"maillard_rate_multiplier":1.35,"flavor_profile":["nutty","blue_cheese_funk","concentrated_umami"],"note":"表层游离水极少，美拉德上色与焦化显著加速，需略降锅温或缩短单面停留防止过焦。"}}},"cooking_fats_and_oils":[{"id":"refined_avocado_oil","name_zh":"精炼牛油果油","name_en":"Refined Avocado Oil","smoke_point_c":{"min":249,"max":271,"default":260},"smoke_point_f":{"min":480,"max":520},"primary_fat_type":"monounsaturated","flavor_neutrality":"high","suitable_for_initial_high_sear":true,"suitable_for_basting":false,"role":"高温铸铁锅直煎首选底油"},{"id":"ghee_clarified_butter","name_zh":"酥油 / 澄清黄油","name_en":"Ghee / Clarified Butter","smoke_point_c":{"min":232,"max":252,"default":245},"smoke_point_f":{"min":450,"max":485},"primary_fat_type":"saturated_milk_fat","flavor_neutrality":"low_buttery_nutty","suitable_for_initial_high_sear":true,"suitable_for_basting":true,"role":"去除乳固形物与水分，兼顾极高烟点与浓郁黄油坚果香"},{"id":"refined_safflower_oil","name_zh":"精炼红花籽油","name_en":"Refined Safflower Oil","smoke_point_c":{"min":232,"max":266,"default":250},"smoke_point_f":{"min":450,"max":510},"primary_fat_type":"polyunsaturated_or_high_oleic","flavor_neutrality":"high","suitable_for_initial_high_sear":true,"suitable_for_basting":false,"role":"高烟点中性煎油"},{"id":"refined_peanut_oil","name_zh":"精炼花生油","name_en":"Refined Peanut Oil","smoke_point_c":{"min":227,"max":232,"default":230},"smoke_point_f":{"min":440,"max":450},"primary_fat_type":"monounsaturated","flavor_neutrality":"medium_high","suitable_for_initial_high_sear":true,"suitable_for_basting":false,"role":"高性价比高温底油"},{"id":"beef_tallow","name_zh":"牛油","name_en":"Beef Tallow","smoke_point_c":{"min":204,"max":215,"default":205},"smoke_point_f":{"min":400,"max":420},"primary_fat_type":"saturated_animal_fat","flavor_neutrality":"low_savory_beef","suitable_for_initial_high_sear":true,"suitable_for_basting":true,"role":"赋予纯正牛脂风味，可用西冷切下的脂肪边现炼"},{"id":"canola_oil","name_zh":"精炼菜籽油","name_en":"Canola Oil","smoke_point_c":{"min":204,"max":205,"default":204},"smoke_point_f":{"min":400,"max":401},"primary_fat_type":"monounsaturated","flavor_neutrality":"high","suitable_for_initial_high_sear":true,"suitable_for_basting":false,"role":"家用常规中性煎油"},{"id":"grapeseed_oil","name_zh":"葡萄籽油","name_en":"Grapeseed Oil","smoke_point_c":{"min":199,"max":216,"default":210},"smoke_point_f":{"min":390,"max":420},"primary_fat_type":"polyunsaturated","flavor_neutrality":"high","suitable_for_initial_high_sear":true,"suitable_for_basting":false,"role":"适合中高温煎制，注意多不饱和脂肪酸偏高"},{"id":"extra_virgin_olive_oil","name_zh":"特级初榨橄榄油","name_en":"Extra Virgin Olive Oil (EVOO)","smoke_point_c":{"min":163,"max":210,"default":190},"smoke_point_f":{"min":325,"max":410},"primary_fat_type":"monounsaturated_polyphenol_rich","flavor_neutrality":"low_fruity_peppery","suitable_for_initial_high_sear":false,"suitable_for_basting":false,"role":"适合中火慢煎或出锅淋油提香，不适合极高温猛火直煎"},{"id":"unsalted_butter","name_zh":"无盐黄油","name_en":"Unsalted Butter","smoke_point_c":{"min":150,"max":175,"default":160},"smoke_point_f":{"min":302,"max":347},"composition_pct":{"milk_fat":82,"water":16,"milk_solids":2},"primary_fat_type":"saturated_milk_fat","flavor_neutrality":"low_dairy_nutty","suitable_for_initial_high_sear":false,"suitable_for_basting":true,"role":"严禁作为起锅首道高温底油，仅用于中后段降温淋油（Arroser/Basting）","basting_thermal_states":[{"stage":"melting","temp_c":{"min":35,"max":99.9},"heat_transfer_coeff_w_m2_k":180,"aroma_generation_rate":0.1,"burn_rate":0,"description":"黄油融化无气泡，传热弱、香气平淡。"},{"stage":"foaming_dehydration","temp_c":{"min":100,"max":119.9},"heat_transfer_coeff_w_m2_k":280,"aroma_generation_rate":0.45,"burn_rate":0,"description":"16% 水分剧烈沸腾产生绵密白沫，起安全控温缓冲作用。"},{"stage":"beurre_noisette_golden","temp_c":{"min":120,"max":145},"heat_transfer_coeff_w_m2_k":400,"aroma_generation_rate":1,"burn_rate":0.02,"description":"乳固形物发生美拉德焦化，释放浓郁榛果、焦糖与内酯香；勺淋顶面换热系数从静止空气 10 跃升至 350-450 W/(m^2*K)。"},{"stage":"scorching_bitter","temp_c":{"min":160,"max":300},"heat_transfer_coeff_w_m2_k":380,"aroma_generation_rate":0,"burn_rate":1,"description":"超过 160-175 C 后乳固形物迅速碳化变黑，产生刺鼻苦味污染焦壳。"}]}],"doneness_windows":{"levels":[{"id":"rare","name_zh":"一分熟","name_en":"Rare","final_core_temp_c":{"min":49,"max":51},"final_core_temp_f":{"min":120,"max":124},"recommended_pull_temp_c_pan_sear":{"min":46,"max":48},"recommended_pull_temp_f_pan_sear":{"min":115,"max":118},"color_hex":"#8B1A24","texture_state":"中心温热深红、极软，普通谷饲脂肪尚未融化","recommended_cuts":["filet_mignon"]},{"id":"medium_rare","name_zh":"三分熟","name_en":"Medium Rare","final_core_temp_c":{"min":54,"max":57},"final_core_temp_f":{"min":130,"max":135},"recommended_pull_temp_c_pan_sear":{"min":49,"max":52},"recommended_pull_temp_f_pan_sear":{"min":120,"max":126},"color_hex":"#C43B46","texture_state":"中心温暖亮红，肌纤维刚定型且脂肪开始析出，多汁度与肉香最佳平衡","recommended_cuts":["filet_mignon","striploin","flat_iron","t_bone_porterhouse","ribeye"]},{"id":"medium","name_zh":"五分熟","name_en":"Medium","final_core_temp_c":{"min":60,"max":63},"final_core_temp_f":{"min":140,"max":145},"recommended_pull_temp_c_pan_sear":{"min":55,"max":57},"recommended_pull_temp_f_pan_sear":{"min":130,"max":135},"color_hex":"#D97B7E","texture_state":"中心热粉红、质地略紧实，高油花谷饲脂肪充分融化油润","recommended_cuts":["ribeye","chuck_eye"]},{"id":"medium_well","name_zh":"七分熟","name_en":"Medium-Well","final_core_temp_c":{"min":65,"max":68},"final_core_temp_f":{"min":150,"max":155},"recommended_pull_temp_c_pan_sear":{"min":61,"max":63},"recommended_pull_temp_f_pan_sear":{"min":142,"max":145},"color_hex":"#B58D82","texture_state":"仅中心留一线微粉，肌纤维明显收缩并开始挤出水分","recommended_cuts":[]},{"id":"well_done","name_zh":"全熟","name_en":"Well Done","final_core_temp_c":{"min":71,"max":85},"final_core_temp_f":{"min":160,"max":185},"recommended_pull_temp_c_pan_sear":{"min":68,"max":71},"recommended_pull_temp_f_pan_sear":{"min":154,"max":160},"color_hex":"#7D6A62","texture_state":"肌原纤维完全变性呈灰褐色，水分流失显著、口感偏干硬（拼接/嫩化肉安全必需）","recommended_cuts":[]}],"carryover_and_resting":{"carryover_rise_c_by_method":{"classic_high_heat_pan_sear":{"min":3,"max":8,"typical_30mm":5},"reverse_sear":{"min":1,"max":2.5,"typical_30mm":1.5},"sous_vide_sear":{"min":0.5,"max":2,"typical_30mm":1},"cold_sear":{"min":2,"max":4,"typical_30mm":3}},"resting_duration_min":{"min":5,"max":10,"rule":"approx_50_pct_of_active_sear_time"},"resting_surface":"warm_wire_rack_preferred_to_preserve_bottom_crust","early_slice_juice_loss_penalty_pct":{"min":25,"max":35}}},"prep_and_surface_moisture":{"surface_states":[{"id":"unwiped_wet","name_zh":"未擦干湿表皮","surface_water_layer_mm":0.35,"crust_modifier":0.75,"water_retention_bonus_pct":0,"mechanism":"表面残留液态水膜，下锅后热量优先耗散于水的汽化潜热，延长 100℃ 沸点钳制。"},{"id":"pat_dry","name_zh":"厨房纸擦干","surface_water_layer_mm":0.02,"crust_modifier":1,"water_retention_bonus_pct":0,"mechanism":"去除表层游离水，约 1 至 3 秒即可突破沸点进入美拉德结壳。"},{"id":"overnight_air_dry","name_zh":"隔夜风干表皮","surface_water_layer_mm":0.015,"crust_modifier":1.4,"water_retention_bonus_pct":8,"storage_temp_c":{"min":1,"max":4},"mechanism":"冰箱冷风裸露架空风干后表皮形成极干薄膜，几乎消除沸点钳制，结壳最快最脆。"}],"thawing_and_tempering":{"recommended_thaw_temp_c":{"min":0,"max":4},"recommended_thaw_duration_h":24,"room_temp_30min_core_rise_c_30mm":{"min":1,"max":2},"pat_dry_surface_water_mm":0.02,"unwiped_wet_surface_water_mm":0.35}},"aromatics_and_extraction":{"placement_thermal_buffers":{"pan_oil_pool":{"temp_offset_c":0,"description":"直接接触锅底热油，萃取最快但焦苦风险最高。"},"atop_steak_basted":{"temp_offset_c":-25,"offset_range_c":{"min":-30,"max":-20},"description":"压在牛排顶部由热油勺淋，有效降低受热温度 20-30 C，大幅抑制焦苦。"}},"ingredients":[{"id":"garlic_crushed_skin_on","name_zh":"整瓣带皮拍扁大蒜","name_en":"Crushed Garlic Cloves (Skin-On)","key_volatiles":["diallyl_disulfide","allicin_derivatives","s_allyl_cysteine"],"solubility":"lipophilic_dominant","optimal_extraction_temp_c":{"min":115,"max":145},"burn_threshold_temp_c":165,"burn_exposure_limit_s":45,"extraction_speed_multiplier":1,"recommended_dosage_per_300g":"2-3 cloves","basting_timing":"last_60_to_90_seconds_after_lowering_heat","notes":"外皮与完整蒜瓣提供热缓冲，在焦化黄油中缓慢释放甜香与焙烤蒜香。"},{"id":"garlic_sliced_or_minced","name_zh":"去皮蒜片 / 蒜末","name_en":"Sliced or Minced Garlic","key_volatiles":["allicin","diallyl_disulfide","diallyl_trisulfide"],"solubility":"lipophilic_dominant","optimal_extraction_temp_c":{"min":110,"max":135},"burn_threshold_temp_c":155,"burn_exposure_limit_s":12,"extraction_speed_multiplier":2.8,"recommended_dosage_per_300g":"1 clove max (guard active)","basting_timing":"off_heat_or_final_15_seconds_only","notes":"细胞破碎率高、比表面积极大，>155 C 持续 12-15 秒即迅速碳化发苦，应触发防呆拦截。"},{"id":"fresh_rosemary","name_zh":"新鲜迷迭香","name_en":"Fresh Rosemary Sprig","key_volatiles":["eucalyptol_1_8_cineole","camphor","alpha_pinene"],"solubility":"strongly_lipophilic","optimal_extraction_temp_c":{"min":120,"max":155},"burn_threshold_temp_c":180,"burn_exposure_limit_s":60,"extraction_speed_multiplier":1,"over_extraction_limit_s":90,"recommended_dosage_per_300g":"1 sprig","basting_timing":"last_60_to_90_seconds","notes":"木质针叶耐热强、穿透力极强；但剂量过大或萃取过久易盖过牛肉本味并产生肥皂/松节油感。"},{"id":"fresh_thyme","name_zh":"新鲜百里香","name_en":"Fresh Thyme Sprigs","key_volatiles":["thymol","linalool","carvacrol"],"solubility":"strongly_lipophilic","optimal_extraction_temp_c":{"min":115,"max":145},"burn_threshold_temp_c":165,"burn_exposure_limit_s":40,"extraction_speed_multiplier":2,"recommended_dosage_per_300g":"2-3 sprigs","basting_timing":"last_60_seconds","notes":"细小叶片比表面积大，萃取速度约迷迭香 2 倍，带来温和草本花香，与焦化黄油契合度最高。"},{"id":"coarse_black_pepper","name_zh":"现磨粗黑胡椒","name_en":"Coarse Cracked Black Pepper","key_volatiles":["piperine","rotundone","beta_caryophyllene","limonene"],"solubility":"lipophilic","optimal_extraction_temp_c":{"min":100,"max":160},"burn_threshold_temp_c":200,"burn_exposure_limit_s":25,"extraction_speed_multiplier":1.5,"recommended_dosage_per_300g":"1-2 g freshly cracked","basting_timing":"post_crust_basting_or_after_slicing","notes":"高温干煎（>200 C）易发苦且粗颗粒会架空肉面影响贴锅导热，建议结壳后或切片装盘时现磨撒上。"}]},"cookware_profiles":[{"id":"cast_iron","name_zh":"厚重铸铁锅","name_en":"Cast Iron Skillet","typical_mass_kg":{"min":2.8,"max":3.5,"default":3.1},"specific_heat_j_kg_k":460,"thermal_capacity_tier":"very_high","heat_uniformity":"low","preheat_time_min":{"min":4,"max":5},"temp_drop_per_300g_steak_c":{"min":15,"max":25,"default":20},"thermal_inertia":"very_high","max_safe_temp_c":300,"fond_capability":"medium","cold_sear_suitable":false,"basting_precaution":"转小火后锅温仍高，下黄油前建议离火晾锅 20-30 秒防黑糊。"},{"id":"carbon_steel","name_zh":"碳钢锅","name_en":"Carbon Steel Pan","typical_mass_kg":{"min":1.6,"max":2.2,"default":1.9},"specific_heat_j_kg_k":490,"thermal_capacity_tier":"medium_high","heat_uniformity":"medium","preheat_time_min":{"min":2,"max":3},"temp_drop_per_300g_steak_c":{"min":25,"max":35,"default":30},"thermal_inertia":"medium","max_safe_temp_c":300,"fond_capability":"medium","cold_sear_suitable":false,"basting_precaution":"兼具蓄热与较快降温响应，转小火后较易平稳切入焦化黄油温窗。"},{"id":"tri_ply_stainless","name_zh":"多层复合不锈钢锅","name_en":"Tri-Ply Stainless Steel Skillet","typical_mass_kg":{"min":1.4,"max":1.8,"default":1.6},"specific_heat_j_kg_k":560,"thermal_capacity_tier":"medium","heat_uniformity":"very_high","preheat_time_min":{"min":1.5,"max":2},"temp_drop_per_300g_steak_c":{"min":30,"max":45,"default":38},"thermal_inertia":"low","max_safe_temp_c":260,"fond_capability":"very_high","cold_sear_suitable":false,"basting_precaution":"极易保留焦化底物（Fond）用于制作红酒融锅酱汁；需充分预热达莱顿弗罗斯特水珠效应后倒油防粘。"},{"id":"non_stick","name_zh":"薄底不粘锅","name_en":"Non-Stick Skillet","typical_mass_kg":{"min":0.7,"max":1,"default":0.85},"specific_heat_j_kg_k":880,"thermal_capacity_tier":"low","heat_uniformity":"high","preheat_time_min":{"min":0.5,"max":1},"temp_drop_per_300g_steak_c":{"min":55,"max":80,"default":68},"thermal_inertia":"very_low","max_safe_temp_c":225,"fond_capability":"very_low","cold_sear_suitable":true,"basting_precaution":"受限于涂层耐温与低蓄热，不适合极高温爆煎，但为冷锅煎制法（Cold Sear）首选。"}],"searing_methods":[{"id":"classic_high_heat_frequent_flip","name_zh":"经典高温直煎 + 高频翻面","name_en":"High-Heat Pan Sear (Frequent Flip)","optimal_thickness_mm":{"min":20,"max":35},"preheat_target_c":{"min":210,"max":230},"flip_interval_s":{"min":30,"max":45},"gray_band_reduction_pct_vs_single_flip":{"min":30,"max":40},"smoke_level":"high","compatible_cookware":["cast_iron","carbon_steel","tri_ply_stainless"]},{"id":"reverse_sear","name_zh":"低温反煎","name_en":"Reverse Sear","optimal_thickness_mm":{"min":35,"max":60},"oven_temp_c":{"min":95,"max":120},"oven_pull_offset_below_target_c":{"min":6,"max":8},"final_sear_per_side_s":{"min":45,"max":60},"smoke_level":"medium","compatible_cookware":["cast_iron","carbon_steel","tri_ply_stainless"]},{"id":"sous_vide_sear","name_zh":"低温慢煮 + 猛火封壳","name_en":"Sous Vide + Flash Sear","optimal_thickness_mm":{"min":25,"max":60},"water_bath_duration_h":{"min":1.5,"max":2.5},"final_sear_per_side_s":{"min":30,"max":45},"smoke_level":"medium_high","critical_requirement":"ice_chill_briefly_and_thoroughly_pat_dry_before_searing","compatible_cookware":["cast_iron","carbon_steel","tri_ply_stainless"]},{"id":"cold_sear","name_zh":"冷锅煎制法","name_en":"Cold Searing","optimal_thickness_mm":{"min":25,"max":35},"external_oil_added":false,"initial_high_heat_per_side_s":120,"subsequent_medium_low_flip_interval_s":{"min":60,"max":120},"smoke_level":"very_low","compatible_cookware":["non_stick"]}],"fat_cap_rendering":{"source_notes":"Based on Serious Eats (J. Kenji Lopez-Alt), America's Test Kitchen, and AmazingRibs.com meat science","softening_temp_c":{"min":54,"max":60},"rapid_render_temp_c":{"min":135,"max":205},"char_onset_temp_c":225,"recommended_duration_s":{"min":45,"max":75,"ideal":55},"rendered_tallow_smoke_point_c":205,"rendered_tallow_h_contact_w_m2_k":460,"fat_cap_thermal_conductivity_w_m_k":0.19,"fat_cap_specific_heat_j_kg_k":2200,"penetrates_lean_muscle":false,"impacts":{"rendered_well":{"min_rendered_pct":75,"max_char_pct":20,"crust_bonus":6,"fat_score_bonus":10,"aroma_bonus":12,"description_zh":"白色脂肪帽充分化油焦脆，现炼牛油填补锅面微隙提升传热并赋予浓郁牛脂焦香。"},"under_rendered":{"max_rendered_pct":35,"crust_penalty":6,"fat_score_penalty":18,"aroma_penalty":6,"description_zh":"仅平煎导致侧边厚脂肪帽未获直接导热，残留生韧蜡质感与油腻嚼劲。"},"over_charred":{"min_char_pct":30,"crust_penalty":14,"aroma_penalty":14,"description_zh":"脂肪边高温碳化发黑，产生焦苦烟味污染表面焦壳。"}}}};
  /* __EMBED_KB_END__ */

  /* __EMBED_PHYSICS_START__ */
  var SteakSIPhysics = (function () {
    var module = { exports: {} };
/* ============================================================================
 * 《你会煎牛排吗》严格 SI 国际单位制 20 层热质耦合传热引擎
 * 唯一数据源：data/steak_culinary_knowledge_base.json (v3 / schema 1.2.0)
 * 单位约定：长度 m、质量 kg、时间 s、能量 J、功率 W、温度 ℃/K
 * 支持：连续 0–2100W 燃气旋钮功率、独立三香料多选萃取/焦苦、六维评分与 S~D- 诊断评级
 * ============================================================================ */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.SteakSIPhysics = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var N_LAYERS = 20;
  var FIXED_DT = 0.1;               // 固定物理子步长 0.1 s (10 Hz)
  var SIGMA_SB = 5.670374419e-8;    // 斯蒂芬-玻尔兹曼常数 W/(m^2*K^4)
  var EMISSIVITY_MEAT = 0.85;       // 肉表面发射率
  var H_AIR = 10.0;                 // 静止空气自然对流换热系数 W/(m^2*K)
  var T_AMB = 22.0;                 // 默认厨房室温 ℃
  var RH_AMB = 0.45;                // 厨房相对湿度
  var T_START_MEAT = 18.0;          // 室温回温后下锅初温 ℃
  var L_VAP = 2.26e6;               // 水汽化潜热 J/kg
  var RHO_WATER = 1000.0;           // 液态水密度 kg/m^3
  var RHO_LEAN = 1070.0;            // 瘦牛肉密度 kg/m^3
  var RHO_FAT = 920.0;              // 牛脂密度 kg/m^3
  var K_CRUST_DRY = 0.14;           // 脱水干焦壳导热系数 W/(m*K)
  var H_CONTACT_OIL = 480.0;        // 有油贴锅接触换热系数 W/(m^2*K)
  var H_CONTACT_DRY = 250.0;        // 无油干煎接触换热系数 W/(m^2*K)
  var STOVE_POWERS_W = [0, 250, 850, 1500, 2100]; // 离火/小火/中火/大火/猛火
  var STOVE_NAMES_ZH = ['离', '小', '中', '大', '猛'];
  var MAX_STOVE_W = 2100.0;

  var CUT_GEOM = {
    filet_mignon: { area: 0.0074, perim: 0.31 },
    ribeye: { area: 0.0095, perim: 0.39 },
    striploin: { area: 0.0092, perim: 0.39 },
    chuck_eye: { area: 0.0088, perim: 0.37 },
    flat_iron: { area: 0.0098, perim: 0.41 },
    t_bone_porterhouse: { area: 0.0112, perim: 0.43 }
  };

  function clamp(v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  }

  function lerp(a, b, t) {
    return a + (b - a) * clamp(t, 0, 1);
  }

  function hexToRgb(hex) {
    var h = String(hex || '#7D6A62').replace('#', '');
    return [
      parseInt(h.slice(0, 2), 16) || 0,
      parseInt(h.slice(2, 4), 16) || 0,
      parseInt(h.slice(4, 6), 16) || 0
    ];
  }

  function lerpRgb(c1, c2, t) {
    t = clamp(t, 0, 1);
    return [
      Math.round(c1[0] + (c2[0] - c1[0]) * t),
      Math.round(c1[1] + (c2[1] - c1[1]) * t),
      Math.round(c1[2] + (c2[2] - c1[2]) * t)
    ];
  }

  // 单一数据源：严格读取知识库 doneness_windows.levels 温度中点与 color_hex，
  // 依据该层全程经历的不可逆最高峰值温度 layerPeakTemp[i] 映射熟度色泽（降温绝不反红）
  function donenessColorFromPeakTemp(kb, peakTempC) {
    var levels = kb.doneness_windows.levels;
    var stops = [{ t: 38.0, rgb: hexToRgb('#7A1C24') }]; // 近生深红基准
    for (var i = 0; i < levels.length; i++) {
      var lv = levels[i];
      var midT = i === levels.length - 1
        ? lv.final_core_temp_c.min + 3.0
        : (lv.final_core_temp_c.min + lv.final_core_temp_c.max) * 0.5;
      stops.push({ t: midT, rgb: hexToRgb(lv.color_hex) });
    }
    // 焦壳外层高温美拉德褐化与碳化（>=135℃）
    stops.push({ t: 132.0, rgb: hexToRgb('#736058') });
    stops.push({ t: 155.0, rgb: [106, 56, 34] });
    stops.push({ t: 225.0, rgb: [46, 25, 16] });

    if (peakTempC <= stops[0].t) return stops[0].rgb.slice();
    for (var s = 0; s < stops.length - 1; s++) {
      if (peakTempC <= stops[s + 1].t) {
        var frac = (peakTempC - stops[s].t) / (stops[s + 1].t - stops[s].t);
        return lerpRgb(stops[s].rgb, stops[s + 1].rgb, frac);
      }
    }
    return stops[stops.length - 1].rgb.slice();
  }

  // 单一数据源：表面焦壳视觉色泽与美拉德/碳化积分完全共用同一套 crust/charAmt 变量
  function crustColorFromState(rawRgb, crustVal, charVal) {
    var searedCol = [102, 50, 32];
    var charCol = [38, 22, 16];
    var out = lerpRgb(rawRgb, searedCol, clamp((crustVal || 0) / 88.0, 0, 1));
    if (charVal > 5) {
      out = lerpRgb(out, charCol, clamp(charVal / 72.0, 0, 1));
    }
    return out;
  }

  function findById(list, id) {
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return list[0];
  }

  function radFlux(tempC, ambC, eps) {
    var tK = tempC + 273.15;
    var aK = ambC + 273.15;
    var tK2 = tK * tK;
    var aK2 = aK * aK;
    return eps * SIGMA_SB * (tK2 * tK2 - aK2 * aK2);
  }

  function satVaporDensity(tempC) {
    var tc = clamp(tempC, 0.0, 100.0);
    var pSat = 610.94 * Math.exp((17.625 * tc) / (tc + 243.04));
    return (pSat * 0.018015) / (8.31446 * (tc + 273.15));
  }

  var RHO_V_AMB = RH_AMB * satVaporDensity(T_AMB);

  function evapCoolFlux(tempC, waterActivity) {
    if (tempC <= T_AMB + 5.0 || waterActivity <= 0) return 0;
    var dRhoV = satVaporDensity(tempC) - RHO_V_AMB;
    if (dRhoV <= 0) return 0;
    var tFilmK = 0.5 * (Math.min(tempC, 120.0) + T_AMB) + 273.15;
    var rhoAirFilm = 352.9 / tFilmK;
    var hMass = H_AIR / (rhoAirFilm * 1007.0 * 0.84);
    return hMass * waterActivity * dRhoV * L_VAP;
  }

  function powerToNearestLevel(powerW) {
    var best = 0;
    var bestDist = Math.abs(powerW - STOVE_POWERS_W[0]);
    for (var i = 1; i < STOVE_POWERS_W.length; i++) {
      var d = Math.abs(powerW - STOVE_POWERS_W[i]);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    }
    return best;
  }

  function createSimulation(kb, opts) {
    opts = opts || {};
    var tc = kb.metadata.thermal_constants;
    var cut = findById(kb.cuts, opts.cutId || 'ribeye');
    var grade = findById(kb.marbling_grades.normalized_tiers, opts.gradeId || 'aus_m3');
    var pan = findById(kb.cookware_profiles, opts.panId || 'cast_iron');
    var surfaceState = findById(kb.prep_and_surface_moisture.surface_states, opts.surfaceStateId || 'pat_dry');
    var oil = null;
    if (opts.oilId && opts.oilId !== 'none') {
      oil = findById(kb.cooking_fats_and_oils, opts.oilId);
    } else if (opts.oilId !== 'none') {
      oil = findById(kb.cooking_fats_and_oils, 'canola_oil');
    }
    var butterData = findById(kb.cooking_fats_and_oils, 'unsalted_butter');
    var placementBuffers = kb.aromatics_and_extraction.placement_thermal_buffers;
    var fatCapCfg = kb.fat_cap_rendering || {
      char_onset_temp_c: 225.0,
      rendered_tallow_smoke_point_c: 205.0,
      rendered_tallow_h_contact_w_m2_k: 460.0,
      fat_cap_specific_heat_j_kg_k: 2200.0,
      impacts: {
        rendered_well: { min_rendered_pct: 75, max_char_pct: 20, crust_bonus: 6, fat_score_bonus: 10, aroma_bonus: 12 },
        under_rendered: { max_rendered_pct: 35, crust_penalty: 6, fat_score_penalty: 18, aroma_penalty: 6 },
        over_charred: { min_char_pct: 30, crust_penalty: 14, aroma_penalty: 14 }
      }
    };

    // 独立三种香料严格读取知识库参数：拍蒜、百里香、迷迭香
    var aromaticSpecs = {
      garlic: findById(kb.aromatics_and_extraction.ingredients, 'garlic_crushed_skin_on'),
      thyme: findById(kb.aromatics_and_extraction.ingredients, 'fresh_thyme'),
      rosemary: findById(kb.aromatics_and_extraction.ingredients, 'fresh_rosemary')
    };

    var thicknessMm = typeof opts.thicknessMm === 'number' ? opts.thicknessMm : cut.typical_thickness_mm.default;
    var L0 = thicknessMm / 1000.0;
    var dx = L0 / N_LAYERS;
    var geom = CUT_GEOM[cut.id] || CUT_GEOM.ribeye;
    var areaM2 = geom.area;
    var perimM = geom.perim;

    var imfPct = clamp(grade.imf_pct.default * 0.72 + cut.imf_pct.default * 0.28, 1.5, 48.0);
    var imfFrac = imfPct / 100.0;
    var rhoWet = RHO_LEAN * (1.0 - imfFrac) + RHO_FAT * imfFrac;

    var kDeltaCut = ((cut.imf_pct.default - 11.0) / 100.0) * (tc.beef_fat_conductivity_w_m_k - tc.lean_beef_conductivity_w_m_k) * 0.25;
    var kWet = clamp(grade.thermal_conductivity_w_m_k + kDeltaCut, 0.24, 0.48);
    var cpDeltaCut = ((cut.imf_pct.default - 11.0) / 100.0) * (-1500.0) * 0.25;
    var cpWet = clamp(grade.specific_heat_j_kg_k + cpDeltaCut, 2550.0, 3600.0);
    var fatMeltC = grade.fat_melting_point_c.default;

    var panHeatCap = pan.typical_mass_kg.default * pan.specific_heat_j_kg_k;
    var panEmissivity = pan.id === 'tri_ply_stainless' ? 0.42 : (pan.id === 'carbon_steel' ? 0.72 : 0.84);
    var panEnvArea = 0.145;
    var panAirH = 16.0;

    var hasInitialOil = !!oil;
    var baseHContact = (hasInitialOil ? H_CONTACT_OIL : H_CONTACT_DRY) * (cut.bone_contact_efficiency_modifier || 1.0);

    var bulkWaterDensity = rhoWet * 0.73 * (1.0 - imfFrac);
    var pellicleExtraMm = surfaceState.id === 'overnight_air_dry' ? 0.0 : 0.030;
    var surfWaterAreaKgM2 = (surfaceState.surface_water_layer_mm + pellicleExtraMm) * 1e-3 * RHO_WATER;
    var surfWaterDensityInit = surfWaterAreaKgM2 / dx;

    var initTempC = typeof opts.initialMeatTempC === 'number' ? opts.initialMeatTempC : T_START_MEAT;
    var T = new Float64Array(N_LAYERS);
    var prevT = new Float64Array(N_LAYERS);
    var maxT = new Float64Array(N_LAYERS);
    var W = new Float64Array(N_LAYERS);
    var WInit = new Float64Array(N_LAYERS);
    var fatMelted = new Float64Array(N_LAYERS);

    for (var i = 0; i < N_LAYERS; i++) {
      T[i] = initTempC;
      prevT[i] = initTempC;
      maxT[i] = initTempC;
      var w0 = (i === 0 || i === N_LAYERS - 1) ? surfWaterDensityInit : bulkWaterDensity;
      W[i] = w0;
      WInit[i] = w0;
      fatMelted[i] = 0;
    }

    var startPanTemp = typeof opts.initialPanTempC === 'number'
      ? opts.initialPanTempC
      : (pan.id === 'non_stick' ? 205.0 : 220.0);
    var initLvl = typeof opts.stoveLevel === 'number' ? clamp(Math.round(opts.stoveLevel), 0, 4) : 3;
    var initPowerW = typeof opts.stovePowerW === 'number' ? clamp(opts.stovePowerW, 0, MAX_STOVE_W) : STOVE_POWERS_W[initLvl];

    var state = {
      N: N_LAYERS,
      dt: FIXED_DT,
      L0: L0,
      L: L0,
      dx: dx,
      thicknessMm: thicknessMm,
      areaM2: areaM2,
      perimM: perimM,
      steakMassKg: rhoWet * areaM2 * L0,
      imfPct: imfPct,
      rhoWet: rhoWet,
      kWet: kWet,
      cpWet: cpWet,
      fatMeltC: fatMeltC,
      panHeatCap: panHeatCap,
      baseHContact: baseHContact,
      cut: cut,
      grade: grade,
      pan: pan,
      oil: oil,
      surfaceState: surfaceState,
      butterData: butterData,
      aromaticSpecs: aromaticSpecs,
      thermalConstants: tc,
      // 本块牛排要煎到的中心温：缺省为部位理想温，顾客点名熟度时由调用方指定
      targetCoreC: typeof opts.targetCoreC === 'number' ? opts.targetCoreC : cut.recommended_core_temp_c.ideal,

      T: T,
      prevT: prevT,
      maxT: maxT,
      layerPeakTemp: maxT, // 单一数据源：每层全程不可逆最高峰值温度
      W: W,
      WInit: WInit,
      fatMelted: fatMelted,
      panTemp: startPanTemp,
      prevPanTemp: startPanTemp,
      stoveLevel: powerToNearestLevel(initPowerW),
      stovePowerW: initPowerW,
      mode: 'sear',

      sideFlippedParity: 0,
      flipCount: 0,
      lastFlipTime: 0,
      searTime: 0,
      restTime: 0,
      crust: [0, 0],
      charAmt: [0, 0],
      butterAdded: false,
      butterTime: 0,
      bastingActiveTimer: 0,

      // 西冷等带厚脂肪帽部位的立煎油边与现炼牛油状态
      hasFatCapEdge: !!(cut.has_fat_cap && cut.requires_fat_cap_presear),
      posture: 'flat', // 'flat' | 'edge'
      fatCapTemp: initTempC,
      fatCapRendered: 0,
      fatCapChar: 0,
      fatCapEdgeTime: 0,
      renderedTallow: 0,
      fatCapGoldenNotified: false,

      // 独立三香料开关与各自受热/萃取/过萃累计
      aromatics: { garlic: false, thyme: false, rosemary: false },
      aromaticsAdded: false,
      aromaticsPlacement: 'atop_steak_basted',
      aromaticHotSec: { garlic: 0, thyme: 0, rosemary: 0 },
      rosemaryExtractSec: 0,
      aromaScore: 0,
      butterBurnScore: 0,
      aromaticBurnScore: 0,
      oilSmokePenalty: 0,
      oilSmoking: false,
      coatingOverheat: false,

      pullCoreTemp: initTempC,
      peakCoreTemp: initTempC,
      restPeakReached: false,
      restDownTicks: 0,

      maxFourierSeen: 0,
      surfaceBroke100Time: [null, null],
      maillardTriggered: false,
      butterGoldenNotified: false,
      aromaticBurnNotified: false
    };

    function getCoreTemp() {
      return (state.T[9] + state.T[10]) * 0.5;
    }

    function syncAromaticsFlag() {
      state.aromaticsAdded = !!(state.aromatics.garlic || state.aromatics.thyme || state.aromatics.rosemary);
    }

    function getLayerK(idx, curDx) {
      var wInit = state.WInit[idx];
      var wetFrac = wInit > 1e-9 ? clamp(state.W[idx] / wInit, 0, 1) : 0;
      var kTemp = state.kWet * (1.0 + 0.0028 * clamp(state.T[idx] - 20.0, 0.0, 75.0));
      if (idx === 0 || idx === N_LAYERS - 1) {
        var faceCrust = idx === 0 ? state.crust[0] : state.crust[1];
        var dDryM = Math.min(curDx * 0.65, (0.00028 + 0.00018 * clamp(faceCrust / 100.0, 0, 1)) * (1.0 - wetFrac));
        return curDx / (dDryM / K_CRUST_DRY + (curDx - dDryM) / kTemp);
      }
      var dryInternal = 1.0 - wetFrac;
      return kTemp * (1.0 - 0.30 * dryInternal);
    }

    function getLayerVolHeatCap(idx) {
      var wInit = state.WInit[idx];
      var wetFrac = wInit > 1e-9 ? clamp(state.W[idx] / wInit, 0, 1) : 0;
      var scale = (idx === 0 || idx === N_LAYERS - 1) ? (0.72 + 0.28 * wetFrac) : (0.82 + 0.18 * wetFrac);
      return state.rhoWet * state.cpWet * scale;
    }

    function getButterThermalState(oilTempC) {
      var list = state.butterData.basting_thermal_states;
      for (var i = 0; i < list.length; i++) {
        if (oilTempC >= list[i].temp_c.min && oilTempC <= list[i].temp_c.max) {
          return list[i];
        }
      }
      if (oilTempC > 145.0 && oilTempC < 160.0) {
        var t = (oilTempC - 145.0) / 15.0;
        return {
          stage: 'beurre_noisette_hot_edge',
          heat_transfer_coeff_w_m2_k: 400.0 - 20.0 * t,
          aroma_generation_rate: 1.0 - 0.7 * t,
          burn_rate: 0.02 + 0.38 * t
        };
      }
      if (oilTempC < 35.0) {
        return { stage: 'solid', heat_transfer_coeff_w_m2_k: H_AIR, aroma_generation_rate: 0, burn_rate: 0 };
      }
      return list[list.length - 1];
    }

    function flip() {
      if (state.mode !== 'sear') return;
      if (state.posture === 'edge') state.posture = 'flat';
      for (var i = 0; i < N_LAYERS / 2; i++) {
        var j = N_LAYERS - 1 - i;
        var tmp;
        tmp = state.T[i]; state.T[i] = state.T[j]; state.T[j] = tmp;
        tmp = state.prevT[i]; state.prevT[i] = state.prevT[j]; state.prevT[j] = tmp;
        tmp = state.maxT[i]; state.maxT[i] = state.maxT[j]; state.maxT[j] = tmp;
        tmp = state.W[i]; state.W[i] = state.W[j]; state.W[j] = tmp;
        tmp = state.WInit[i]; state.WInit[i] = state.WInit[j]; state.WInit[j] = tmp;
        tmp = state.fatMelted[i]; state.fatMelted[i] = state.fatMelted[j]; state.fatMelted[j] = tmp;
      }
      var cTmp = state.crust[0]; state.crust[0] = state.crust[1]; state.crust[1] = cTmp;
      var chTmp = state.charAmt[0]; state.charAmt[0] = state.charAmt[1]; state.charAmt[1] = chTmp;
      state.sideFlippedParity = 1 - state.sideFlippedParity;
      state.flipCount++;
      state.lastFlipTime = state.searTime;
    }

    function setStoveLevel(lvl) {
      var l = clamp(Math.round(lvl), 0, STOVE_POWERS_W.length - 1);
      state.stoveLevel = l;
      state.stovePowerW = STOVE_POWERS_W[l];
    }

    function setStovePowerW(watts) {
      var w = clamp(watts, 0, MAX_STOVE_W);
      if (w < 40) w = 0;
      state.stovePowerW = w;
      state.stoveLevel = powerToNearestLevel(w);
    }

    function addButter() {
      if (state.butterAdded || state.mode !== 'sear') return false;
      state.butterAdded = true;
      state.butterTime = state.searTime;
      var dTButter = (0.025 * 2200.0 * Math.max(0, state.panTemp - 10.0) + 0.025 * 0.16 * 334000.0) / state.panHeatCap;
      state.panTemp = Math.max(T_AMB, state.panTemp - dTButter);
      return true;
    }

    function toggleAromatic(key) {
      if (state.mode !== 'sear' || !state.aromaticSpecs[key]) return false;
      state.aromatics[key] = !state.aromatics[key];
      syncAromaticsFlag();
      return state.aromatics[key];
    }

    function setAromatic(key, enabled) {
      if (state.mode !== 'sear' || !state.aromaticSpecs[key]) return false;
      state.aromatics[key] = !!enabled;
      syncAromaticsFlag();
      return state.aromatics[key];
    }

    function addAromatics(placement) {
      if (state.mode !== 'sear') return false;
      if (placement === 'pan_oil_pool' || placement === 'atop_steak_basted') {
        state.aromaticsPlacement = placement;
      }
      state.aromatics.garlic = true;
      state.aromatics.thyme = true;
      syncAromaticsFlag();
      return true;
    }

    function toggleAromaticsPlacement() {
      state.aromaticsPlacement = state.aromaticsPlacement === 'atop_steak_basted'
        ? 'pan_oil_pool'
        : 'atop_steak_basted';
      return state.aromaticsPlacement;
    }

    function triggerBaste(durationSec) {
      if (!state.butterAdded || state.mode !== 'sear') return false;
      state.bastingActiveTimer = Math.max(state.bastingActiveTimer, durationSec || 0.85);
      return true;
    }

    function setPosture(p) {
      if (state.mode !== 'sear' || !state.hasFatCapEdge) return false;
      state.posture = p === 'edge' ? 'edge' : 'flat';
      return true;
    }

    function toggleEdgeSear() {
      if (state.mode !== 'sear' || !state.hasFatCapEdge) return 'flat';
      state.posture = state.posture === 'edge' ? 'flat' : 'edge';
      return state.posture;
    }

    function startRest() {
      state.mode = 'rest';
      state.posture = 'flat';
      state.restTime = 0;
      state.pullCoreTemp = getCoreTemp();
      state.peakCoreTemp = state.pullCoreTemp;
      state.restPeakReached = false;
      state.restDownTicks = 0;
      for (var i = 0; i < N_LAYERS; i++) state.prevT[i] = state.T[i];
    }

    // 复制一份当前牛排并立刻离火醒肉，用来推算「现在起锅，余温会到几度」，不影响正在煎的这块
    function forkToRest() {
      var fork = createSimulation(kb, opts);
      Object.keys(state).forEach(function (key) {
        var v = state[key];
        if (v instanceof Float64Array) fork.state[key].set(v);
        else if (Array.isArray(v)) fork.state[key] = v.slice();
        else if (key === 'aromatics' || key === 'aromaticHotSec') {
          for (var k in v) fork.state[key][k] = v[k];
        } else if (v === null || typeof v !== 'object') fork.state[key] = v;
      });
      fork.startRest();
      return fork;
    }

    function getCurrentFourier() {
      var maxFo = 0;
      for (var i = 0; i < N_LAYERS; i++) {
        var alpha = getLayerK(i, state.dx) / getLayerVolHeatCap(i);
        var fo = alpha * FIXED_DT / (state.dx * state.dx);
        if (fo > maxFo) maxFo = fo;
      }
      return maxFo;
    }

    function step() {
      var dt = FIXED_DT;
      var events = {
        broke100: false,
        maillardOnset: false,
        panHitButterWindow: false,
        panButterOverheat: false,
        butterGolden: false,
        oilSmokingStart: false,
        aromaticBurning: false,
        fatCapGolden: false,
        restPeakReached: false
      };

      var prevPan = state.panTemp;
      state.prevPanTemp = prevPan;
      for (var p = 0; p < N_LAYERS; p++) state.prevT[p] = state.T[p];

      var cookedFrac = 0;
      for (var c = 0; c < N_LAYERS; c++) {
        if (state.maxT[c] > 55.0) cookedFrac += clamp((state.maxT[c] - 55.0) / 25.0, 0, 1) / N_LAYERS;
      }
      var curL = state.L0 * (1.0 - 0.08 * cookedFrac);
      var curDx = curL / N_LAYERS;
      state.L = curL;
      state.dx = curDx;

      var kArr = new Float64Array(N_LAYERS);
      var capArr = new Float64Array(N_LAYERS);
      for (var i = 0; i < N_LAYERS; i++) {
        kArr[i] = getLayerK(i, curDx);
        capArr[i] = getLayerVolHeatCap(i);
        var fo = (kArr[i] / capArr[i]) * dt / (curDx * curDx);
        if (fo > state.maxFourierSeen) state.maxFourierSeen = fo;
      }

      var qBot = 0;
      var qTop = 0;
      var powerPanToSteak = 0;
      var powerBasteFromPan = 0;

      var tCavity = T_AMB + (state.panTemp - T_AMB) * 0.60;

      if (state.mode === 'sear') {
        state.searTime += dt;

        var topWetFrac = state.WInit[N_LAYERS - 1] > 1e-9 ? clamp(state.W[N_LAYERS - 1] / state.WInit[N_LAYERS - 1], 0, 1) : 0;
        var topAw = 0.12 + 0.72 * topWetFrac;
        var qTopAir = H_AIR * (T_AMB - state.T[N_LAYERS - 1])
          - radFlux(state.T[N_LAYERS - 1], T_AMB, EMISSIVITY_MEAT)
          - evapCoolFlux(state.T[N_LAYERS - 1], topAw);

        if (state.posture === 'edge' && state.hasFatCapEdge) {
          // 竖立煎油边：厚脂肪帽表层(约1.8mm)直接触锅导热化油，低导热牛脂阻隔肉心使主肉正反面悬空不拉厚灰边
          state.fatCapEdgeTime += dt;
          var capArea = clamp(state.perimM * 0.36 * curL, 0.0022, 0.0065);
          var cCap = RHO_FAT * capArea * 0.0018 * (fatCapCfg.fat_cap_specific_heat_j_kg_k || 2200.0);
          var tallowLub = clamp((state.oil ? 0.75 : 0) + state.renderedTallow * 1.4, 0, 1);
          var hCap = lerp(320.0, 480.0, tallowLub);
          var qCap = hCap * (state.panTemp - state.fatCapTemp);
          powerPanToSteak = Math.max(0, qCap * capArea);
          var qCapToMeat = 42.0 * (state.fatCapTemp - getCoreTemp());
          var dTCap = (qCap - qCapToMeat) * capArea * dt / cCap;
          state.fatCapTemp = clamp(state.fatCapTemp + dTCap, T_AMB, 310.0);

          if (state.fatCapTemp >= 115.0) {
            var renderRate = clamp((state.fatCapTemp - 110.0) / 50.0, 0.35, 1.95) * 1.45;
            state.fatCapRendered = clamp(state.fatCapRendered + renderRate * dt, 0, 100);
            state.renderedTallow = clamp(state.renderedTallow + renderRate * 0.0115 * dt, 0, 1);
            state.aromaScore = clamp(state.aromaScore + 0.14 * dt, 0, 100);
          }
          var capCharOnset = fatCapCfg.char_onset_temp_c || 225.0;
          if (state.fatCapTemp > capCharOnset) {
            state.fatCapChar = clamp(state.fatCapChar + (state.fatCapTemp - capCharOnset) * 0.28 * dt, 0, 100);
          } else if (state.fatCapRendered > 98.0 && state.fatCapTemp > 195.0) {
            state.fatCapChar = clamp(state.fatCapChar + (state.fatCapTemp - 195.0) * 0.08 * dt, 0, 100);
          }
          if (state.fatCapRendered >= 85.0 && !state.fatCapGoldenNotified) {
            state.fatCapGoldenNotified = true;
            events.fatCapGolden = true;
          }

          var botWetFracE = state.WInit[0] > 1e-9 ? clamp(state.W[0] / state.WInit[0], 0, 1) : 0;
          var botAwE = 0.12 + 0.72 * botWetFracE;
          qBot = 14.0 * (tCavity - state.T[0]) + radFlux(tCavity, state.T[0], 0.38) - evapCoolFlux(state.T[0], botAwE);
          qTop = qTopAir;
        } else {
          // 平放煎制：若无外加油但西冷已炼出天然牛油，接触换热系数按炼油量提升
          var tallowBoostH = (!state.oil && state.renderedTallow > 0)
            ? lerp(H_CONTACT_DRY, fatCapCfg.rendered_tallow_h_contact_w_m2_k || 460.0, clamp(state.renderedTallow / 0.45, 0, 1)) * (state.cut.bone_contact_efficiency_modifier || 1.0)
            : state.baseHContact;
          var hBot = state.butterAdded
            ? H_CONTACT_OIL * (state.cut.bone_contact_efficiency_modifier || 1.0)
            : tallowBoostH;
          qBot = hBot * (state.panTemp - state.T[0]);
          powerPanToSteak = qBot * state.areaM2;

          // 平放时侧边厚脂肪帽仅受温和锅腔环境影响，无法获得直接触锅高导热
          if (state.hasFatCapEdge) {
            var flatCapEq = Math.min(98.0, 68.0 + (state.panTemp - 140.0) * 0.25);
            state.fatCapTemp += (flatCapEq - state.fatCapTemp) * 0.03 * dt;
          }
        }

        var pOffset = placementBuffers[state.aromaticsPlacement].temp_offset_c;
        var aromEffTemp = state.panTemp + pOffset;
        var aromKeys = ['garlic', 'thyme', 'rosemary'];

        if (state.butterAdded && state.bastingActiveTimer > 0 && state.posture !== 'edge') {
          state.bastingActiveTimer = Math.max(0, state.bastingActiveTimer - dt);
          var bOilT = Math.max(T_AMB, state.panTemp - 4.0);
          var bState = getButterThermalState(bOilT);
          qTop = bState.heat_transfer_coeff_w_m2_k * (bOilT - state.T[N_LAYERS - 1]);
          powerBasteFromPan = Math.max(0, qTop * state.areaM2 * 0.65);

          // 三种独立香料分别按知识库萃取速率与温窗累加香气倍率
          var herbMult = 1.0;
          var activeHerbs = 0;
          for (var ai = 0; ai < aromKeys.length; ai++) {
            var ak = aromKeys[ai];
            if (!state.aromatics[ak]) continue;
            activeHerbs++;
            var spec = state.aromaticSpecs[ak];
            if (aromEffTemp >= spec.optimal_extraction_temp_c.min && aromEffTemp <= spec.optimal_extraction_temp_c.max) {
              herbMult += 0.28 * Math.min(2.0, spec.extraction_speed_multiplier);
            }
          }
          // 合理多选组合奖励
          if (activeHerbs >= 2) herbMult += 0.12;

          if (bState.aroma_generation_rate > 0) {
            state.aromaScore = clamp(state.aromaScore + bState.aroma_generation_rate * herbMult * 2.5 * dt, 0, 100);
          }
          if (bState.stage === 'beurre_noisette_golden' && !state.butterGoldenNotified) {
            state.butterGoldenNotified = true;
            events.butterGolden = true;
          }
        } else {
          qTop = qTopAir;
        }

        // 即使未淋油，若在温油池或肉顶投放了香料，也以较缓速率静态释香
        if (state.aromaticsAdded && (!state.butterAdded || state.bastingActiveTimer <= 0)) {
          for (var si = 0; si < aromKeys.length; si++) {
            var sk = aromKeys[si];
            if (!state.aromatics[sk]) continue;
            var sSpec = state.aromaticSpecs[sk];
            if (aromEffTemp >= sSpec.optimal_extraction_temp_c.min && aromEffTemp <= sSpec.optimal_extraction_temp_c.max) {
              state.aromaScore = clamp(state.aromaScore + 0.35 * Math.min(2.0, sSpec.extraction_speed_multiplier) * dt, 0, 100);
            }
          }
        }

        if (state.butterAdded) {
          var bNow = getButterThermalState(state.panTemp);
          if (bNow.burn_rate > 0.05) {
            state.butterBurnScore = clamp(state.butterBurnScore + bNow.burn_rate * 4.2 * dt, 0, 100);
          }
          if (state.panTemp >= 100 && state.panTemp <= 122 && (state.searTime - state.butterTime) < 12) {
            powerBasteFromPan += 90.0;
          }
        }

        // 独立监控三种香料各自的焦苦阈值与迷迭香过萃上限
        if (state.aromaticsAdded) {
          for (var bi = 0; bi < aromKeys.length; bi++) {
            var bk = aromKeys[bi];
            if (!state.aromatics[bk]) continue;
            var bSpec = state.aromaticSpecs[bk];
            if (aromEffTemp > bSpec.burn_threshold_temp_c) {
              state.aromaticHotSec[bk] += dt;
              if (state.aromaticHotSec[bk] > bSpec.burn_exposure_limit_s * 0.25) {
                state.aromaticBurnScore = clamp(state.aromaticBurnScore + 3.0 * dt, 0, 100);
                if (!state.aromaticBurnNotified) {
                  state.aromaticBurnNotified = true;
                  events.aromaticBurning = true;
                }
              }
            }
            if (bk === 'rosemary' && bSpec.over_extraction_limit_s && aromEffTemp >= bSpec.optimal_extraction_temp_c.min) {
              state.rosemaryExtractSec += dt;
              if (state.rosemaryExtractSec > bSpec.over_extraction_limit_s) {
                state.aromaticBurnScore = clamp(state.aromaticBurnScore + 1.2 * dt, 0, 100);
              }
            }
          }
        }

        // 锅具能量守恒：连续 0–2100W 燃气功率
        var pStove = state.stovePowerW;
        var hPanEff = pStove < 40 ? 25.0 : panAirH;
        var qPanLoss = hPanEff * (state.panTemp - T_AMB) + radFlux(state.panTemp, T_AMB, panEmissivity);
        var pPanLoss = qPanLoss * panEnvArea;
        var dTPan = (pStove - pPanLoss - powerPanToSteak - powerBasteFromPan) * dt / state.panHeatCap;
        state.panTemp = clamp(state.panTemp + dTPan, T_AMB, 330.0);

        var prevSmoke = state.oilSmoking;
        var activeSmokePt = state.butterAdded
          ? state.butterData.smoke_point_c.default
          : (state.oil ? state.oil.smoke_point_c.default : (state.renderedTallow >= 0.25 ? (fatCapCfg.rendered_tallow_smoke_point_c || 205.0) : 265.0));
        state.oilSmoking = state.panTemp > activeSmokePt;
        if (state.oilSmoking) {
          state.oilSmokePenalty = clamp(state.oilSmokePenalty + (state.panTemp - activeSmokePt) * 0.08 * dt, 0, 35);
          if (!prevSmoke) events.oilSmokingStart = true;
        }
        state.coatingOverheat = state.pan.id === 'non_stick' && state.panTemp > state.pan.max_safe_temp_c;

        if (prevPan > 145.0 && state.panTemp <= 145.0 && !state.butterAdded) {
          events.panHitButterWindow = true;
        }
        if (prevPan < 158.0 && state.panTemp >= 158.0 && (state.butterAdded || state.aromaticsAdded)) {
          events.panButterOverheat = true;
        }
      } else {
        state.restTime += dt;
        var restAw = 0.99;
        qBot = H_AIR * (T_AMB - state.T[0])
          - radFlux(state.T[0], T_AMB, EMISSIVITY_MEAT)
          - evapCoolFlux(state.T[0], restAw);
        qTop = H_AIR * (T_AMB - state.T[N_LAYERS - 1])
          - radFlux(state.T[N_LAYERS - 1], T_AMB, EMISSIVITY_MEAT)
          - evapCoolFlux(state.T[N_LAYERS - 1], restAw);
      }

      var nextT = new Float64Array(N_LAYERS);
      var sideRatio = (state.perimM * curDx) / state.areaM2;

      for (var k = 0; k < N_LAYERS; k++) {
        var qIn = 0;
        var qOut = 0;
        if (k === 0) {
          qIn = qBot;
        } else {
          var kLeft = (2.0 * kArr[k - 1] * kArr[k]) / (kArr[k - 1] + kArr[k]);
          qIn = kLeft * (state.T[k - 1] - state.T[k]) / curDx;
        }
        if (k === N_LAYERS - 1) {
          qOut = -qTop;
        } else {
          var kRight = (2.0 * kArr[k] * kArr[k + 1]) / (kArr[k] + kArr[k + 1]);
          qOut = kRight * (state.T[k] - state.T[k + 1]) / curDx;
        }

        var qSide = 0;
        if (state.mode === 'sear') {
          qSide = (18.0 * (tCavity - state.T[k]) + radFlux(tCavity, state.T[k], 0.45)) * sideRatio;
        } else {
          qSide = (H_AIR * (T_AMB - state.T[k])
            - radFlux(state.T[k], T_AMB, EMISSIVITY_MEAT)
            - evapCoolFlux(state.T[k], 0.99)) * sideRatio;
        }

        var cArea = capArr[k] * curDx;
        var dEArea = (qIn - qOut + qSide) * dt;
        var tCand = state.T[k] + dEArea / cArea;

        if (tCand >= tc.boiling_point_clamp_c && state.W[k] > 0) {
          var excessE = (tCand - tc.boiling_point_clamp_c) * cArea;
          var evapMassArea = excessE / L_VAP;
          var availMassArea = state.W[k] * curDx;
          if (evapMassArea <= availMassArea) {
            state.W[k] = Math.max(0, (availMassArea - evapMassArea) / curDx);
            tCand = tc.boiling_point_clamp_c;
          } else {
            var leftoverE = excessE - availMassArea * L_VAP;
            state.W[k] = 0;
            tCand = tc.boiling_point_clamp_c + leftoverE / cArea;
          }
        }

        nextT[k] = tCand;
      }

      var bottomPhysIdx = state.sideFlippedParity;
      var prevBotT = state.T[0];
      for (var m = 0; m < N_LAYERS; m++) {
        state.T[m] = nextT[m];
        if (nextT[m] > state.maxT[m]) state.maxT[m] = nextT[m];
        if (nextT[m] >= state.fatMeltC) {
          var meltRate = clamp((nextT[m] - state.fatMeltC) / 14.0, 0.08, 1.5) * 0.032;
          state.fatMelted[m] = clamp(state.fatMelted[m] + meltRate * dt, 0, 1);
        }
      }

      if (state.mode === 'sear') {
        if (state.posture === 'flat') {
          var botT = state.T[0];
          if (prevBotT <= tc.boiling_point_clamp_c + 0.5 && botT > tc.boiling_point_clamp_c + 0.5) {
            if (state.surfaceBroke100Time[bottomPhysIdx] === null) {
              state.surfaceBroke100Time[bottomPhysIdx] = state.searTime;
              events.broke100 = true;
            }
          }

          if (botT >= tc.maillard_onset_c) {
            if (!state.maillardTriggered) {
              state.maillardTriggered = true;
              events.maillardOnset = true;
            }
            var mRate;
            if (botT < tc.maillard_rapid_range_c.min) {
              mRate = 0.55 + 1.15 * ((botT - tc.maillard_onset_c) / (tc.maillard_rapid_range_c.min - tc.maillard_onset_c));
            } else if (botT <= tc.maillard_rapid_range_c.max) {
              mRate = 2.15;
            } else {
              mRate = 2.35;
            }
            state.crust[0] = clamp(state.crust[0] + mRate * state.surfaceState.crust_modifier * dt, 0, 100);
          }

          if (botT > tc.pyrolysis_charring_onset_c) {
            state.charAmt[0] = clamp(state.charAmt[0] + (botT - tc.pyrolysis_charring_onset_c) * 0.22 * dt, 0, 100);
          } else if (state.crust[0] > 97.0 && botT > 195.0) {
            state.charAmt[0] = clamp(state.charAmt[0] + (botT - 195.0) * 0.04 * dt, 0, 100);
          }
        }
      } else {
        var cNow = getCoreTemp();
        if (cNow > state.peakCoreTemp + 0.002) {
          state.peakCoreTemp = cNow;
          state.restDownTicks = 0;
        } else if (state.restTime >= 25.0) {
          state.restDownTicks++;
          if (!state.restPeakReached && (cNow <= state.peakCoreTemp - 0.04 || state.restDownTicks >= 12)) {
            state.restPeakReached = true;
            events.restPeakReached = true;
          }
        }
      }

      return events;
    }

    function getGrayBandMm() {
      var thr = tc.gray_band_threshold_c;
      var count = 0;
      for (var i = 0; i < N_LAYERS; i++) {
        var isCrustSkin = (i === 0 || i === N_LAYERS - 1) && state.maxT[i] >= 130.0;
        if (!isCrustSkin && state.maxT[i] > thr) count++;
      }
      return (count * state.thicknessMm / N_LAYERS) * 0.5;
    }

    function getDonenessInfo(coreC) {
      var levels = kb.doneness_windows.levels;
      if (coreC < 48.0) {
        return { id: 'blue_rare', name_zh: '近生', color_hex: '#7A1C24' };
      }
      for (var i = 0; i < levels.length; i++) {
        var lv = levels[i];
        var nextMin = i + 1 < levels.length ? levels[i + 1].final_core_temp_c.min : 999;
        var upper = (lv.final_core_temp_c.max + nextMin) * 0.5;
        if (coreC <= upper || i === levels.length - 1) {
          return lv;
        }
      }
      return levels[levels.length - 1];
    }

    function getGradeStamp(total) {
      if (total >= 95) return 'S';
      if (total >= 90) return 'A+';
      if (total >= 85) return 'A';
      if (total >= 78) return 'B+';
      if (total >= 70) return 'B';
      if (total >= 55) return 'C';
      if (total >= 35) return 'D';
      return 'D-';
    }

    function pickRoast(total, coreMax, grayMm, sGray, avgChar, butterBurn, aromBurn) {
      if (coreMax < 40.0) {
        return '这牛排再晚点送医，就要自己跑回草原了';
      }
      if (coreMax > 72.0 || avgChar > 35.0) {
        return '恭喜成功炼成一块耐嚼的优质活性炭';
      }
      if (butterBurn > 30.0 || aromBurn > 25.0) {
        return '锅温拉满炼焦蒜，苦得米其林主厨连夜辞职';
      }
      var fImpR = (fatCapCfg && fatCapCfg.impacts) || {};
      var overCharMin = (fImpR.over_charred && fImpR.over_charred.min_char_pct) || 30.0;
      var underRendMax = (fImpR.under_rendered && fImpR.under_rendered.max_rendered_pct) || 35.0;
      if (state.hasFatCapEdge && state.fatCapChar >= overCharMin) {
        return '西冷油边炼过头焦黑了，苦味抢了肉香';
      }
      if (state.hasFatCapEdge && state.fatCapRendered < underRendMax && total < 90) {
        return '西冷厚油边没立着煎，嚼起来像白橡皮筋';
      }
      if (total >= 90) {
        return '刀落粉心、灰边如纸，后厨主厨的位置让给你';
      }
      if (grayMm > 5.0 && sGray < 82) {
        return '外层橡胶鞋底，中间勉强还能抢救一下';
      }
      if (total >= 78) {
        return '火候相当老道，离封神只差临门一勺油';
      }
      if (total >= 55) {
        return '能吃但不够惊艳，下次勤翻面少发呆';
      }
      return '牛要是知道自己最后煎成这样，估计会气活';
    }

    function evaluateResult(slicedEarly) {
      var coreMax = (state.layerPeakTemp[9] + state.layerPeakTemp[10]) * 0.5;
      var targetCore = state.targetCoreC;
      var grayMm = getGrayBandMm();
      var avgCrust = (state.crust[0] + state.crust[1]) * 0.5;
      var avgChar = (state.charAmt[0] + state.charAmt[1]) * 0.5;

      // 六维独立评分：熟度、焦壳、灰边、融脂、香气、汁水（与视觉切面共用同一套峰值温与焦壳积分）
      var diffCore = Math.abs(coreMax - targetCore);
      var sDoneness = Math.round(clamp(100 - diffCore * 8.5, 5, 100));

      var crustBase = avgCrust >= 65 ? 100 : (avgCrust / 65.0) * 100;
      var sCrust = Math.round(clamp(crustBase - avgChar * 1.25 - state.oilSmokePenalty * 0.8, 5, 100));

      var idealGray = Math.max(2.6, state.thicknessMm * 0.165);
      var sGray = Math.round(clamp(100 - Math.max(0, grayMm - idealGray) * 14.0, 5, 100));

      var meltSum = 0;
      for (var i = 2; i < N_LAYERS - 2; i++) meltSum += state.fatMelted[i];
      var meltRatio = meltSum / (N_LAYERS - 4);
      var sFat = Math.round(clamp(25 + meltRatio * 75, 10, 100));

      var sAroma;
      if (!state.grade.butter_basting_recommended && !state.butterAdded) {
        var herbBonus = state.aromaticsAdded ? Math.min(8, state.aromaScore * 0.25) : 0;
        sAroma = Math.round(clamp(88 + herbBonus - state.oilSmokePenalty * 0.8 - state.aromaticBurnScore * 0.85, 20, 98));
      } else {
        sAroma = Math.round(clamp(20 + state.aromaScore * 0.8 - state.butterBurnScore * 0.9 - state.aromaticBurnScore * 0.85, 5, 100));
      }

      // 仅对带可立煎厚脂肪帽的部位（如西冷）按知识库 fat_cap_rendering.impacts 联动评分
      if (state.hasFatCapEdge && fatCapCfg && fatCapCfg.impacts) {
        var rw = fatCapCfg.impacts.rendered_well;
        var ur = fatCapCfg.impacts.under_rendered;
        var oc = fatCapCfg.impacts.over_charred;
        if (oc && state.fatCapChar >= oc.min_char_pct) {
          sCrust = Math.round(clamp(sCrust - oc.crust_penalty, 5, 100));
          sAroma = Math.round(clamp(sAroma - oc.aroma_penalty, 5, 100));
        } else if (rw && state.fatCapRendered >= rw.min_rendered_pct && state.fatCapChar < rw.max_char_pct) {
          sCrust = Math.round(clamp(sCrust + rw.crust_bonus, 5, 100));
          sFat = Math.round(clamp(sFat + rw.fat_score_bonus, 10, 100));
          sAroma = Math.round(clamp(sAroma + rw.aroma_bonus, 5, 100));
        } else if (ur && state.fatCapRendered < ur.max_rendered_pct) {
          sCrust = Math.round(clamp(sCrust - ur.crust_penalty, 5, 100));
          sFat = Math.round(clamp(sFat - ur.fat_score_penalty, 10, 100));
          sAroma = Math.round(clamp(sAroma - ur.aroma_penalty, 5, 100));
        }
      }

      var over68 = 0;
      for (var j = 1; j < N_LAYERS - 1; j++) {
        if (state.layerPeakTemp[j] > tc.severe_moisture_squeeze_c) over68++;
      }
      var squeezePen = Math.max(0, (over68 / (N_LAYERS - 2)) - 0.25) * 65.0;
      var earlyPen = slicedEarly ? 28.0 : 0.0;
      var dryBonus = state.surfaceState.water_retention_bonus_pct || 0;
      var sJuice = Math.round(clamp(100 - squeezePen - earlyPen + dryBonus - (state.coatingOverheat ? 10 : 0), 10, 100));

      var total = Math.round(
        sDoneness * 0.26 +
        sCrust * 0.18 +
        sGray * 0.14 +
        sFat * 0.14 +
        sAroma * 0.14 +
        sJuice * 0.14
      );
      var doneness = getDonenessInfo(coreMax);
      var centerColorRgb = donenessColorFromPeakTemp(kb, coreMax);
      var stamp = getGradeStamp(total);
      var roast = pickRoast(total, coreMax, grayMm, sGray, avgChar, state.butterBurnScore, state.aromaticBurnScore);

      return {
        total: total,
        stamp: stamp,
        roast: roast,
        doneness: doneness,
        centerColorRgb: centerColorRgb,
        coreMax: coreMax,
        targetCore: targetCore,
        grayMm: grayMm,
        carryoverC: Math.max(0, state.peakCoreTemp - state.pullCoreTemp),
        avgCrust: avgCrust,
        avgChar: avgChar,
        hasFatCapEdge: state.hasFatCapEdge,
        fatCapRendered: state.fatCapRendered,
        fatCapChar: state.fatCapChar,
        renderedTallow: state.renderedTallow,
        dims: [
          { label: '熟度', score: sDoneness },
          { label: '焦壳', score: sCrust },
          { label: '灰边', score: sGray },
          { label: '融脂', score: sFat },
          { label: '香气', score: sAroma },
          { label: '汁水', score: sJuice }
        ]
      };
    }

    return {
      state: state,
      getCoreTemp: getCoreTemp,
      getGrayBandMm: getGrayBandMm,
      getCurrentFourier: getCurrentFourier,
      getButterThermalState: getButterThermalState,
      getDonenessInfo: getDonenessInfo,
      flip: flip,
      setPosture: setPosture,
      toggleEdgeSear: toggleEdgeSear,
      setStoveLevel: setStoveLevel,
      setStovePowerW: setStovePowerW,
      addButter: addButter,
      toggleAromatic: toggleAromatic,
      setAromatic: setAromatic,
      addAromatics: addAromatics,
      toggleAromaticsPlacement: toggleAromaticsPlacement,
      triggerBaste: triggerBaste,
      startRest: startRest,
      forkToRest: forkToRest,
      step: step,
      evaluateResult: evaluateResult
    };
  }

  return {
    N_LAYERS: N_LAYERS,
    FIXED_DT: FIXED_DT,
    MAX_STOVE_W: MAX_STOVE_W,
    STOVE_POWERS_W: STOVE_POWERS_W,
    STOVE_NAMES_ZH: STOVE_NAMES_ZH,
    hexToRgb: hexToRgb,
    donenessColorFromPeakTemp: donenessColorFromPeakTemp,
    crustColorFromState: crustColorFromState,
    createSimulation: createSimulation
  };
});
    return module.exports;
  })();
  /* __EMBED_PHYSICS_END__ */

  /* __EMBED_PLAY_START__ */
  var SteakPace = (function () {
    var module = { exports: {} };
/* ============================================================================
 * 烹饪节奏：默认快进，遇到需要玩家留意的提示就减速，随后自己恢复
 * 纯逻辑，不碰画布与物理；由 scripts/build.mjs 内嵌进 game.js
 * ============================================================================ */
'use strict';

var CRUISE = { sear: 4, rest: 15 };
var NEAR_SCALE = 2;       // 临近起锅：仍然推进，但留出反应时间
var NOTICE_SEC = 2.5;     // 普通提示的减速时长（真实秒）

function createPace() {
  var stage = 'sear';
  var auto = true;        // 玩家是否允许自动快进
  var pressed = false;    // 按住按钮临时快进
  var slowLeft = 0;
  var near = false;
  var stopped = false;

  function cruise() { return near ? NEAR_SCALE : CRUISE[stage]; }

  function scale() {
    if (pressed) return cruise();
    if (!auto || stopped || slowLeft > 0) return 1;
    return cruise();
  }

  return {
    reset: function (nextStage, leadSec) {
      stage = nextStage;
      slowLeft = leadSec || 0;
      near = false;
      stopped = false;
      pressed = false;
    },
    tick: function (dt) {
      if (slowLeft > 0) slowLeft = Math.max(0, slowLeft - dt);
    },
    scale: scale,
    press: function (on) { pressed = !!on; },
    toggle: function () {
      if (scale() > 1) {
        auto = false;
      } else {
        auto = true;
        stopped = false;
        slowLeft = 0;
      }
    },
    // kind: 'notice' 减速片刻 | 'near' 之后只以 2 倍前进 | 'final' 停在 1 倍
    // 返回是否真的从快进降了下来，供调用方决定要不要响提示音
    brake: function (kind) {
      var wasFast = scale() > 1;
      if (kind === 'final') stopped = true;
      else slowLeft = NOTICE_SEC;
      if (kind === 'near') near = true;
      pressed = false;
      return wasFast;
    }
  };
}

module.exports = { createPace: createPace, CRUISE: CRUISE };
    return module.exports;
  })();
  var SteakFirstOrder = (function () {
    var module = { exports: {} };
/* ============================================================================
 * 第一单「试刀单」：打开游戏时牛排已在锅里，玩家只做四个动作
 *   翻面 → 关火 → 下黄油 → 看余温预测起锅
 * 火力由主厨代管，轮到玩家时物理时间暂停等待；由 scripts/build.mjs 内嵌进 game.js
 * ============================================================================ */
'use strict';

var ORDER = {
  guest: '三分熟，别煎老了',
  targetC: 55.5,
  windowC: [52.5, 58.5],    // 结算会标成「三分熟」的中心温范围
  bestC: [54, 57],          // 其中最稳的正中段
  forcePullC: 64,           // 预测余温到这里还不起锅，主厨代为起锅
  sim: {
    cutId: 'ribeye',
    gradeId: 'aus_m6',
    panId: 'tri_ply_stainless',
    oilId: 'canola_oil',
    surfaceStateId: 'pat_dry',
    thicknessMm: 20,
    initialPanTempC: 200,
    targetCoreC: 55.5
  }
};

var PRECOOK = { watts: 700, sec: 90 };
var HEAT = { watts: 1500, sec: 20 };
var BUTTER_PAN_C = 155;
var BASTE_SEC = 10;
var BASTE_TAIL_SEC = 40;    // 等待起锅期间继续勺淋的时长

// 每个节拍的物理时间倍率；0 表示停下来等玩家
var BEAT_SCALE = { flip: 0, heat: 4, off: 0, cool: 9, butter: 0, baste: 4, pull: 2, done: 1 };

function createFirstOrder(SI, KB) {
  var sim = SI.createSimulation(KB, ORDER.sim);
  var st = sim.state;
  sim.setStovePowerW(PRECOOK.watts);
  while (st.searTime < PRECOOK.sec) sim.step();

  var beat = 'flip';
  var beatAt = st.searTime;
  var beatPanC = st.panTemp;
  var fork = null;
  var forecast = null;

  function enter(next) {
    beat = next;
    beatAt = st.searTime;
    beatPanC = st.panTemp;
  }

  // 黄油下锅后把锅温稳在榛果香气的温区
  function holdButterHeat() {
    sim.setStovePowerW(st.panTemp > 142 ? 250 : (st.panTemp < 136 ? 1300 : 800));
  }

  return {
    sim: sim,
    order: ORDER,
    beat: function () { return beat; },
    scale: function () { return BEAT_SCALE[beat]; },
    forecast: function () { return forecast; },
    // 自动节拍走到几成（0–1），用来告诉玩家下一步还要等多久
    progress: function () {
      var spent = st.searTime - beatAt;
      if (beat === 'heat') return Math.min(1, spent / HEAT.sec);
      if (beat === 'baste') return Math.min(1, spent / BASTE_SEC);
      if (beat === 'cool') return Math.max(0, Math.min(1, (beatPanC - st.panTemp) / (beatPanC - BUTTER_PAN_C)));
      return 1;
    },

    // 牛排夹把牛排翻过来的那一刻由游戏调用（翻面本身由游戏执行）
    flipped: function () {
      if (beat !== 'flip') return;
      sim.setStovePowerW(HEAT.watts);
      enter('heat');
    },

    act: function (name) {
      if (name !== beat) return false;
      if (name === 'off') {
        sim.setStovePowerW(0);
        enter('cool');
        return true;
      }
      if (name === 'butter') {
        sim.setAromatic('garlic', true);
        sim.setAromatic('thyme', true);
        sim.addButter();
        enter('baste');
        return true;
      }
      if (name === 'pull') {
        enter('done');
        return true;
      }
      return false;
    },

    // 煎制阶段每走一个物理步调用一次
    afterStep: function () {
      var spent = st.searTime - beatAt;
      if (beat === 'heat' && spent >= HEAT.sec) {
        enter('off');
      } else if (beat === 'cool' && st.panTemp <= BUTTER_PAN_C) {
        enter('butter');
      } else if (beat === 'baste') {
        holdButterHeat();
        sim.triggerBaste(0.3);
        if (spent >= BASTE_SEC) enter('pull');
      } else if (beat === 'pull') {
        holdButterHeat();
        if (spent < BASTE_TAIL_SEC) sim.triggerBaste(0.3);
      }
    },

    // 推算「现在起锅，余温会到几度」。一次推算约需上千步，分摊到多帧避免卡顿
    tickForecast: function (maxSteps) {
      if (beat !== 'baste' && beat !== 'pull') return;
      if (!fork) fork = sim.forkToRest();
      for (var i = 0; i < maxSteps && !fork.state.restPeakReached; i++) fork.step();
      if (fork.state.restPeakReached) {
        forecast = fork.state.peakCoreTemp;
        fork = null;
      }
    },

    mustPull: function () { return beat === 'pull' && forecast !== null && forecast >= ORDER.forcePullC; },

    verdict: function (coreMaxC) {
      if (coreMaxC < ORDER.windowC[0]) return 'under';
      return coreMaxC >= ORDER.windowC[1] ? 'over' : 'hit';
    }
  };
}

module.exports = { createFirstOrder: createFirstOrder, ORDER: ORDER };
    return module.exports;
  })();
  var SteakLossReason = (function () {
    var module = { exports: {} };
/* ============================================================================
 * 结算页那一句「主要差在……」：找出得分最低的一项，再按评分公式找出扣分最多的原因
 * 公式见 physics/si_engine.js 的 evaluateResult，两处要一起改；由 scripts/build.mjs 内嵌进 game.js
 * ============================================================================ */
'use strict';

// list: [[扣了多少分, 说法], ...]，返回扣得最多的那条说法
function biggest(list) {
  return list.reduce(function (a, b) { return b[0] > a[0] ? b : a; })[1];
}

var WHY = {
  '熟度': function (r) {
    var gap = Math.abs(r.coreMax - r.targetCore).toFixed(1);
    return '中心' + (r.coreMax < r.targetCore ? '低' : '高') + '了 ' + gap + '℃';
  },
  '焦壳': function (r, st) {
    return biggest([
      [100 - Math.min(100, r.avgCrust / 65 * 100), '表皮上色不够'],
      [r.avgChar * 1.25, '表皮煎糊了'],
      [st.oilSmokePenalty * 0.8, '锅太热，油一直在冒烟']
    ]);
  },
  '灰边': function () { return '外圈煎老的一层偏厚'; },
  '融脂': function (r, st) {
    return st.hasFatCapEdge && st.fatCapRendered < 35 ? '侧面的油边没煎化' : '里面的油花还没化开';
  },
  '香气': function (r, st) {
    if (!st.butterAdded) return st.oilSmokePenalty > 8 ? '油烟盖住了肉香' : '没下黄油，香味不够';
    return biggest([
      [80 - Math.min(100, st.aromaScore) * 0.8, '黄油没淋够'],
      [st.butterBurnScore * 0.9, '黄油烧苦了'],
      [st.aromaticBurnScore * 0.85, '香料烧苦了']
    ]);
  },
  '汁水': function (r) { return r.slicedEarly ? '切早了，肉汁流走了' : '外层太热，肉汁挤干了'; }
};

function lossLine(report, st) {
  var worst = report.dims.reduce(function (a, b) { return b.score < a.score ? b : a; });
  if (worst.score >= 90) return '六项都在 90 分以上';
  return '主要差在' + worst.label + ' ' + worst.score + ' 分：' + WHY[worst.label](report, st);
}

module.exports = { lossLine: lossLine };
    return module.exports;
  })();
  var SteakModel = (function () {
    var module = { exports: {} };
/* ============================================================================
 * 牛排模型：按部位生成轮廓、肌肉分区、脂肪与表面起伏，再打光上色成像素
 *   buildTop    几何与材质，只跟部位、油花、尺寸有关，算一次
 *   shadeTop    按焦壳、焦糊、湿润程度上色，焦壳变化时重算
 *   shadeSlab   切面，以及西冷立煎时的侧立断面
 * 纯计算，不碰画布；由 scripts/build.mjs 内嵌进 game.js
 * ============================================================================ */
'use strict';

var TAU2 = Math.PI * 2;

/* ---------- 噪声 ---------- */
var LAT = (function () {
  var t = new Float32Array(65536);
  var s = 20261223;
  for (var i = 0; i < t.length; i++) {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    t[i] = (s >>> 8) / 0x7fffff;
  }
  return t;
})();

function noise(x, y) {
  var xi = Math.floor(x);
  var yi = Math.floor(y);
  var fx = x - xi;
  var fy = y - yi;
  fx = fx * fx * (3 - 2 * fx);
  fy = fy * fy * (3 - 2 * fy);
  var x0 = xi & 255;
  var x1 = (xi + 1) & 255;
  var y0 = (yi & 255) << 8;
  var y1 = ((yi + 1) & 255) << 8;
  var a = LAT[y0 + x0];
  var c = LAT[y1 + x0];
  a += (LAT[y0 + x1] - a) * fx;
  c += (LAT[y1 + x1] - c) * fx;
  return a + (c - a) * fy;
}

function fbm(x, y) {
  return noise(x, y) * 0.55 + noise(x * 2.1 + 31, y * 2.1 + 17) * 0.29 + noise(x * 4.3 + 7, y * 4.3 + 53) * 0.16;
}

function sat(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
function step(a, b, v) { v = sat((v - a) / (b - a)); return v * v * (3 - 2 * v); }
function mix(a, b, t) { return a + (b - a) * t; }

/* ---------- 轮廓 ----------
 * 归一化坐标：u = x / rx，v = y / ry，y 向下。控制点照各部位横切肉排的外形取 */
var OUTLINES = {
  // 眼肉：上方老饕盖肉鼓起，右侧肉尾处内凹
  ribeye: [[-0.99, 0.06], [-0.95, -0.40], [-0.66, -0.80], [-0.18, -0.98], [0.30, -0.95], [0.68, -0.78], [0.93, -0.46], [0.90, -0.12], [1.03, 0.20], [0.90, 0.62], [0.50, 0.90], [0.02, 0.92], [-0.46, 0.88], [-0.84, 0.56]],
  // 西冷：上缘平直带脂肪帽，一头厚一头收尖
  striploin: [[-1.08, 0.16], [-0.98, -0.22], [-0.60, -0.58], [-0.06, -0.72], [0.48, -0.78], [0.90, -0.70], [1.06, -0.32], [1.03, 0.20], [0.84, 0.62], [0.42, 0.82], [-0.06, 0.74], [-0.50, 0.62], [-0.90, 0.44]],
  // 菲力：近圆，边上有侧链肉的小凹口
  filet_mignon: [[-0.66, 0.06], [-0.63, -0.46], [-0.36, -0.88], [0.04, -0.98], [0.42, -0.86], [0.66, -0.46], [0.70, 0.06], [0.60, 0.56], [0.30, 0.92], [-0.08, 0.97], [-0.34, 0.80], [-0.54, 0.58]],
  // 板腱：扁长，两头略钝
  flat_iron: [[-1.10, 0.08], [-0.96, -0.34], [-0.48, -0.58], [0.10, -0.68], [0.60, -0.62], [0.99, -0.40], [1.11, 0.00], [1.00, 0.38], [0.58, 0.58], [0.08, 0.68], [-0.46, 0.62], [-0.94, 0.44]]
};

// 主肌纤维的走向。切开页的「逆纹」刀线与它垂直，改这里要连 getSliceGuideCoords 一起改
var FIBER_ANG = 0.40;

var ANG_N = 720;
var polarCache = {};

// 闭合 Catmull-Rom 曲线转成「角度 → 半径」表
function polar(cutId) {
  if (polarCache[cutId]) return polarCache[cutId];
  var p = OUTLINES[cutId] || OUTLINES.ribeye;
  var n = p.length;
  var tab = new Float32Array(ANG_N);
  var prevA = null;
  var prevR = 0;
  for (var i = 0; i < n; i++) {
    var a = p[(i + n - 1) % n];
    var b = p[i];
    var c = p[(i + 1) % n];
    var d = p[(i + 2) % n];
    for (var k = 0; k <= 64; k++) {
      var t = k / 64;
      var t2 = t * t;
      var t3 = t2 * t;
      var x = 0.5 * (2 * b[0] + (c[0] - a[0]) * t + (2 * a[0] - 5 * b[0] + 4 * c[0] - d[0]) * t2 + (3 * b[0] - a[0] - 3 * c[0] + d[0]) * t3);
      var y = 0.5 * (2 * b[1] + (c[1] - a[1]) * t + (2 * a[1] - 5 * b[1] + 4 * c[1] - d[1]) * t2 + (3 * b[1] - a[1] - 3 * c[1] + d[1]) * t3);
      var ang = Math.atan2(y, x) / TAU2 * ANG_N;
      if (ang < 0) ang += ANG_N;
      var r = Math.sqrt(x * x + y * y);
      if (prevA !== null) {
        var da = ang - prevA;
        if (da > ANG_N / 2) da -= ANG_N;
        if (da < -ANG_N / 2) da += ANG_N;
        var m = Math.max(1, Math.ceil(Math.abs(da)));
        for (var j = 0; j <= m; j++) {
          var idx = Math.round(prevA + da * j / m);
          tab[((idx % ANG_N) + ANG_N) % ANG_N] = mix(prevR, r, j / m);
        }
      }
      prevA = ang;
      prevR = r;
    }
  }
  polarCache[cutId] = tab;
  return tab;
}

function radiusAt(tab, ang) {
  var f = ang / TAU2 * ANG_N;
  if (f < 0) f += ANG_N;
  var i = Math.floor(f);
  return mix(tab[i % ANG_N], tab[(i + 1) % ANG_N], f - i);
}

// 给投影、裁剪用的轮廓路径
function tracePath(g, cutId, rx, ry) {
  var tab = polar(cutId);
  g.beginPath();
  for (var i = 0; i < ANG_N; i += 10) {
    var a = i / ANG_N * TAU2;
    var x = Math.cos(a) * tab[i] * rx;
    var y = Math.sin(a) * tab[i] * ry;
    if (i === 0) g.moveTo(x, y);
    else g.lineTo(x, y);
  }
  g.closePath();
}

/* ---------- 油花 ----------
 * 脂肪长在肌束之间，所以按细胞边界来算：把肉切成沿纤维拉长的肌束，
 * 脂肪填在束与束的缝里，宽窄随位置变化，窄到一定程度就断开 */
var cellId = 0;

function cellGap(x, y) {
  var xi = Math.floor(x);
  var yi = Math.floor(y);
  var d1 = 9;
  var d2 = 9;
  for (var j = -1; j <= 1; j++) {
    for (var i = -1; i <= 1; i++) {
      var cx = (xi + i) & 255;
      var cy = (yi + j) & 255;
      var n = (cy << 8) + cx;
      var dx = xi + i + 0.12 + LAT[n] * 0.76 - x;
      var dy = yi + j + 0.12 + LAT[(n + 19937) & 65535] * 0.76 - y;
      var d = dx * dx + dy * dy;
      if (d < d1) { d2 = d1; d1 = d; cellId = LAT[(n + 4099) & 65535]; }
      else if (d < d2) d2 = d;
    }
  }
  return Math.sqrt(d2) - Math.sqrt(d1);
}

function marbling(x, y, grain, imf, seed) {
  var wx = fbm(x * 2.6 + seed, y * 2.6 + 9) - 0.5;
  var wy = fbm(x * 2.6 + 71, y * 2.6 + seed) - 0.5;
  var px = x + wx * 0.30 + (noise(x * 13, y * 13 + seed) - 0.5) * 0.035;
  var py = y + wy * 0.30 + (noise(x * 13 + 80, y * 13) - 0.5) * 0.035;
  var cs = Math.cos(grain);
  var sn = Math.sin(grain);
  var a = px * cs + py * sn;
  var b = -px * sn + py * cs;
  var rich = sat((imf - 4) / 27);
  var patch = step(0.28, 0.72, fbm(x * 1.5 + seed * 3, y * 1.5 + 40));
  // 粗脉：大肌束之间，断断续续
  var w1 = mix(0.10, 0.34, rich) * mix(0.15, 1.35, patch) * mix(-0.30, 1.75, noise(a * 3.1 + 90, b * 5.0 + seed * 5));
  var v = 0;
  if (w1 > 0.03) v = (1 - step(w1 * 0.3, w1, cellGap(a * 2.3 + seed, b * 4.6))) * step(0.03, 0.14, w1);
  // 细丝：小肌束之间，越肥越密
  var w2 = mix(0.10, 0.42, rich) * mix(0.35, 1.2, patch) * mix(-0.55, 1.6, noise(a * 6.0 + 20, b * 9.0 + seed));
  if (w2 > 0.04) v = Math.max(v, (1 - step(w2 * 0.1, w2, cellGap(a * 6.2 + 7, b * 13 + seed))) * mix(0.55, 0.88, rich) * step(0.04, 0.24, w2));
  return v;
}

/* ---------- 顶面几何与材质 ---------- */
// 逐行推进，好让慢机型分到几帧里算完；step 每次算一行，返回是否算完
function runRows(job, ms, now) {
  var t0 = now ? now() : 0;
  while (!job.done) {
    job.row(job.next);
    job.next++;
    if (job.next >= job.rows) {
      if (job.finish) job.finish();
      job.done = true;
    } else if (now && now() - t0 >= ms) break;
  }
  return job.done;
}

function stepTop(job, ms, now) { return runRows(job, ms, now); }
function stepSlab(job, ms, now) { return runRows(job, ms, now); }

function buildTop(cutId, imf, w, h, rx, ry, depth) {
  var job = startTop(cutId, imf, w, h, rx, ry, depth);
  runRows(job);
  return job.model;
}

function startTop(cutId, imf, w, h, rx, ry, depth) {
  var tab = polar(cutId);
  var n = w * h;
  var m = {
    w: w, h: h, depth: depth,
    kind: new Uint8Array(n),        // 0 空 | 1 顶面 | 2 侧面
    alpha: new Uint8Array(n),
    fat: new Float32Array(n),
    tone: new Float32Array(n),      // 肉色深浅
    light: new Float32Array(n),     // 大起伏受光
    rough: new Float32Array(n),     // 焦壳颗粒受光
    gloss: new Float32Array(n),
    sear: new Float32Array(n),      // 局部焦化快慢
    sideV: new Float32Array(n)
  };
  var H = new Float32Array(n);
  var G = new Float32Array(n);
  var cx = w / 2;
  var cy = (h - depth) / 2;
  var aspect = rx / ry;
  var px = 1 / ry;
  var seed = cutId === 'ribeye' ? 11 : (cutId === 'striploin' ? 23 : (cutId === 'filet_mignon' ? 37 : 53));

  function row(j) {
    for (var i = 0; i < w; i++) {
      var k = j * w + i;
      var u = (i + 0.5 - cx) / rx;
      var v = (j + 0.5 - cy) / ry;
      var ang = Math.atan2(v, u);
      var rho = Math.sqrt(u * u + v * v);
      var x = u * aspect;
      var y = v;
      var R = radiusAt(tab, ang) * (1 + (noise(x * 5 + seed, y * 5) - 0.5) * 0.030);
      if (rho > R + px * 2) continue;
      // 归一化空间换算成画面上的离边距离（以 ry 为 1）
      var ex = Math.cos(ang) * aspect;
      var ey = Math.sin(ang);
      var e = (R - rho) * Math.sqrt(ex * ex + ey * ey);
      var cover = sat(e / px + 0.5);
      if (cover <= 0) continue;
      m.kind[k] = 1;
      m.alpha[k] = Math.round(cover * 255);

      var wob = fbm(x * 2.6 + seed, y * 2.6 + 3) - 0.5;
      var fat = 0;
      var crease = 0;
      var grain = FIBER_ANG;
      var rim = 0;

      if (cutId === 'ribeye') {
        // 眼心、老饕盖肉、副肌，中间由脂肪缝隔开
        var eu = (u - 0.10) / 0.80;
        var ev = (v - 0.20) / 0.62;
        var eye = Math.sqrt(eu * eu + ev * ev) + wob * 0.20;
        var inCap = eye > 1;
        grain = inCap ? Math.atan2(ev, eu * aspect) + 1.45 : FIBER_ANG;
        var seamW = 0.030 + 0.075 * step(0.35, 0.75, noise(x * 2.2 + 5, y * 2.2 + 60)) + 0.05 * step(0.45, 0.75, u);
        var seamOn = step(0.50, 0.20, v) + step(-0.55, -0.75, u);
        var seam = (1 - step(seamW * 0.55, seamW, Math.abs(eye - 1.0))) * sat(seamOn);
        // 眼肉标志性的脂肪核，三块肌肉交汇处
        var kx = (u + 0.42 + wob * 0.2) / 0.17;
        var ky = (v + 0.30 + wob * 0.3) / 0.15;
        var kernel = 1 - step(0.62, 1.0, Math.sqrt(kx * kx + ky * ky));
        fat = Math.max(seam, kernel);
        crease = Math.exp(-Math.pow((eye - 1.0 - seamW) / 0.03, 2)) * 0.7 * sat(seamOn);
        rim = 0.050 + 0.060 * step(0.2, 0.8, noise(ang * 2.2 + 9, 4)) + 0.085 * step(0.55, 0.95, u) * step(-0.25, 0.15, v);
      } else if (cutId === 'striploin') {
        // 整条上缘脂肪帽，贴肉一侧有一条筋膜
        var capT = (0.215 + wob * 0.10) * step(-1.05, -0.55, u) * step(0.12, -0.18, v);
        rim = Math.max(0.018, capT);
        crease = capT > 0.05 ? Math.exp(-Math.pow((e - capT - 0.022) / 0.014, 2)) * 0.55 : 0;
        fat = capT > 0.05 ? Math.exp(-Math.pow((e - capT - 0.055) / 0.013, 2)) * 0.55 * step(0.35, 0.6, noise(x * 3, 8)) : 0;
      } else if (cutId === 'filet_mignon') {
        var chain = Math.abs((u + 0.40) * 0.86 + (v - 0.52) * -0.42 + wob * 0.16);
        var chainOn = step(-0.02, -0.18, u) * step(0.16, 0.38, v);
        fat = (1 - step(0.012, 0.030, chain)) * chainOn * 0.85;
        crease = Math.exp(-Math.pow((chain - 0.035) / 0.022, 2)) * chainOn * 0.8;
        rim = 0.012;
      } else {
        // 板腱：中间一条筋贯穿，油花像羽毛向两侧斜出
        var mid = v - 0.03 - 0.05 * Math.sin(u * 3.1) - wob * 0.05;
        grain = FIBER_ANG + (mid < 0 ? -0.22 : 0.22);
        var band = 0.026 + 0.018 * noise(x * 2.4, 2);
        fat = 1 - step(band * 0.6, band, Math.abs(mid));
        crease = Math.exp(-Math.pow((Math.abs(mid) - band - 0.02) / 0.018, 2)) * 0.6;
        rim = 0.014 + 0.030 * step(0.55, 0.8, noise(ang * 2.4 + 3, 7));
      }
      rim *= 0.72 + 0.7 * noise(x * 7 + 2, y * 7 + seed);
      var rimF = 1 - step(rim * 0.78, rim + px * 1.5, e);
      var isCut = cutId === 'filet_mignon' ? imf * 0.55 : imf;
      var marb = marbling(x, y, grain, isCut, seed);
      fat = sat(Math.max(fat, rimF, marb * (1 - crease)));
      m.fat[k] = fat;

      var ca = Math.cos(grain);
      var sa = Math.sin(grain);
      var ga = x * ca + y * sa;
      var gb = -x * sa + y * ca;
      var fiber = noise(ga * 5 + seed, gb * 34) * 0.6 + noise(ga * 9, gb * 62 + seed) * 0.4;
      var lump = fbm(x * 3.4 + 20, y * 3.4 + seed);
      m.tone[k] = (fiber - 0.5) * 0.55 + (lump - 0.5) * 0.9 - crease * 0.55;
      m.sear[k] = sat(0.5 + (fbm(x * 3.6 + 60, y * 3.6 + 12) - 0.5) * 1.5 + (noise(ga * 8, gb * 22 + 9) - 0.5) * 0.30 - crease * 0.25 + fat * 0.06);

      var dome = 1 - Math.exp(-e * 11);
      H[k] = dome * 0.115 + (lump - 0.5) * 0.085 + (fiber - 0.5) * 0.010 + fat * 0.012 - crease * 0.030;
      G[k] = (fbm(x * 8, y * 8 + 5) - 0.5) * 0.034 + (noise(ga * 9 + 3, gb * 26) - 0.5) * 0.010 + (noise(x * 34, y * 34) - 0.5) * 0.004;
    }
  }

  function finish() {
    // 由高度求受光：光从左上来
    var q = ry * 0.5;
    for (var jj = 1; jj < h - 1; jj++) {
      for (var ii = 1; ii < w - 1; ii++) {
        var c = jj * w + ii;
        if (m.kind[c] !== 1) continue;
        var h0 = H[c];
        var hl = m.kind[c - 1] ? H[c - 1] : h0 - 0.02;
        var hr = m.kind[c + 1] ? H[c + 1] : h0 - 0.02;
        var ht = m.kind[c - w] ? H[c - w] : h0 - 0.02;
        var hb = m.kind[c + w] ? H[c + w] : h0 - 0.02;
        var dx = (hr - hl) * q;
        var dy = (hb - ht) * q;
        var len = Math.sqrt(dx * dx + dy * dy + 1);
        m.light[c] = (0.42 * dx + 0.55 * dy + 0.72) / len;
        var gx = (m.kind[c + 1] && m.kind[c - 1]) ? (G[c + 1] - G[c - 1]) * q : 0;
        var gy = (m.kind[c + w] && m.kind[c - w]) ? (G[c + w] - G[c - w]) * q : 0;
        m.rough[c] = 0.42 * gx + 0.55 * gy;
        var sx = dx + gx * 0.55;
        var sy = dy + gy * 0.55;
        var sl = Math.sqrt(sx * sx + sy * sy + 1);
        m.gloss[c] = Math.pow(sat((0.24 * sx + 0.32 * sy + 0.915) / sl), 90);
      }
    }

    // 厚度侧面：每列从顶面下缘往下拉一段，脂肪与肉的分界顺着延伸
    for (var col = 0; col < w; col++) {
      var bottom = -1;
      for (var row = h - 1; row >= 0; row--) {
        if (m.kind[row * w + col] === 1 && m.alpha[row * w + col] > 127) { bottom = row; break; }
      }
      if (bottom < 0) continue;
      var src = Math.max(0, bottom - 2) * w + col;
      var x2 = (col - cx) / ry;
      for (var s = 1; s <= depth + 1; s++) {
        var kk = (bottom + s) * w + col;
        if (kk >= n) break;
        var sv = s / depth;
        m.kind[kk] = 2;
        m.alpha[kk] = s > depth ? 110 : 255;
        m.sideV[kk] = sat(sv);
        var bend = (noise(x2 * 3 + seed, sv * 1.4) - 0.5) * 0.10;
        var srcFat = (m.fat[src - 3] + m.fat[src + 4] + m.fat[src - 9] + m.fat[src + 10] + m.fat[src - 16] + m.fat[src + 17]) / 6;
        m.fat[kk] = Math.max(srcFat * step(1.30, 0.70, sv + bend * 4), marbling(x2 + bend, sv * depth / ry + 6, 0.25, imf * 0.6, seed + 3) * 0.7);
        m.tone[kk] = (fbm(x2 * 5 + bend * 3, sv * 1.1 + seed) - 0.5) * 1.3 + (noise(x2 * 16 + sv * 2.5, sv * 4) - 0.5) * 0.22;
        m.sear[kk] = noise(x2 * 9, sv * 3 + 20);
      }
    }
  }

  return { model: m, rows: h, next: 0, done: false, row: row, finish: finish };
}

var FAT_STOPS = [[0, 250, 230, 208], [18, 246, 218, 178], [45, 232, 176, 104], [75, 190, 116, 54], [100, 122, 66, 32]];

function fatColor(c, out) {
  for (var i = 1; i < FAT_STOPS.length; i++) {
    if (c <= FAT_STOPS[i][0] || i === FAT_STOPS.length - 1) {
      var a = FAT_STOPS[i - 1];
      var b = FAT_STOPS[i];
      var t = sat((c - a[0]) / (b[0] - a[0]));
      out[0] = mix(a[1], b[1], t);
      out[1] = mix(a[2], b[2], t);
      out[2] = mix(a[3], b[3], t);
      return;
    }
  }
}

/* ---------- 顶面上色 ----------
 * o.meatLut  Float32Array(101*3)，焦壳 0–100 对应的肉色，由物理引擎的配色函数生成
 * o.crust / o.charAmt 0–100，o.wet 0–1，o.butter，o.dry，o.fibers，o.fatExtra（脂肪额外煎香程度） */
function shadeTop(m, o, data) {
  var lut = o.meatLut;
  var fc = [0, 0, 0];
  var fr = [0, 0, 0];
  var cooked = sat(o.crust / 22);
  var rough = 0.30 + sat(o.crust / 45) * 1.15;
  var gloss = o.butter ? 0.62 : mix(o.dry ? 0.05 : 0.34, 0.24, cooked) + o.wet * 0.45;
  var fiberAmp = o.fibers ? 1.5 : 1;
  for (var k = 0, p = 0; k < m.kind.length; k++, p += 4) {
    var kind = m.kind[k];
    if (!kind) { data[p + 3] = 0; continue; }
    var tone = m.tone[k] * fiberAmp;
    var fat = m.fat[k];
    var local = o.crust * mix(mix(0.42, 0.82, sat(o.crust / 85)), 1.40, m.sear[k]);
    var r;
    var g;
    var b;
    var L;
    if (kind === 1) {
      local = local < 0 ? 0 : (local > 100 ? 100 : local);
      var li = Math.round(local) * 3;
      var shade = 1 + tone * mix(0.42, 0.26, cooked);
      r = lut[li] * shade;
      g = lut[li + 1] * shade * (1 + tone * 0.10);
      b = lut[li + 2] * shade * (1 + tone * 0.10);
      fatColor(Math.min(100, local * 0.82 + (o.fatExtra || 0)), fr);
      var fs = 1 + tone * 0.12;
      // 越细的油花越透出底下的肉色
      var fa = fat * mix(0.94, mix(0.76, 0.46, sat(o.crust / 90)), cooked);
      r = mix(r, fr[0] * fs, fa);
      g = mix(g, fr[1] * fs, fa);
      b = mix(b, fr[2] * fs, fa);
      // 焦化重的地方转成深褐，凸起处先焦，凹处留着肉汁的红褐
      var deep = step(26, 92, local) * mix(0.62, 0.34, fat);
      r *= 1 - deep * 0.36;
      g *= 1 - deep * 0.40;
      b *= 1 - deep * 0.48;
      if (o.charAmt > 4) {
        var ch = sat(o.charAmt / 80 * mix(0.3, 1.9, m.sear[k]));
        r = mix(r, 30, ch);
        g = mix(g, 18, ch);
        b = mix(b, 18, ch);
      }
      L = 0.36 + m.light[k] * 0.90 + m.rough[k] * rough;
      var sp = m.gloss[k] * gloss * 150;
      r = r * L + sp;
      g = g * L + sp * 0.93;
      b = b * L + sp * 0.82;
    } else {
      // 侧面：上下两条焦边，中间是熟成灰褐到粉红的肉
      var sv = m.sideV[k];
      var edge = Math.max(step(0.30, 0.0, sv), step(0.72, 1.0, sv));
      var c2 = Math.min(100, o.crust * mix(0.10, 0.95, edge) * mix(0.7, 1.3, m.sear[k]));
      var l2 = Math.round(c2) * 3;
      r = lut[l2];
      g = lut[l2 + 1];
      b = lut[l2 + 2];
      var gray = cooked * 0.62 * (1 - edge);
      r = mix(r, 164, gray);
      g = mix(g, 104, gray);
      b = mix(b, 84, gray);
      fatColor(c2 * 0.8 + (o.fatExtra || 0) * 0.5, fc);
      r = mix(r, fc[0], fat * 0.85);
      g = mix(g, fc[1], fat * 0.85);
      b = mix(b, fc[2], fat * 0.85);
      if (o.charAmt > 4) {
        var c3 = sat(o.charAmt / 90) * edge;
        r = mix(r, 30, c3);
        g = mix(g, 18, c3);
        b = mix(b, 18, c3);
      }
      L = (0.84 - 0.34 * sv) * (1 + tone * 0.34);
      r *= L * 1.02;
      g *= L * 0.93;
      b *= L * 0.92;
    }
    data[p] = r;
    data[p + 1] = g;
    data[p + 2] = b;
    data[p + 3] = m.alpha[k];
  }
}

/* ---------- 切面 ----------
 * o.layers  自上而下每层的 [r,g,b]；o.crust 0–100；o.imf；o.capEnd 一端留脂肪；
 * o.capBottom 0–1 底部脂肪帽占比（西冷立煎），o.capRgb 脂肪帽颜色 */
function shadeSlab(w, h, o, data) {
  runRows(startSlab(w, h, o, data));
}

function startSlab(w, h, o, data) {
  var hw = w / 2;
  var hh = h / 2;
  var asp = hw / hh;
  var N = o.layers.length;
  var pxs = 1 / hh;
  var seed = o.seed || 5;
  var crustT = o.capBottom ? 0.05 : mix(0.035, 0.085, sat(o.crust / 80));
  var cr = mix(170, 74, sat(o.crust / 85));
  var cg = mix(104, 36, sat(o.crust / 85));
  var cb = mix(66, 22, sat(o.crust / 85));
  var fc = [0, 0, 0];

  function thick(x) {
    // 上下表面各自起伏，两端收圆；真肉受热后中段微鼓、边角不对称
    var a = Math.abs(x) / asp;
    var side = x < 0 ? 0.80 : 0.86;
    var end = a > side ? Math.sqrt(Math.max(0, 1 - Math.pow((a - side) / (1 - side), 2.3))) : 1;
    return end;
  }
  function field(i, j) {
    var x = (i + 0.5 - hw) / hh;
    var y = (j + 0.5 - hh) / hh;
    var t = thick(x);
    var top = -(0.86 + (fbm(x * 1.3 + seed, 2) - 0.5) * 0.20) * t;
    var bot = (0.84 + (fbm(x * 1.5 + 40, seed) - 0.5) * 0.18) * t;
    return [x, y, top, bot];
  }

  function row(j) {
    for (var i = 0; i < w; i++) {
      var p = (j * w + i) * 4;
      var f = field(i, j);
      var x = f[0];
      var y = f[1];
      var top = f[2];
      var bot = f[3];
      var endE = (asp - Math.abs(x)) * 0.9;
      var e = Math.min(y - top, bot - y, endE);
      var cover = sat(e / pxs + 0.5);
      if (cover <= 0) { data[p + 3] = 0; continue; }

      var wob = fbm(x * 2.2 + seed, y * 2.2 + 11) - 0.5;
      var d = sat((y - top) / Math.max(0.001, bot - top) + wob * 0.045);
      // 两端也受热，颜色向表层靠
      var endHeat = step(0.34, 0.0, endE + wob * 0.12) * 0.42;
      d = d < 0.5 ? mix(d, 0.06, endHeat) : mix(d, 0.94, endHeat);
      var lf = d * (N - 1);
      var l0 = Math.floor(lf);
      var l1 = Math.min(N - 1, l0 + 1);
      var A = o.layers[l0];
      var B = o.layers[l1];
      var lt = lf - l0;
      var r = mix(A[0], B[0], lt);
      var g = mix(A[1], B[1], lt);
      var b = mix(A[2], B[2], lt);

      // 肌束断面：斜向的束状纹，束间略深
      var ga = x * 0.86 + y * 0.50;
      var gb = -x * 0.50 + y * 0.86;
      var bundle = noise(ga * 3.2 + wob * 2, gb * 12 + seed);
      var fine = noise(ga * 8, gb * 38 + 4);
      var gap = 1 - step(0.02, 0.15, Math.abs(2 * noise(ga * 2.2 + 50, gb * 8.5 + wob * 3) - 1));
      var tone = 1 + (bundle - 0.5) * 0.26 + (fine - 0.5) * 0.20 - gap * 0.13;
      // 熟成灰褐的层偏暖一点，红肉层不动
      var warm = sat(1 - (r - g) / 60);
      r *= tone * (1 + warm * 0.10);
      g *= tone * (1 + warm * 0.01);
      b *= tone * (1 - warm * 0.12);

      var fat = marbling(x * 0.95, y * 0.95, 0.52, o.imf * 0.34, seed + 8) * 0.64;
      if (o.capEnd) {
        var capE = 0.17 + wob * 0.16;
        fat = Math.max(fat, (1 - step(capE * 0.85, capE + 0.02, asp - x)));
      }
      var inCap = 0;
      if (o.capBottom) {
        var line = bot - (bot - top) * (o.capBottom + wob * 0.12);
        inCap = step(line - 0.03, line + 0.03, y);
      }
      // 油花随熟度化开，颜色偏透
      var hot = 1 - Math.abs(d - 0.5) * 2;
      fatColor(mix(34, 6, hot), fc);
      r = mix(r, fc[0], fat * 0.86);
      g = mix(g, fc[1], fat * 0.86);
      b = mix(b, fc[2], fat * 0.86);
      if (inCap > 0) {
        var ct = 1 + (fbm(x * 5, y * 7) - 0.5) * 0.30;
        r = mix(r, o.capRgb[0] * ct, inCap);
        g = mix(g, o.capRgb[1] * ct, inCap);
        b = mix(b, o.capRgb[2] * ct, inCap);
      }

      // 焦壳：厚薄不匀，外黑内金黄
      var ct2 = crustT * mix(0.55, 1.55, fbm(x * 5 + 3, (y > 0 ? 9 : 2) + y));
      var cz = 1 - step(ct2 * 0.65, ct2 * 1.35, e);
      if (cz > 0) {
        var grit = mix(0.70, 1.34, fbm(x * 11, y * 11));
        var inner = step(0, 1, e / (ct2 * 1.2));
        r = mix(r, mix(cr, cr * 1.55 + 18, inner) * grit, cz);
        g = mix(g, mix(cg, cg * 1.55 + 14, inner) * grit, cz);
        b = mix(b, mix(cb, cb * 1.30 + 6, inner) * grit, cz);
      }

      // 焦壳往里几毫米的过渡：由褐到灰，不是一刀切
      var sub = (1 - step(ct2, ct2 * 3.4, e)) * 0.42 * (1 - cz);
      r = mix(r, 138, sub);
      g = mix(g, 88, sub);
      b = mix(b, 66, sub);

      // 切面湿润的反光，零散成片
      var wet = step(0.60, 0.80, fbm(ga * 2.0 + 12, gb * 6.5 + seed)) * step(0.10, 0.30, e);
      var glint = step(0.70, 0.86, noise(ga * 9 + 30, gb * 24)) * wet;
      var L = 1.06 - (y * 0.10) - step(0.10, 0.0, e) * 0.10;
      r = r * L + glint * 52 + wet * 9;
      g = g * L + glint * 44 + wet * 5;
      b = b * L + glint * 38 + wet * 4;

      data[p] = r;
      data[p + 1] = g;
      data[p + 2] = b;
      data[p + 3] = cover * 255;
    }
  }

  return { rows: h, next: 0, done: false, row: row };
}

module.exports = { FIBER_ANG: FIBER_ANG, buildTop: buildTop, startTop: startTop, stepTop: stepTop, startSlab: startSlab, stepSlab: stepSlab, shadeTop: shadeTop, shadeSlab: shadeSlab, tracePath: tracePath };
    return module.exports;
  })();
  /* __EMBED_PLAY_END__ */

  /* __EMBED_BGM_START__ */
  var EMBEDDED_BGM_DATA_URL = '';
  /* __EMBED_BGM_END__ */

  var KB = EMBEDDED_KB;
  var SI = SteakSIPhysics;
  var TITLE = '你会煎牛排吗';
  var TAU = Math.PI * 2;
  var FIXED_SIM_DT = SI.FIXED_DT; // 0.1 s (10 Hz)

  /* =========================================================================
   * 1. 暖色厚涂插画色板与字体（规范见 DESIGN.md）
   * ========================================================================= */
  var PAL = {
    bg: '#FBB59C',         // 珊瑚色木台面
    zone: '#FFE6CE',       // 奶油色次要键与浅底
    zoneDeep: '#F2B98F',   // 杏色：进度、刻度
    zoneLip: '#D07A72',    // 奶油键底影
    ink: '#2A1E4A',        // 靛紫主文
    inkSoft: '#4B2F5C',
    inkMuted: '#6E3658',   // 梅紫说明文字
    accent: '#B81C3C',     // 番茄红主键
    accentLip: '#760F33',
    sage: '#1F6350',       // 香草绿
    sageLip: '#123F36',
    butter: '#FFC04D',
    butterLip: '#C87F24',
    stamp: '#A3152F',
    paper: '#FFF4E3',
    night: '#3B2E7E',      // 靛蓝展示面
    nightLip: '#241A55',
    teal: '#2C8C86',       // 青绿砧板
    tealLip: '#17575A',
    rack: '#CFC8EC',
    wood: '#E0563F',
    woodDark: '#8E2A3A',
    steel: '#CFC8EC',
    steelHi: '#FFFFFF'
  };

  var FONT_FAMILY = '"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif';

  function clamp(v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  }

  function lerp(a, b, t) {
    return a + (b - a) * clamp(t, 0, 1);
  }

  function lerpRgb(c1, c2, t) {
    t = clamp(t, 0, 1);
    return [
      Math.round(c1[0] + (c2[0] - c1[0]) * t),
      Math.round(c1[1] + (c2[1] - c1[1]) * t),
      Math.round(c1[2] + (c2[2] - c1[2]) * t)
    ];
  }

  function rgbStr(c, a) {
    if (a === undefined) return 'rgb(' + c[0] + ',' + c[1] + ',' + c[2] + ')';
    return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')';
  }

  function seededRand(seed) {
    var x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  }

  function findById(list, id) {
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return list[0];
  }

  /* =========================================================================
   * 2. 选材页（01）严格精简配置（底层一律通过 id 关联 v3 知识库）
   * ========================================================================= */
  var CUT_LIST = [
    { id: 'filet_mignon', label: '菲力' },
    { id: 'ribeye', label: '眼肉' },
    { id: 'striploin', label: '西冷' },
    { id: 'flat_iron', label: '板腱' }
  ].map(function (item) {
    return { id: item.id, label: item.label, data: findById(KB.cuts, item.id) };
  });

  var GRADE_LIST = [
    { id: 'aus_m3', label: '澳洲M3级' },
    { id: 'aus_m6', label: '澳洲M6级' },
    { id: 'aus_m9', label: '澳洲M9级' }
  ].map(function (item) {
    return { id: item.id, label: item.label, data: findById(KB.marbling_grades.normalized_tiers, item.id) };
  });

  var THICK_LIST = [
    { mm: 20, label: '20毫米' },
    { mm: 30, label: '30毫米' },
    { mm: 40, label: '40毫米' }
  ];

  var PAN_LIST = [
    { id: 'cast_iron', label: '铸铁锅' },
    { id: 'non_stick', label: '不粘锅' },
    { id: 'tri_ply_stainless', label: '不锈钢锅' }
  ].map(function (item) {
    return { id: item.id, label: item.label, data: findById(KB.cookware_profiles, item.id) };
  });

  var OIL_LIST = [
    { id: 'canola_oil', label: '菜籽油', data: findById(KB.cooking_fats_and_oils, 'canola_oil') },
    { id: 'extra_virgin_olive_oil', label: '橄榄油', data: findById(KB.cooking_fats_and_oils, 'extra_virgin_olive_oil') },
    { id: 'none', label: '无油干煎', data: null }
  ];

  var AROMATIC_UI = [
    { key: 'garlic', label: '拍蒜' },
    { key: 'thyme', label: '百里香' },
    { key: 'rosemary', label: '迷迭香' }
  ];

  /* =========================================================================
   * 3. Canvas 适配与微信右上角胶囊安全区
   * ========================================================================= */
  var isWechat = typeof wx !== 'undefined' && typeof wx.getSystemInfoSync === 'function';
  if (isWechat && typeof wx.setInnerAudioOption === 'function') {
    try { wx.setInnerAudioOption({ obeyMuteSwitch: false, mixWithOther: false }); } catch (_e) { /* ignore */ }
  }

  function triggerHaptic() {
    if (typeof AudioManager !== 'undefined' && AudioManager.isMuted()) return;
    if (isWechat && typeof wx.vibrateShort === 'function') {
      try { wx.vibrateShort({ type: 'light' }); } catch (_e) { /* ignore */ }
    } else if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try { navigator.vibrate(16); } catch (_e) { /* ignore */ }
    }
  }

  var canvas = document.getElementById('game') || document.querySelector('canvas');
  if (!canvas) {
    canvas = document.createElement('canvas');
    document.body.style.margin = '0';
    document.body.style.background = PAL.bg;
    document.body.style.overflow = 'hidden';
    document.body.style.touchAction = 'none';
    document.body.appendChild(canvas);
  }
  var ctx = canvas.getContext('2d');

  var world = { w: 720, h: 1280 };
  var dpr = 1;
  var fitScale = 1;
  var ox = 0;
  var oy = 0;
  var safeTopY = 176;
  var safeBottomY = 1244;
  var usableH = 1100;
  var paperTexCache = null;

  // 暖珊瑚色木台面：斜木板、木纹干笔触、窗光。只画一次，之后整张贴图
  function buildPaperTexture() {
    var off = document.createElement('canvas');
    off.width = 720;
    off.height = 1720;
    var g = off.getContext('2d');
    g.fillStyle = PAL.bg;
    g.fillRect(0, 0, off.width, off.height);

    var planks = ['#FBB59C', '#F9AC94', '#FDBFA6', '#FAB098'];
    var plankH = 172;
    g.save();
    g.translate(360, 860);
    g.rotate(-0.10);
    for (var p = -6; p < 6; p++) {
      var py = p * plankH;
      g.fillStyle = planks[(p + 8) % 4];
      g.fillRect(-520, py, 1040, plankH);
      drawDryBrush(g, -560, py + 10, 960, plankH - 20, 0, 20, 300 + p * 91, 'rgba(232,126,112,0.20)', 3.5);
      drawDryBrush(g, -560, py + 10, 960, plankH - 20, 0, 9, 700 + p * 53, 'rgba(255,224,196,0.34)', 5);
      g.strokeStyle = 'rgba(205,92,98,0.50)';
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(-520, py);
      for (var sx = -400; sx <= 520; sx += 120) g.lineTo(sx, py + (seededRand(p * 31 + sx) - 0.5) * 3);
      g.stroke();
      var jx = -300 + seededRand(p * 17 + 3) * 600;
      g.beginPath();
      g.moveTo(jx, py);
      g.lineTo(jx + 2, py + plankH);
      g.stroke();
    }
    g.restore();

    g.fillStyle = 'rgba(255,238,204,0.26)';
    for (var w = 0; w < 3; w++) {
      var lx = 250 + w * 210;
      g.beginPath();
      g.moveTo(lx, 0);
      g.lineTo(lx + 150, 0);
      g.lineTo(lx - 610, off.height);
      g.lineTo(lx - 760, off.height);
      g.closePath();
      g.fill();
    }
    paperTexCache = off;
  }

  function resize() {
    var vw = window.innerWidth || 390;
    var vh = window.innerHeight || 844;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(vw * dpr);
    canvas.height = Math.round(vh * dpr);
    canvas.style.width = vw + 'px';
    canvas.style.height = vh + 'px';

    fitScale = vw / 720;
    world.w = 720;
    world.h = Math.max(1220, Math.round(vh / fitScale));
    if (vh / vw < 1.55) {
      fitScale = vh / 1280;
      world.w = 720;
      world.h = 1280;
      ox = Math.round((vw - world.w * fitScale) * 0.5);
      oy = 0;
    } else {
      ox = 0;
      oy = 0;
    }

    // 全局三段式安全区计算：topY = 微信胶囊底部(Web端取24px)+12px；bottomY = 屏高 - Home安全区(至少28px) - 16px
    var topInsetCss = 24;
    var homeInsetCss = 28;
    if (isWechat) {
      topInsetCss = 83;
      if (typeof wx.getMenuButtonBoundingClientRect === 'function') {
        try {
          var rect = wx.getMenuButtonBoundingClientRect();
          if (rect && rect.bottom) topInsetCss = Math.max(24, rect.bottom);
        } catch (_e) { /* ignore */ }
      }
      try {
        var winInfo = typeof wx.getWindowInfo === 'function'
          ? wx.getWindowInfo()
          : (typeof wx.getSystemInfoSync === 'function' ? wx.getSystemInfoSync() : null);
        if (winInfo && winInfo.safeArea && typeof winInfo.safeArea.bottom === 'number') {
          var wh = winInfo.windowHeight || vh;
          var bottomInset = Math.round(wh - winInfo.safeArea.bottom);
          if (bottomInset > homeInsetCss) homeInsetCss = bottomInset;
        }
      } catch (_e2) { /* ignore */ }
    } else if (typeof window !== 'undefined' && window.GAME && window.GAME.safeArea && typeof window.GAME.safeArea.bottom === 'number') {
      var webBotInset = Math.round(vh - window.GAME.safeArea.bottom);
      if (webBotInset > homeInsetCss) homeInsetCss = webBotInset;
    }

    safeTopY = Math.round((topInsetCss + 12) / fitScale);
    safeBottomY = world.h - Math.round((homeInsetCss + 16) / fitScale);
    usableH = Math.max(880, safeBottomY - safeTopY);
  }

  window.addEventListener('resize', resize);
  buildPaperTexture();
  resize();

  /* =========================================================================
   * 4. 双通道音频管理器 AudioManager（BGM InnerAudioContext + 全 PCM WebAudio）
   * ========================================================================= */
  var MUTED_STORAGE_KEY = 'steak_muted';

  var AudioManager = (function () {
    var muted = false;
    try {
      var savedMute = '';
      if (isWechat && typeof wx.getStorageSync === 'function') {
        savedMute = wx.getStorageSync(MUTED_STORAGE_KEY);
      } else if (typeof window !== 'undefined' && window.localStorage) {
        savedMute = window.localStorage.getItem(MUTED_STORAGE_KEY);
      }
      muted = savedMute === '1' || savedMute === true || savedMute === 'true';
    } catch (_e) { muted = false; }

    var unlocked = false;
    var interrupted = false;
    var bgmAudio = null;
    var bgmReady = false;
    var bgmPlaying = false;
    var bgmFallbackTried = false;
    var bgmBlobUrl = '';
    var bgmVol = muted ? 0 : 0.45;
    var lastAppliedBgmVol = -1;
    var rampFrom = bgmVol;
    var rampTo = 0.45;
    var rampElapsed = 0.6;
    var rampDur = 0.6;
    var lastStageTarget = 0.45;

    var sliceDuckPhase = 'none'; // 'none' | 'down' | 'hold' | 'up'
    var sliceDuckTimer = 0;
    var sliceDuckStartVol = 0.35;
    var fastTickTimer = 0;

    var audioCtx = null;
    var pcmUnlockDone = false;
    var sfxMasterGain = null;
    var noiseBuf = null;
    var pcmCache = {};
    var sizzleNode = null;
    var sizzleFilter = null;
    var sizzleGain = null;
    var boilNode = null;
    var boilGain = null;

    function persistMuted() {
      try {
        var v = muted ? '1' : '0';
        if (isWechat && typeof wx.setStorageSync === 'function') {
          wx.setStorageSync(MUTED_STORAGE_KEY, v);
        } else if (typeof window !== 'undefined' && window.localStorage) {
          window.localStorage.setItem(MUTED_STORAGE_KEY, v);
        }
      } catch (_e) { /* ignore */ }
    }

    function setGainSafe(gainNode, val) {
      if (!audioCtx || !gainNode || !gainNode.gain) return;
      var v = clamp(val, 0, 1.5);
      if (isWechat) {
        try { gainNode.gain.value = v; return; } catch (_e) { /* ignore */ }
      }
      try {
        if (typeof gainNode.gain.setTargetAtTime === 'function') {
          gainNode.gain.setTargetAtTime(v, audioCtx.currentTime, 0.03);
          return;
        }
      } catch (_e2) { /* fallback below */ }
      try { gainNode.gain.value = v; } catch (_e3) { /* ignore */ }
    }

    function resolveWebBgmSrc() {
      if (bgmBlobUrl) return bgmBlobUrl;
      if (EMBEDDED_BGM_DATA_URL && EMBEDDED_BGM_DATA_URL.indexOf('base64,') !== -1) {
        try {
          if (typeof atob === 'function' && typeof Blob === 'function' && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
            var b64 = EMBEDDED_BGM_DATA_URL.slice(EMBEDDED_BGM_DATA_URL.indexOf('base64,') + 7);
            var bin = atob(b64);
            var bytes = new Uint8Array(bin.length);
            for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
            bgmBlobUrl = URL.createObjectURL(new Blob([bytes], { type: 'audio/mpeg' }));
            return bgmBlobUrl;
          }
        } catch (_e) { /* fallback to data url */ }
        return EMBEDDED_BGM_DATA_URL;
      }
      return 'audio/bgm_bistro_loop.mp3';
    }

    function applyBgmVolume(force) {
      if (!bgmAudio || muted || interrupted) return;
      var v = clamp(bgmVol, 0, 1);
      if (!force && lastAppliedBgmVol >= 0 && Math.abs(v - lastAppliedBgmVol) < 0.015) return;
      lastAppliedBgmVol = v;
      try { bgmAudio.volume = v; } catch (_e) { /* ignore */ }
    }

    function playBgmOnce() {
      if (!bgmAudio || bgmPlaying || muted || interrupted) return;
      try {
        if (!isWechat && typeof bgmAudio.playbackRate === 'number' && bgmAudio.playbackRate !== 1.0) {
          bgmAudio.playbackRate = 1.0;
        }
        applyBgmVolume(true);
        var p = bgmAudio.play();
        if (p && typeof p.then === 'function') {
          p.then(function () { bgmPlaying = true; }).catch(function () { bgmPlaying = false; });
        } else if (isWechat) {
          bgmPlaying = true;
        }
      } catch (_e) { bgmPlaying = false; }
    }

    function pauseBgmSafe() {
      bgmPlaying = false;
      if (!bgmAudio) return;
      try {
        if (typeof bgmAudio.pause === 'function') bgmAudio.pause();
      } catch (_e) { /* ignore */ }
    }

    function initBgmAudio() {
      if (bgmAudio) return;
      try {
        if (isWechat && typeof wx.createInnerAudioContext === 'function') {
          bgmAudio = wx.createInnerAudioContext();
          bgmAudio.obeyMuteSwitch = false;
          bgmAudio.loop = true;
          bgmAudio.autoplay = false;
          bgmAudio.volume = 0.45;
          var wxSrc = (typeof window !== 'undefined' && window.GAME && window.GAME.assets && window.GAME.assets.bgm) || 'audio/bgm_bistro_loop.mp3';
          if (typeof bgmAudio.onCanplay === 'function') {
            bgmAudio.onCanplay(function () {
              bgmReady = true;
              if (unlocked && !muted && !interrupted && !bgmPlaying) playBgmOnce();
            });
          }
          if (typeof bgmAudio.onPlay === 'function') {
            bgmAudio.onPlay(function () {
              bgmPlaying = true;
              applyBgmVolume(true);
            });
          }
          if (typeof bgmAudio.onPause === 'function') {
            bgmAudio.onPause(function () { bgmPlaying = false; });
          }
          if (typeof bgmAudio.onStop === 'function') {
            bgmAudio.onStop(function () { bgmPlaying = false; });
          }
          if (typeof bgmAudio.onEnded === 'function') {
            bgmAudio.onEnded(function () {
              bgmPlaying = false;
              if (unlocked && !muted && !interrupted) playBgmOnce();
            });
          }
          if (typeof bgmAudio.onError === 'function') {
            bgmAudio.onError(function () {
              bgmPlaying = false;
              if (!bgmFallbackTried && isWechat) {
                bgmFallbackTried = true;
                try { bgmAudio.src = '/audio/bgm_bistro_loop.mp3'; } catch (_e) { /* ignore */ }
              }
            });
          }
          bgmAudio.src = wxSrc;
        } else if (typeof Audio === 'function') {
          bgmAudio = new Audio();
          bgmAudio.loop = true;
          bgmAudio.preload = 'auto';
          bgmAudio.volume = 0.45;
          bgmAudio.playbackRate = 1.0;
          bgmAudio.addEventListener('play', function () { bgmPlaying = true; });
          bgmAudio.addEventListener('pause', function () { bgmPlaying = false; });
          bgmAudio.addEventListener('ended', function () {
            bgmPlaying = false;
            if (unlocked && !muted && !interrupted) playBgmOnce();
          });
          bgmAudio.src = resolveWebBgmSrc();
        }
      } catch (_e) { bgmAudio = null; }
    }

    function initWebAudio() {
      if (!audioCtx) {
        try {
          if (isWechat && typeof wx.createWebAudioContext === 'function') {
            audioCtx = wx.createWebAudioContext();
          } else {
            var AC = window.AudioContext || window.webkitAudioContext;
            if (AC) audioCtx = new AC();
          }
          if (!audioCtx) return;
          sfxMasterGain = audioCtx.createGain();
          setGainSafe(sfxMasterGain, (muted || interrupted) ? 0 : 1.0);
          sfxMasterGain.connect(audioCtx.destination);

          var sr = audioCtx.sampleRate || 44100;
          noiseBuf = audioCtx.createBuffer(1, sr * 2, sr);
          var data = noiseBuf.getChannelData(0);
          for (var i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
        } catch (_e) { return; }
      }
      if (audioCtx && audioCtx.state === 'suspended' && !interrupted && typeof audioCtx.resume === 'function') {
        try { audioCtx.resume(); } catch (_e2) { /* ignore */ }
      }
      if (!pcmUnlockDone && audioCtx) {
        pcmUnlockDone = true;
        try {
          var unlockBuf = audioCtx.createBuffer(1, 1, audioCtx.sampleRate || 44100);
          var unlockSrc = audioCtx.createBufferSource();
          unlockSrc.buffer = unlockBuf;
          unlockSrc.connect(audioCtx.destination);
          unlockSrc.start(0);
        } catch (_e3) { /* ignore */ }
      }
    }

    function syncSfxMaster() {
      setGainSafe(sfxMasterGain, (muted || interrupted) ? 0 : 1.0);
    }

    function unlock() {
      unlocked = true;
      initWebAudio();
      initBgmAudio();
      syncSfxMaster();
      if (!muted && !interrupted && !bgmPlaying) {
        playBgmOnce();
      }
    }

    function computeStageTarget(state) {
      var ph = state.phase;
      var sub = state.subPhase;
      var sObj = state.sim;
      var scale = state.activeScale || 1;
      if (ph === 'won' || ph === 'lost') return { vol: 0.38, dur: 0.5 };
      if (ph === 'title' || sub === 'prep') return { vol: 0.45, dur: 0.6 };
      if (ph === 'playing' && sub === 'sear') {
        if (sObj && sObj.state) {
          var st = sObj.state;
          var overheatOrSmoke = st.oilSmoking || st.coatingOverheat || st.panTemp >= 225 || (st.butterAdded && st.panTemp > 160);
          if (overheatOrSmoke) return { vol: 0.15, dur: 0.4 };
        }
        if (scale > 1) return { vol: 0.25, dur: 0.4 };
        return { vol: 0.28, dur: 0.8 };
      }
      if (ph === 'playing' && sub === 'rest') {
        if (scale > 1) return { vol: 0.25, dur: 0.4 };
        return { vol: 0.35, dur: 0.6 };
      }
      if (ph === 'playing' && sub === 'slice') {
        return { vol: 0.35, dur: 0.6 };
      }
      return { vol: 0.38, dur: 0.5 };
    }

    function update(dt, state) {
      var spec = computeStageTarget(state || {});
      if (Math.abs(spec.vol - lastStageTarget) > 0.001) {
        lastStageTarget = spec.vol;
        rampFrom = bgmVol;
        rampTo = spec.vol;
        rampElapsed = 0;
        rampDur = spec.dur;
      }

      if (sliceDuckPhase === 'down') {
        sliceDuckTimer += dt;
        var uD = Math.min(1, sliceDuckTimer / 0.10);
        bgmVol = lerp(sliceDuckStartVol, 0.08, uD);
        if (sliceDuckTimer >= 0.10) {
          sliceDuckPhase = 'hold';
          sliceDuckTimer = 0;
          bgmVol = 0.08;
        }
      } else if (sliceDuckPhase === 'hold') {
        sliceDuckTimer += dt;
        bgmVol = 0.08;
        if (sliceDuckTimer >= 0.30) {
          sliceDuckPhase = 'up';
          sliceDuckTimer = 0;
        }
      } else if (sliceDuckPhase === 'up') {
        sliceDuckTimer += dt;
        var uU = Math.min(1, sliceDuckTimer / 0.50);
        bgmVol = lerp(0.08, spec.vol, uU);
        if (sliceDuckTimer >= 0.50) {
          sliceDuckPhase = 'none';
          bgmVol = spec.vol;
          rampFrom = bgmVol;
          rampTo = spec.vol;
          rampElapsed = rampDur;
        }
      } else {
        if (rampElapsed < rampDur) {
          rampElapsed = Math.min(rampDur, rampElapsed + dt);
          var tR = rampDur > 0 ? (rampElapsed / rampDur) : 1;
          bgmVol = lerp(rampFrom, rampTo, tR);
        } else {
          bgmVol = rampTo;
        }
      }

      if (bgmAudio && unlocked && !muted && !interrupted) {
        if (!isWechat && typeof bgmAudio.playbackRate === 'number' && bgmAudio.playbackRate !== 1.0) {
          try { bgmAudio.playbackRate = 1.0; } catch (_e) { /* ignore */ }
        }
        applyBgmVolume(false);
      }

      // 快进木质节拍滴答声（仅叠加 WebAudio，绝不拉高 BGM 倍速与音调）
      var isFast = state && state.phase === 'playing' && (state.subPhase === 'sear' || state.subPhase === 'rest') && (state.activeScale || 1) > 1;
      if (isFast && unlocked && !muted && !interrupted) {
        var tickPeriod = (state.activeScale || 4) >= 10 ? 0.18 : 0.28;
        fastTickTimer += dt;
        if (fastTickTimer >= tickPeriod) {
          fastTickTimer = 0;
          playSfx('fastTick');
        }
      } else {
        fastTickTimer = 0;
      }
    }

    function triggerSliceDuck() {
      sliceDuckPhase = 'down';
      sliceDuckTimer = 0;
      sliceDuckStartVol = bgmVol;
    }

    function startCookLoops() {
      if (!audioCtx || !noiseBuf || !sfxMasterGain || sizzleNode) return;
      try {
        sizzleNode = audioCtx.createBufferSource();
        sizzleNode.buffer = noiseBuf;
        sizzleNode.loop = true;
        sizzleGain = audioCtx.createGain();
        setGainSafe(sizzleGain, 0);
        try {
          if (typeof audioCtx.createBiquadFilter === 'function') {
            sizzleFilter = audioCtx.createBiquadFilter();
            sizzleFilter.type = 'bandpass';
            sizzleFilter.frequency.value = 3400;
            sizzleFilter.Q.value = 0.85;
            sizzleNode.connect(sizzleFilter);
            sizzleFilter.connect(sizzleGain);
          } else {
            sizzleFilter = null;
            sizzleNode.connect(sizzleGain);
          }
        } catch (_ef1) {
          sizzleFilter = null;
          sizzleNode.connect(sizzleGain);
        }
        sizzleGain.connect(sfxMasterGain);
        sizzleNode.start(0);

        boilNode = audioCtx.createBufferSource();
        boilNode.buffer = noiseBuf;
        boilNode.loop = true;
        boilGain = audioCtx.createGain();
        setGainSafe(boilGain, 0);
        try {
          if (typeof audioCtx.createBiquadFilter === 'function') {
            var lp = audioCtx.createBiquadFilter();
            lp.type = 'lowpass';
            lp.frequency.value = 540;
            boilNode.connect(lp);
            lp.connect(boilGain);
          } else {
            boilNode.connect(boilGain);
          }
        } catch (_ef2) {
          boilNode.connect(boilGain);
        }
        boilGain.connect(sfxMasterGain);
        boilNode.start(0);
      } catch (_e) {
        sizzleNode = null;
        boilNode = null;
      }
    }

    function silenceCookLoops() {
      if (!audioCtx) return;
      setGainSafe(sizzleGain, 0);
      setGainSafe(boilGain, 0);
    }

    function updateCookAudio(stObj) {
      if (muted || interrupted || !audioCtx || !stObj) {
        silenceCookLoops();
        return;
      }
      startCookLoops();
      if (!sizzleGain || !boilGain) return;
      var botT = stObj.T[0];
      var wetFrac = stObj.WInit[0] > 1e-9 ? clamp(stObj.W[0] / stObj.WInit[0], 0, 1) : 0;
      var isBoiling = botT >= 96 && wetFrac > 0.05;
      var boilVol = isBoiling ? 0.095 : 0;
      var sizzVol = botT >= 115 ? clamp((botT - 115) / 72, 0.03, 0.14) : 0;
      if (stObj.oilSmoking || stObj.panTemp >= 225) sizzVol += 0.045;
      var targetFreq = botT >= 140 ? 4200 : 2800;
      if (stObj.butterAdded && stObj.panTemp >= 100 && stObj.panTemp <= 155) {
        sizzVol += 0.038;
        targetFreq = 2400;
      }
      if (sizzleFilter) {
        try { sizzleFilter.frequency.value = targetFreq; } catch (_ef) { /* ignore */ }
      }
      setGainSafe(boilGain, boilVol);
      setGainSafe(sizzleGain, sizzVol);
    }

    // 纯 Float32 PCM 波形合成：彻底绕开微信部分真机缺失原生振荡器接口的限制
    function makePcmBuf(durSec) {
      var sr = (audioCtx && audioCtx.sampleRate) || 44100;
      var len = Math.max(1, Math.floor(sr * durSec));
      var buf = audioCtx.createBuffer(1, len, sr);
      return { buf: buf, data: buf.getChannelData(0), sr: sr, len: len };
    }

    function addTonePcm(pcm, startSec, durSec, f0, f1, amp, wave) {
      var sr = pcm.sr;
      var data = pcm.data;
      var i0 = Math.max(0, Math.floor(startSec * sr));
      var n = Math.max(1, Math.floor(durSec * sr));
      var i1 = Math.min(pcm.len, i0 + n);
      var phase = 0;
      for (var i = i0; i < i1; i++) {
        var u = (i - i0) / n;
        var freq = f1 > 0 ? f0 * Math.pow(f1 / f0, u) : f0;
        phase += (2 * Math.PI * freq) / sr;
        var sig;
        if (wave === 'triangle') {
          sig = (2 / Math.PI) * Math.asin(Math.sin(phase));
        } else {
          sig = Math.sin(phase);
        }
        var att = u < 0.08 ? (u / 0.08) : 1;
        var env = att * Math.pow(1 - u, 1.8);
        data[i] += sig * amp * env;
      }
    }

    function addPluckPcm(pcm, startSec, durSec, f0, amp, style, f1) {
      var sr = pcm.sr;
      var data = pcm.data;
      var i0 = Math.max(0, Math.floor(startSec * sr));
      var n = Math.max(1, Math.floor(durSec * sr));
      var i1 = Math.min(pcm.len, i0 + n);
      var p1 = 0;
      var p2 = 0;
      var overMix = style === 'bass' ? 0.35 : 0.28;
      var decayPow = style === 'bass' ? 2.1 : 2.6;
      for (var i = i0; i < i1; i++) {
        var u = (i - i0) / n;
        var freq = f1 ? f0 * Math.pow(f1 / f0, Math.min(1, u / 0.85)) : f0;
        p1 += (2 * Math.PI * freq) / sr;
        p2 += (4 * Math.PI * freq) / sr;
        var tri = (2 / Math.PI) * Math.asin(Math.sin(p1));
        var harm = Math.sin(p2) * Math.pow(1 - u, 1.5);
        var att = (i - i0) < sr * 0.008 ? ((i - i0) / (sr * 0.008)) : 1;
        var env = att * Math.pow(1 - u, decayPow);
        data[i] += (tri + overMix * harm) * amp * env;
      }
    }

    function addBandNoise(pcm, startSec, durSec, fStart, fEnd, amp) {
      var sr = pcm.sr;
      var data = pcm.data;
      var i0 = Math.max(0, Math.floor(startSec * sr));
      var n = Math.max(1, Math.floor(durSec * sr));
      var i1 = Math.min(pcm.len, i0 + n);
      var lp = 0;
      var hp = 0;
      var prevIn = 0;
      for (var i = i0; i < i1; i++) {
        var u = (i - i0) / n;
        var fc = fStart * Math.pow(fEnd / fStart, u);
        var dtSample = 1 / sr;
        var rcLp = 1 / (2 * Math.PI * fc);
        var aLp = dtSample / (rcLp + dtSample);
        var rcHp = 1 / (2 * Math.PI * Math.max(120, fc * 0.45));
        var aHp = rcHp / (rcHp + dtSample);
        var x = Math.random() * 2 - 1;
        hp = aHp * (hp + x - prevIn);
        prevIn = x;
        lp += aLp * (hp - lp);
        var att = u < 0.05 ? (u / 0.05) : 1;
        var env = att * Math.pow(1 - u, 1.4);
        data[i] += clamp(lp * 2.4, -1, 1) * amp * env;
      }
    }

    function getSfxBuffer(kind) {
      if (pcmCache[kind]) return pcmCache[kind];
      if (!audioCtx || typeof audioCtx.createBuffer !== 'function') return null;
      var pcm = null;
      if (kind === 'tap' || kind === 'switch' || kind === 'knob') {
        pcm = makePcmBuf(0.055);
        addTonePcm(pcm, 0, 0.05, kind === 'knob' ? 520 : (kind === 'switch' ? 420 : 320), kind === 'knob' ? 240 : 160, kind === 'knob' ? 0.14 : 0.18, 'triangle');
      } else if (kind === 'fastTick') {
        pcm = makePcmBuf(0.036);
        addTonePcm(pcm, 0, 0.032, 1180, 760, 0.11, 'triangle');
      } else if (kind === 'wipe') {
        pcm = makePcmBuf(0.20);
        addBandNoise(pcm, 0, 0.18, 1400, 600, 0.24);
      } else if (kind === 'sizzleBurst') {
        pcm = makePcmBuf(0.30);
        addBandNoise(pcm, 0, 0.28, 4200, 2200, 0.30);
      } else if (kind === 'slice') {
        pcm = makePcmBuf(0.24);
        addBandNoise(pcm, 0, 0.20, 3600, 1200, 0.36);
        addBandNoise(pcm, 0, 0.045, 3800, 2600, 0.24);
        addBandNoise(pcm, 0.042, 0.045, 4100, 2600, 0.22);
      } else if (kind === 'flip' || kind === 'drop') {
        pcm = makePcmBuf(0.13);
        addTonePcm(pcm, 0, 0.12, kind === 'drop' ? 190 : 145, 58, 0.26, 'sine');
      } else if (kind === 'chime') {
        pcm = makePcmBuf(0.36);
        var notes = [784.0, 1046.5];
        for (var ni = 0; ni < notes.length; ni++) {
          var nt = ni * 0.075;
          addTonePcm(pcm, nt, 0.24, notes[ni], notes[ni], 0.18, 'sine');
          addTonePcm(pcm, nt, 0.045, notes[ni] * 3.98, notes[ni] * 3.98, 0.05, 'triangle');
        }
      }
      if (!pcm) return null;
      pcmCache[kind] = pcm.buf;
      return pcm.buf;
    }

    function getStingerBuffer(key) {
      if (pcmCache[key]) return pcmCache[key];
      if (!audioCtx || typeof audioCtx.createBuffer !== 'function') return null;
      var pcm = makePcmBuf(2.0);
      if (key === 'stinger_high') {
        // S / A+：明亮轻快的爵士大七上行拨弦琶音（Fmaj9，约 2 秒）
        var arp = [349.23, 440.00, 523.25, 659.25, 783.99, 880.00];
        for (var i = 0; i < arp.length; i++) {
          addPluckPcm(pcm, i * 0.095, 0.95, arp[i], 0.15, 'guitar');
        }
        var resChord = [174.61, 261.63, 329.63, 440.00];
        for (var j = 0; j < resChord.length; j++) {
          addPluckPcm(pcm, 0.78 + j * 0.025, 1.15, resChord[j], 0.11, 'guitar');
        }
      } else if (key === 'stinger_low') {
        // D / D-：带喜剧反差感的低音大提琴半音下滑拨弦（约 1.9 秒）
        var slideNotes = [
          { t: 0.00, f: 98.00, d: 0.28, a: 0.25 },
          { t: 0.26, f: 92.50, d: 0.28, a: 0.24 },
          { t: 0.52, f: 87.31, d: 0.28, a: 0.23 },
          { t: 0.78, f: 82.41, d: 0.28, a: 0.23 },
          { t: 1.04, f: 77.78, d: 0.28, a: 0.23 },
          { t: 1.32, f: 73.42, d: 0.62, a: 0.26, end: 64.00 }
        ];
        for (var k = 0; k < slideNotes.length; k++) {
          var sn = slideNotes[k];
          addPluckPcm(pcm, sn.t, sn.d, sn.f, sn.a, 'bass', sn.end);
        }
      } else {
        // A / B+ / B / C：温和中性的木吉他双音收束（约 1.9 秒）
        addPluckPcm(pcm, 0.00, 0.55, 392.00, 0.13, 'guitar');
        addPluckPcm(pcm, 0.02, 0.55, 493.88, 0.12, 'guitar');
        addPluckPcm(pcm, 0.28, 0.55, 349.23, 0.13, 'guitar');
        addPluckPcm(pcm, 0.30, 0.55, 440.00, 0.12, 'guitar');
        addPluckPcm(pcm, 0.58, 1.30, 261.63, 0.13, 'guitar');
        addPluckPcm(pcm, 0.60, 1.30, 392.00, 0.125, 'guitar');
        addPluckPcm(pcm, 0.62, 1.28, 659.25, 0.115, 'guitar');
      }
      pcmCache[key] = pcm.buf;
      return pcm.buf;
    }

    function playBuffer(buf) {
      if (!audioCtx || !sfxMasterGain || !buf) return;
      try {
        var src = audioCtx.createBufferSource();
        src.buffer = buf;
        src.connect(sfxMasterGain);
        src.start(0);
      } catch (_e) { /* ignore */ }
    }

    function playSfx(kind) {
      if (muted || interrupted) return;
      unlock();
      if (!audioCtx || !sfxMasterGain) return;
      playBuffer(getSfxBuffer(kind));
    }

    function playResultStinger(stamp) {
      if (muted || interrupted) return;
      unlock();
      if (!audioCtx || !sfxMasterGain) return;
      var key = (stamp === 'S' || stamp === 'A+') ? 'stinger_high' : ((stamp === 'D' || stamp === 'D-') ? 'stinger_low' : 'stinger_mid');
      playBuffer(getStingerBuffer(key));
    }

    function toggleMute() {
      muted = !muted;
      persistMuted();
      if (muted) {
        pauseBgmSafe();
        silenceCookLoops();
        syncSfxMaster();
      } else {
        unlock();
        syncSfxMaster();
        if (!interrupted) playBgmOnce();
        playSfx('tap');
      }
      return muted;
    }

    function onInterruptPause() {
      interrupted = true;
      pauseBgmSafe();
      silenceCookLoops();
      syncSfxMaster();
      if (audioCtx && typeof audioCtx.suspend === 'function') {
        try { audioCtx.suspend(); } catch (_e) { /* ignore */ }
      }
    }

    function onInterruptResume() {
      interrupted = false;
      if (audioCtx && !muted && typeof audioCtx.resume === 'function') {
        try { audioCtx.resume(); } catch (_e) { /* ignore */ }
      }
      syncSfxMaster();
      if (!muted && unlocked) playBgmOnce();
    }

    initBgmAudio();

    return {
      isMuted: function () { return muted; },
      getBgmVol: function () { return bgmVol; },
      unlock: unlock,
      update: update,
      triggerSliceDuck: triggerSliceDuck,
      playSfx: playSfx,
      playResultStinger: playResultStinger,
      updateCookAudio: updateCookAudio,
      silenceCookLoops: silenceCookLoops,
      toggleMute: toggleMute,
      onInterruptPause: onInterruptPause,
      onInterruptResume: onInterruptResume
    };
  })();

  function ensureAudio() { AudioManager.unlock(); }
  function silenceCookLoops() { AudioManager.silenceCookLoops(); }
  function playSfx(kind) { AudioManager.playSfx(kind); }

  if (isWechat) {
    if (typeof wx.onTouchStart === 'function') {
      try { wx.onTouchStart(AudioManager.unlock); } catch (_e0) { /* ignore */ }
    }
    if (typeof wx.onHide === 'function') {
      try { wx.onHide(AudioManager.onInterruptPause); } catch (_e1) { /* ignore */ }
    }
    if (typeof wx.onAudioInterruptionBegin === 'function') {
      try { wx.onAudioInterruptionBegin(AudioManager.onInterruptPause); } catch (_e2) { /* ignore */ }
    }
    if (typeof wx.onShow === 'function') {
      try { wx.onShow(AudioManager.onInterruptResume); } catch (_e3) { /* ignore */ }
    }
    if (typeof wx.onAudioInterruptionEnd === 'function') {
      try { wx.onAudioInterruptionEnd(AudioManager.onInterruptResume); } catch (_e4) { /* ignore */ }
    }
  }
  if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) AudioManager.onInterruptPause();
      else AudioManager.onInterruptResume();
    });
  }

  /* =========================================================================
   * 5. 游戏全局状态、燃气旋钮角度与动效状态机
   * ========================================================================= */
  var phase = 'title';    // 'title' | 'playing' | 'won' | 'lost'
  var titleView = 'menu'; // 'menu' | 'setup' | 'guide'
  var subPhase = 'prep';  // 'prep' | 'sear' | 'rest' | 'slice'
  var chefReviewOpen = false;
  var chefReviewUnlocked = false;
  var guideTab = 0;       // 0: 部位 | 1: 等级厚度 | 2: 锅具底油 | 3: 满分节奏
  var guideScrollY = 0;
  var guideMaxScroll = 0;
  var guideViewport = { x: 34, y: 200, w: 652, h: 900 };
  var score = 0;
  var hearts = 3;
  var fps = 60;

  // 选材配置索引（默认：眼肉、澳洲M3级、30毫米、铸铁锅、菜籽油）
  var cutIdx = 1;
  var gradeIdx = 0;
  var thickIdx = 1;
  var panIdx = 0;
  var oilIdx = 0;

  // 备料开关状态
  var thermalMirrorOn = false;
  var overnightDryOn = false;
  var prepWipedCount = 0;
  var wipeAnim = 0;
  var prepDroplets = [];

  // 物理实例与步进累加器
  var sim = null;
  var resultReport = null;
  var physAccum = 0;
  var pace = SteakPace.createPace();
  var autoBrakeHitThisStep = false;
  var nearPullNotified = false;
  var restTargetSec = 300;

  // 本机只记两件事：旧版教程是否完成、第一单是否完成
  var TUT_STORAGE_KEY = 'steak_perfect_mr_tut_v1';
  var FIRST_ORDER_KEY = 'steak_first_order_v1';
  function readFlag(key) {
    try {
      if (isWechat && typeof wx.getStorageSync === 'function') return wx.getStorageSync(key) === '1';
      if (typeof window !== 'undefined' && window.localStorage) return window.localStorage.getItem(key) === '1';
    } catch (_e) { /* ignore */ }
    return false;
  }
  function writeFlag(key) {
    try {
      if (isWechat && typeof wx.setStorageSync === 'function') wx.setStorageSync(key, '1');
      else if (typeof window !== 'undefined' && window.localStorage) window.localStorage.setItem(key, '1');
    } catch (_e) { /* ignore */ }
  }

  // 第一单：新玩家打开游戏直接进入；完成或跳过后改为从首页进入
  var firstOrder = null;          // 进行中的导演对象，见 play/first_order.js
  var firstOrderVerdict = null;   // 刚结束的第一单结果：'hit' | 'under' | 'over'
  var forecastShown = 0;          // 余温预测的平滑显示值
  var restPeakHold = 0;

  // 逐步提示：第一单之后「自己掌火」时开启，也可在自由厨房点「教学」打开
  var tutorial = {
    active: false,
    stepId: null,        // 上一次显示的步骤，换到需要动手的新步骤时先减速
    justFinished: false
  };
  var tutAnchors = {};

  // 煎制页：香料浮层、动态香料落点、燃气旋钮（阻尼角度映射 0–2100W）、牛排夹翻面动效
  var herbsMenuOpen = false;
  var aromaticDrops = {};
  var aromaticDropSeq = 0;
  var KNOB_MIN_DEG = -135;
  var KNOB_MAX_DEG = 135;
  var knobTargetDeg = 67.5;
  var knobDisplayDeg = 67.5;
  var knobCenter = { x: 246, y: 1090, r: 54 };
  var lastKnobDetent = 3;
  var knobDragKind = 'slide'; // 'slide' (左右滑) | 'ring' (圆周拖)
  var knobDragStartDeg = 67.5;

  function formatClock(sec) {
    var total = Math.max(0, Math.floor(sec || 0));
    var mm = Math.floor(total / 60);
    var ss = total % 60;
    return (mm < 10 ? '0' : '') + mm + ':' + (ss < 10 ? '0' : '') + ss;
  }

  // 等宽数字绘制（冒号居中对称），避免计时器每秒跳动抖动
  function drawTabularClock(x, y, text, fontSize, color) {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = color;
    ctx.font = '900 ' + fontSize + 'px ' + FONT_FAMILY;
    var step = fontSize * 0.58;
    var curX = x;
    for (var i = 0; i < text.length; i++) {
      var ch = text.charAt(i);
      var w = ch === ':' ? step * 0.54 : step;
      ctx.fillText(ch, curX + w * 0.5, y);
      curX += w;
    }
    ctx.restore();
  }

  // 根据香料 ID 与投放序号分配动态偏移与自然倾角（避免重叠钉死在固定点）
  function assignAromaticDrop(key) {
    aromaticDropSeq++;
    var seq = aromaticDropSeq;
    var idSeed = key === 'garlic' ? 17 : (key === 'thyme' ? 43 : 79);
    var r1 = seededRand(idSeed * 13 + seq * 7 + 1);
    var r2 = seededRand(idSeed * 13 + seq * 7 + 2);
    var r3 = seededRand(idSeed * 13 + seq * 7 + 3);
    // 预设 6 个错落落点锚位（覆盖牛排顶部不同象限与锅侧热油区），叠加细微自然偏移
    var anchors = [
      { x: -34, y: -22, ang: -0.32, onSide: false },
      { x: 28, y: -16, ang: 0.42, onSide: false },
      { x: -16, y: 24, ang: -0.58, onSide: false },
      { x: 56, y: 48, ang: 0.25, onSide: true },
      { x: -64, y: 54, ang: -0.45, onSide: true },
      { x: 6, y: -32, ang: 0.18, onSide: false }
    ];
    var baseIdx = (key === 'garlic' ? 0 : (key === 'thyme' ? 1 : 2));
    var slot = anchors[(baseIdx + seq - 1) % anchors.length];
    aromaticDrops[key] = {
      xOff: slot.x + (r1 - 0.5) * 26,
      yOff: slot.y + (r2 - 0.5) * 18,
      angle: slot.ang + (r3 - 0.5) * 0.65,
      order: seq,
      dropAtMs: performance.now(),
      onSide: slot.onSide
    };
  }

  var tongsFlip = {
    active: false,
    progress: 0,      // 0 -> 1 (0.64s 总时长)
    dirX: 0,
    dirY: -1,
    swapped: false,
    landed: false
  };
  var panShake = 0;
  var basteSpoon = { active: false, phase: 0, timer: 0 };

  // 切开页：逆纹切割与木柄牛排刀跟随状态
  var sliced = false;
  var sliceProgress = 0;
  var sliceTrail = [];
  var knifeState = { active: false, x: 360, y: 520, angle: -0.35, autoAnim: false, autoT: 0 };
  var knifeExit = { x: 360, y: 520, angle: -1.16 };

  var particles = [];
  var popups = [];
  var particleTimer = 0;

  var hitRegions = [];
  var pressedId = null;
  var speedBtnDownAt = 0;
  var speedBtnHolding = false;
  var speedBtnUsedHold = false;
  var dragMode = null; // null | 'prep_wipe' | 'steak_sear' | 'knob' | 'slice' | 'guide_scroll'
  var dragStart = { x: 0, y: 0, moved: false };
  var guideScrollStart = 0;

  function curCut() { return CUT_LIST[cutIdx]; }
  function curGrade() { return GRADE_LIST[gradeIdx]; }
  function curThick() { return THICK_LIST[thickIdx]; }
  function curPan() { return PAN_LIST[panIdx]; }
  function curOil() { return OIL_LIST[oilIdx]; }

  function curSurfaceStateId() {
    if (overnightDryOn) return 'overnight_air_dry';
    return prepWipedCount >= 2 ? 'pat_dry' : 'unwiped_wet';
  }

  function getActiveTimeScale() {
    if (phase !== 'playing') return 1;
    // 第一单没有快进按钮，不受玩家在常规局关掉快进的影响
    if (firstOrder && subPhase === 'sear') return firstOrder.scale();
    if (firstOrder && subPhase === 'rest') return sim.state.restPeakReached ? 1 : SteakPace.CRUISE.rest;
    return subPhase === 'sear' || subPhase === 'rest' ? pace.scale() : 1;
  }

  // 燃气旋钮角度 (-135° .. +135°) 与真实功率 (0W .. 2100W) 双向映射
  function angleToPowerW(deg) {
    var d = clamp(deg, KNOB_MIN_DEG, KNOB_MAX_DEG);
    var t = (d - KNOB_MIN_DEG) / (KNOB_MAX_DEG - KNOB_MIN_DEG); // 0..1 对应 4 段刻度
    var seg = t * 4;
    var idx = Math.min(3, Math.floor(seg));
    var frac = seg - idx;
    var p0 = SI.STOVE_POWERS_W[idx];
    var p1 = SI.STOVE_POWERS_W[idx + 1];
    return p0 + (p1 - p0) * frac;
  }

  function powerWToAngle(watts) {
    var w = clamp(watts, 0, SI.MAX_STOVE_W);
    for (var i = 0; i < 4; i++) {
      var p0 = SI.STOVE_POWERS_W[i];
      var p1 = SI.STOVE_POWERS_W[i + 1];
      if (w <= p1 || i === 3) {
        var frac = p1 > p0 ? clamp((w - p0) / (p1 - p0), 0, 1) : 0;
        var t = (i + frac) / 4;
        return KNOB_MIN_DEG + t * (KNOB_MAX_DEG - KNOB_MIN_DEG);
      }
    }
    return KNOB_MIN_DEG;
  }

  function setKnobPowerW(watts, silent) {
    if (!sim) return;
    sim.setStovePowerW(watts);
    knobTargetDeg = powerWToAngle(sim.state.stovePowerW);
    var det = sim.state.stoveLevel;
    if (det !== lastKnobDetent) {
      lastKnobDetent = det;
      if (!silent) playSfx('knob');
    }
  }

  function spawnPopup(text, x, y, color) {
    for (var i = 0; i < popups.length; i++) {
      if (popups[i].text === text && popups[i].age < 0.7) return;
    }
    popups.push({ text: text, x: x, y: y, age: 0, maxAge: 1.5, color: color || PAL.ink });
    if (popups.length > 4) popups.shift();
  }

  function triggerAutoBrake(popupText, color, kind) {
    if (!pace.brake(kind || 'notice')) return;
    autoBrakeHitThisStep = true;
    playSfx('chime');
    if (popupText) {
      var py = subPhase === 'rest' ? getRestStageLayout().steakCy - 42 : getSearStageLayout().panCy - 42;
      spawnPopup(popupText, 350, py, color || PAL.accent);
    }
  }

  function initPrepDroplets() {
    prepDroplets = [];
    for (var i = 0; i < 16; i++) {
      var ang = seededRand(i * 7 + 3) * TAU;
      var rad = 0.16 + seededRand(i * 7 + 5) * 0.68;
      prepDroplets.push({
        nx: Math.cos(ang) * rad,
        ny: Math.sin(ang) * rad,
        r: 4.5 + seededRand(i * 7 + 9) * 4.8,
        alive: 1.0
      });
    }
  }

  /* =========================================================================
   * 6. 流程状态切换与交互动作
   * ========================================================================= */
  function startTutorial() {
    tutorial.active = true;
    tutorial.stepId = null;
    tutorial.justFinished = false;
  }

  function openGuide() {
    ensureAudio();
    playSfx('tap');
    phase = 'title';
    titleView = 'guide';
    guideTab = 0;
    guideScrollY = 0;
    emitPhase();
  }

  function applyGuidePreset(preset) {
    ensureAudio();
    playSfx('switch');
    for (var i = 0; i < CUT_LIST.length; i++) {
      if (CUT_LIST[i].id === preset.cutId) { cutIdx = i; break; }
    }
    for (var g = 0; g < GRADE_LIST.length; g++) {
      if (GRADE_LIST[g].id === preset.gradeId) { gradeIdx = g; break; }
    }
    for (var t = 0; t < THICK_LIST.length; t++) {
      if (THICK_LIST[t].mm === preset.thickMm) { thickIdx = t; break; }
    }
    for (var p = 0; p < PAN_LIST.length; p++) {
      if (PAN_LIST[p].id === preset.panId) { panIdx = p; break; }
    }
    for (var o = 0; o < OIL_LIST.length; o++) {
      if (OIL_LIST[o].id === preset.oilId) { oilIdx = o; break; }
    }
    phase = 'title';
    titleView = 'setup';
    spawnPopup('已套用推荐配置', 360, safeTopY + 120, PAL.sage);
  }

  function skipTutorial() {
    ensureAudio();
    playSfx('tap');
    tutorial.active = false;
    tutorial.justFinished = false;
    writeFlag(TUT_STORAGE_KEY);
    spawnPopup('已跳过引导', 360, safeTopY + 130, PAL.inkSoft);
  }

  function completeTutorial() {
    if (!tutorial.active) return;
    tutorial.active = false;
    tutorial.justFinished = true;
    writeFlag(TUT_STORAGE_KEY);
  }

  /* ---------- 第一单：开场牛排已在锅里，见 play/first_order.js ---------- */
  function startFirstOrder() {
    firstOrder = SteakFirstOrder.createFirstOrder(SI, KB);
    firstOrderVerdict = null;
    sim = firstOrder.sim;
    resultReport = null;
    phase = 'playing';
    subPhase = 'sear';
    tutorial.active = false;
    tutorial.justFinished = false;
    thermalMirrorOn = false;
    chefReviewOpen = false;
    chefReviewUnlocked = false;
    herbsMenuOpen = false;
    aromaticDrops = {};
    aromaticDropSeq = 0;
    physAccum = 0;
    forecastShown = 0;
    restPeakHold = 0;
    restTargetSec = 90;
    particles = [];
    popups = [];
    basteSpoon.active = false;
    basteSpoon.timer = 0;
    tongsFlip.active = false;
    tongsFlip.progress = 0;
    emitPhase();
  }

  function skipFirstOrder() {
    writeFlag(FIRST_ORDER_KEY);
    goHome();
  }

  // 第一单只有一个大按钮：当前节拍要玩家做什么，点下去就做什么
  function doFirstOrderAction() {
    var beat = firstOrder.beat();
    if (beat === 'flip') {
      startTongsFlip(0, -1);
    } else if (beat === 'off' && firstOrder.act('off')) {
      playSfx('knob');
      triggerHaptic();
    } else if (beat === 'butter' && firstOrder.act('butter')) {
      assignAromaticDrop('garlic');
      assignAromaticDrop('thyme');
      playSfx('drop');
      playSfx('sizzleBurst');
      triggerHaptic();
    } else if (beat === 'pull') {
      pullFirstOrder();
    }
  }

  function pullFirstOrder() {
    firstOrder.act('pull');
    triggerHaptic();
    startRestPhase();
  }

  // 第一单之后的第二局：同样的薄切眼肉和不锈钢锅，火力交给玩家，配逐步提示
  function startSoloRound() {
    cutIdx = 1;
    gradeIdx = 0;
    thickIdx = 0;
    panIdx = 2;
    oilIdx = 0;
    startPrep();
    startTutorial();
  }

  function startPrep() {
    ensureAudio();
    playSfx('tap');
    phase = 'playing';
    subPhase = 'prep';
    chefReviewOpen = false;
    chefReviewUnlocked = false;
    tutorial.justFinished = false;
    firstOrder = null;
    firstOrderVerdict = null;
    prepWipedCount = 0;
    wipeAnim = 0;
    herbsMenuOpen = false;
    sim = null;
    resultReport = null;
    particles = [];
    popups = [];
    initPrepDroplets();
    emitPhase();
  }

  function wipeSteakPrep() {
    if (overnightDryOn) return;
    ensureAudio();
    playSfx('wipe');
    wipeAnim = 1.0;
    prepWipedCount = Math.min(3, prepWipedCount + 1);
    for (var i = 0; i < prepDroplets.length; i++) {
      prepDroplets[i].alive = prepWipedCount >= 2 ? 0 : (i % 2 === 0 ? 0 : 0.72);
    }
  }

  function startSear() {
    ensureAudio();
    playSfx('drop');
    subPhase = 'sear';
    chefReviewOpen = false;
    pace.reset('sear', 1.5);
    herbsMenuOpen = false;
    aromaticDrops = {};
    aromaticDropSeq = 0;
    physAccum = 0;
    nearPullNotified = false;
    particles = [];
    popups = [];
    panShake = 0.6;
    basteSpoon.active = false;
    basteSpoon.timer = 0;
    tongsFlip.active = false;
    tongsFlip.progress = 0;

    var panData = curPan().data;
    var oilData = curOil().data;
    // 起锅初始锅温（确保默认不粘锅或橄榄油不瞬间冒黑烟）
    var initPan = panData.id === 'non_stick' ? 196 : (oilData && oilData.smoke_point_c.default <= 195 ? 186 : 200);
    var initLvl = panData.id === 'non_stick' || tutorial.active ? 2 : 3;
    sim = SI.createSimulation(KB, {
      cutId: curCut().id,
      gradeId: curGrade().id,
      panId: curPan().id,
      oilId: curOil().id,
      surfaceStateId: curSurfaceStateId(),
      thicknessMm: curThick().mm,
      initialPanTempC: initPan,
      stoveLevel: initLvl
    });
    knobTargetDeg = powerWToAngle(sim.state.stovePowerW);
    knobDisplayDeg = knobTargetDeg;
    lastKnobDetent = sim.state.stoveLevel;
    restTargetSec = curThick().mm <= 20 ? 180 : (curThick().mm >= 40 ? 360 : 300);
  }

  // 启动不锈钢牛排夹 180° 翻面动画（中段 90° 物理翻转，落锅震动 + 滋滋爆音）
  function startTongsFlip(dx, dy) {
    if (!sim || subPhase !== 'sear' || tongsFlip.active) return;
    if (firstOrder && firstOrder.beat() !== 'flip') return;
    ensureAudio();
    playSfx('switch');
    herbsMenuOpen = false;
    var len = Math.hypot(dx || 0, dy || -1) || 1;
    tongsFlip.active = true;
    tongsFlip.progress = 0.001;
    tongsFlip.dirX = (dx || 0) / len;
    tongsFlip.dirY = (dy !== undefined ? dy : -1) / len;
    tongsFlip.swapped = false;
    tongsFlip.landed = false;
  }

  function doButterAction() {
    if (!sim || subPhase !== 'sear') return;
    ensureAudio();
    herbsMenuOpen = false;
    if (!sim.state.butterAdded) {
      sim.addButter();
      playSfx('drop');
      var searPopupY = getSearStageLayout().panCy - 52;
      if (sim.state.panTemp > 160) spawnPopup('黄油过热', 340, searPopupY, PAL.stamp);
      else if (sim.state.panTemp >= 120 && sim.state.panTemp <= 145) spawnPopup('黄油榛果', 340, searPopupY, PAL.sage);
    } else {
      // 一次勺淋约一秒真实时间：快进时按倍率放大，免得要狂点
      sim.triggerBaste(0.95 * getActiveTimeScale());
      basteSpoon.active = true;
      basteSpoon.timer = 0.85;
      playSfx('tap');
    }
  }

  function startRestPhase() {
    if (!sim || subPhase !== 'sear') return;
    ensureAudio();
    playSfx('drop');
    silenceCookLoops();
    sim.startRest();
    subPhase = 'rest';
    herbsMenuOpen = false;
    pace.reset('rest', 0.8);
    physAccum = 0;
    particles = [];
    popups = [];
  }

  function enterSlicePhase() {
    if (!sim || subPhase !== 'rest') return;
    ensureAudio();
    playSfx('tap');
    subPhase = 'slice';
    sliced = false;
    sliceProgress = 0;
    sliceTrail = [];
    knifeState = { active: false, x: 360, y: 520, angle: -0.35, autoAnim: false, autoT: 0 };
    popups = [];
  }

  // 三段式弹性舞台布局计算（煎制 / 醒肉 / 切开共用单一数据源，同步绘制、粒子、弹窗与触控坐标）
  // 第一单：顾客点单 + 大灶台 + 一句话指引 + 余温预测条 + 一个大按钮
  function getFirstOrderLayout() {
    var btnH = 108;
    var btnY = safeBottomY - btnH;
    var gaugeY = btnY - 92;
    var coachY = gaugeY - 92;
    var guestY = safeTopY + 70;
    var guestH = 96;
    var stageTop = guestY + guestH + 20;
    var stageH = (coachY - 34) - stageTop;
    var panR = Math.round(clamp(stageH * 0.43, 150, 256));
    return {
      btnH: btnH,
      btnY: btnY,
      gaugeY: gaugeY,
      coachY: coachY,
      guestY: guestY,
      guestH: guestH,
      panR: panR,
      panScale: panR / 196,
      panCx: 344,
      panCy: Math.round(stageTop + stageH * 0.5)
    };
  }

  function getSearStageLayout() {
    if (firstOrder) return getFirstOrderLayout();
    var knobBgR = 110;
    var knobCx = 190;
    var knobCy = safeBottomY - knobBgR;
    var ctrlGap = Math.max(24, Math.round(24 / fitScale));
    var ctrlH = 74;
    var ctrlY = (knobCy - knobBgR) - ctrlGap - ctrlH;
    var hudBottom = safeTopY + 86;
    var stageH = Math.min(Math.round(0.45 * usableH), Math.max(360, (ctrlY - 16) - hudBottom));
    var stageTop = Math.round(hudBottom + ((ctrlY - hudBottom) - stageH) * 0.48);
    var panR = Math.round(clamp(stageH * 0.40, 186, 212));
    var panScale = panR / 196;
    var panCx = thermalMirrorOn ? 278 : 296;
    var panCy = Math.round(stageTop + stageH * 0.47);
    var stripH = Math.round(clamp(stageH * 0.48, 236, 286));
    var stripY = Math.round(panCy - stripH * 0.54);
    var speedPref = Math.max(stripY + stripH + 22, Math.round(panCy + panR * 0.56));
    var speedMax = (ctrlY - 168 >= stripY + stripH + 14) ? (ctrlY - 168) : (ctrlY - 94);
    var speedBtnY = Math.min(speedMax, speedPref);
    return {
      knobBgR: knobBgR,
      knobCx: knobCx,
      knobCy: knobCy,
      ctrlGap: ctrlGap,
      ctrlH: ctrlH,
      ctrlY: ctrlY,
      hudBottom: hudBottom,
      stageH: stageH,
      stageTop: stageTop,
      panR: panR,
      panScale: panScale,
      panCx: panCx,
      panCy: panCy,
      stripH: stripH,
      stripY: stripY,
      speedBtnY: speedBtnY
    };
  }

  function getRestStageLayout() {
    var btnH = 88;
    var btnY = safeBottomY - btnH;
    var matY = safeTopY + 96;
    var matH = Math.min(Math.round(0.46 * usableH), Math.max(320, btnY - matY - 160));
    var rackH = Math.round(matH * 0.62);
    var rackY = Math.round(matY + (matH - rackH) * 0.5);
    var steakCy = rackY + rackH * 0.5 - 4;
    var midCenterY = (matY + matH + btnY) * 0.5;
    var numY = Math.round(midCenterY - 24);
    var barY = numY + 62;
    return {
      btnH: btnH,
      btnY: btnY,
      matY: matY,
      matH: matH,
      rackH: rackH,
      rackY: rackY,
      steakCy: steakCy,
      numY: numY,
      barY: barY
    };
  }

  function getSliceStageLayout() {
    var hintY = safeBottomY - 22;
    var headerBottom = safeTopY + 64;
    var matH = Math.min(Math.round(0.68 * usableH), Math.max(480, (hintY - 24) - (headerBottom + 10)));
    var matY = Math.round(headerBottom + ((hintY - 24 - headerBottom) - matH) * 0.48);
    var cy = Math.round(matY + matH * 0.40);
    var halfLen = Math.round(clamp(matH * 0.17, 134, 150));
    return {
      hintY: hintY,
      headerBottom: headerBottom,
      matY: matY,
      matH: matH,
      cy: cy,
      halfLen: halfLen
    };
  }

  function getSliceGuideCoords() {
    var L = getSliceStageLayout();
    var cy = L.cy;
    // 「逆纹」下刀线垂直于牛排模型里的主肌纤维
    var cutAng = SteakModel.FIBER_ANG - Math.PI / 2;
    var halfLen = L.halfLen;
    return {
      cx: 360,
      cy: cy,
      ang: cutAng,
      x1: 360 - Math.cos(cutAng) * halfLen,
      y1: cy - Math.sin(cutAng) * halfLen,
      x2: 360 + Math.cos(cutAng) * halfLen,
      y2: cy + Math.sin(cutAng) * halfLen
    };
  }

  function completeSlice() {
    if (sliced || !sim) return;
    ensureAudio();
    AudioManager.triggerSliceDuck();
    playSfx('slice');
    triggerHaptic();
    var guide = getSliceGuideCoords();
    knifeExit = knifeState.active
      ? { x: knifeState.x, y: knifeState.y, angle: guide.ang }
      : { x: guide.x2, y: guide.y2, angle: guide.ang };
    knifeState.active = false;
    sliced = true;
    sliceProgress = 0;
    var slicedEarly = !sim.state.restPeakReached && sim.state.restTime < restTargetSec * 0.5;
    resultReport = sim.evaluateResult(slicedEarly);
    resultReport.slicedEarly = slicedEarly;
    score = resultReport.total;
  }

  function triggerAutoKnifeSlice() {
    if (sliced || knifeState.autoAnim) return;
    knifeState.autoAnim = true;
    knifeState.autoT = 0;
    knifeState.active = true;
    sliceTrail = [];
    playSfx('slice');
  }

  function finishToResult() {
    phase = score >= 60 ? 'won' : 'lost';
    subPhase = 'result';
    sliced = false;
    sliceProgress = 0;
    knifeState.active = false;
    knifeState.autoAnim = false;
    popups = [];
    particles = [];
    silenceCookLoops();
    completeTutorial();
    if (firstOrder) {
      firstOrderVerdict = firstOrder.verdict(resultReport.coreMax);
      firstOrder = null;
      writeFlag(FIRST_ORDER_KEY);
    }
    AudioManager.playResultStinger(resultReport ? resultReport.stamp : 'B');
    emitPhase();
  }

  function resetRoundVisualState() {
    silenceCookLoops();
    phase = 'title';
    subPhase = 'prep';
    chefReviewOpen = false;
    chefReviewUnlocked = false;
    tutorial.active = false;
    tutorial.justFinished = false;
    firstOrder = null;
    firstOrderVerdict = null;
    sliced = false;
    sliceProgress = 0;
    herbsMenuOpen = false;
    aromaticDrops = {};
    aromaticDropSeq = 0;
    tongsFlip.active = false;
    knifeState.active = false;
    knifeState.autoAnim = false;
    particles = [];
    popups = [];
    emitPhase();
  }

  function goHome() {
    playSfx('tap');
    titleView = 'menu';
    resetRoundVisualState();
  }

  function goSetup() {
    playSfx('tap');
    titleView = 'setup';
    resetRoundVisualState();
  }

  /* =========================================================================
   * 7. 物理子步进 + 4 项智能自动刹车 + 就地浮动气泡
   * ========================================================================= */
  function stepSimOnce() {
    if (!sim) return;
    var ev = sim.step();
    var st = sim.state;

    // 第一单由导演推进节拍，不弹常规提示
    if (firstOrder && subPhase === 'sear') {
      firstOrder.afterStep();
      if (st.bastingActiveTimer > 0) {
        basteSpoon.active = true;
        basteSpoon.timer = 0.3;
      }
      if (firstOrder.scale() === 0) {
        autoBrakeHitThisStep = true;
        playSfx('chime');
      }
      if (firstOrder.mustPull()) {
        autoBrakeHitThisStep = true;
        pullFirstOrder();
      }
      return;
    }
    if (tutorial.active) slowForNewStep();
    var searAnchorY = getSearStageLayout().panCy - 44;
    var anchorX = thermalMirrorOn ? 278 : 324;
    var anchorY = searAnchorY;

    if (subPhase === 'sear') {
      if (ev.broke100) {
        spawnPopup('表皮干爽', anchorX, anchorY, PAL.sage);
        triggerAutoBrake('表皮干爽', PAL.sage);
      }
      if (ev.maillardOnset) spawnPopup('焦香涌现', anchorX + 34, anchorY - 24, PAL.accent);
      if (ev.panHitButterWindow) {
        spawnPopup('可下黄油', anchorX, anchorY - 10, PAL.butterLip);
        triggerAutoBrake('可下黄油', PAL.butterLip);
      }
      if (ev.butterGolden) spawnPopup('黄油榛果', anchorX + 18, anchorY - 28, PAL.butterLip);
      if (ev.panButterOverheat) {
        spawnPopup('即将焦苦', anchorX, anchorY - 16, PAL.stamp);
        triggerAutoBrake('即将焦苦', PAL.stamp);
      }
      if (ev.oilSmokingStart) spawnPopup('油烟过热', anchorX - 24, anchorY - 16, PAL.stamp);
      if (ev.aromaticBurning) spawnPopup('蒜香焦苦', anchorX + 18, anchorY - 20, PAL.stamp);
      if (ev.fatCapGolden) {
        spawnPopup('油边金黄', anchorX, anchorY - 12, PAL.butterLip);
        triggerAutoBrake('油边金黄', PAL.butterLip);
      }

      var pullEst = st.targetCoreC - 5.2;
      if (!nearPullNotified && sim.getCoreTemp() >= pullEst - 3.0) {
        nearPullNotified = true;
        spawnPopup('临近起锅', anchorX, anchorY - 16, PAL.accent);
        triggerAutoBrake('临近起锅', PAL.accent, 'near');
      }
    } else if (subPhase === 'rest') {
      if (ev.restPeakReached) {
        spawnPopup('余温达峰', 360, getRestStageLayout().steakCy - 64, PAL.accent);
        triggerAutoBrake('余温达峰', PAL.accent, 'final');
      }
    }
  }

  /* =========================================================================
   * 8. 粒子与动效更新（按真实墙钟 dt，快进不变形）
   * ========================================================================= */
  function emitBurstAtPan(cx, cy) {
    for (var i = 0; i < 10; i++) {
      var a = (i / 10) * TAU + Math.random() * 0.4;
      particles.push({
        x: cx + Math.cos(a) * 55,
        y: cy + Math.sin(a) * 35,
        vx: Math.cos(a) * (45 + Math.random() * 45),
        vy: Math.sin(a) * (30 + Math.random() * 35) - 25,
        r: 7 + Math.random() * 8,
        age: 0, maxAge: 0.7, kind: 'steam'
      });
    }
  }

  function emitParticles() {
    if (!sim || phase !== 'playing') return;
    var st = sim.state;
    if (subPhase === 'sear') {
      var sLay = getSearStageLayout();
      var cx = sLay.panCx;
      var cy = sLay.panCy + 6;
      var botT = st.T[0];
      if (st.oilSmoking) {
        particles.push({
          x: cx + (Math.random() - 0.5) * 180,
          y: cy + (Math.random() - 0.5) * 80,
          vx: (Math.random() - 0.5) * 18,
          vy: -48 - Math.random() * 28,
          r: 18 + Math.random() * 18,
          age: 0, maxAge: 1.35, kind: 'smoke'
        });
      } else if (st.posture === 'edge' && st.fatCapTemp >= 115) {
        if (Math.random() < 0.78) {
          particles.push({
            x: cx + (Math.random() - 0.5) * 130,
            y: cy + 28 + (Math.random() - 0.5) * 20,
            vx: (Math.random() - 0.5) * 22,
            vy: -16 - Math.random() * 16,
            r: 3 + Math.random() * 4,
            age: 0, maxAge: 0.55, kind: 'bubble',
            dark: st.fatCapChar > 25
          });
        }
        if (Math.random() < 0.45) {
          particles.push({
            x: cx + (Math.random() - 0.5) * 120,
            y: cy + 12,
            vx: (Math.random() - 0.5) * 14,
            vy: -32 - Math.random() * 18,
            r: 9 + Math.random() * 9,
            age: 0, maxAge: 0.95, kind: 'steam'
          });
        }
      } else if (botT >= 96) {
        var wet = st.WInit[0] > 1e-9 ? st.W[0] / st.WInit[0] : 0;
        if (wet > 0.08 || Math.random() < 0.45) {
          particles.push({
            x: cx + (Math.random() - 0.5) * 170,
            y: cy + (Math.random() - 0.5) * 70,
            vx: (Math.random() - 0.5) * 14,
            vy: -34 - Math.random() * 22,
            r: 10 + Math.random() * 12,
            age: 0, maxAge: 1.1, kind: 'steam'
          });
        }
      }
      if (st.butterAdded && st.panTemp >= 102) {
        particles.push({
          x: cx + (Math.random() - 0.5) * 200,
          y: cy + (Math.random() - 0.5) * 110,
          vx: (Math.random() - 0.5) * 10,
          vy: -12 - Math.random() * 10,
          r: 3 + Math.random() * 4.5,
          age: 0, maxAge: 0.65, kind: 'bubble',
          dark: st.panTemp > 160
        });
      }
    } else if (subPhase === 'rest') {
      if (Math.random() < 0.55) {
        particles.push({
          x: 320 + (Math.random() - 0.5) * 160,
          y: getRestStageLayout().steakCy - 40 + (Math.random() - 0.5) * 40,
          vx: (Math.random() - 0.5) * 10,
          vy: -28 - Math.random() * 18,
          r: 14 + Math.random() * 14,
          age: 0, maxAge: 1.5, kind: 'steam'
        });
      }
    }
  }

  function updateVisuals(dt) {
    if (wipeAnim > 0) wipeAnim = Math.max(0, wipeAnim - dt * 2.4);
    if (panShake > 0) panShake = Math.max(0, panShake - dt * 4.2);

    // 燃气旋钮阻尼平滑转动
    knobDisplayDeg += (knobTargetDeg - knobDisplayDeg) * Math.min(1, dt * 15);

    // 不锈钢牛排夹 180° 翻面动画步进
    if (tongsFlip.active) {
      tongsFlip.progress += dt / 0.64;
      if (!tongsFlip.swapped && tongsFlip.progress >= 0.47 && sim) {
        tongsFlip.swapped = true;
        sim.flip();
        if (firstOrder) firstOrder.flipped();
      }
      if (!tongsFlip.landed && tongsFlip.progress >= 0.74) {
        tongsFlip.landed = true;
        panShake = 1.0;
        playSfx('flip');
        playSfx('sizzleBurst');
        triggerHaptic();
        var burstLay = getSearStageLayout();
        emitBurstAtPan(burstLay.panCx, burstLay.panCy + 6);
        if (firstOrder) spawnPopup('焦壳出来了', burstLay.panCx, burstLay.panCy - burstLay.panR * 0.62, PAL.accent);
      }
      if (tongsFlip.progress >= 1.0) {
        tongsFlip.active = false;
        tongsFlip.progress = 0;
      }
    }

    if (basteSpoon.timer > 0) {
      basteSpoon.timer = Math.max(0, basteSpoon.timer - dt);
      basteSpoon.phase += dt * 7.5;
      if (basteSpoon.timer === 0) basteSpoon.active = false;
    }

    if (speedBtnHolding && performance.now() - speedBtnDownAt >= 280) {
      pace.press(true);
      speedBtnUsedHold = true;
    }
    if (phase === 'playing') pace.tick(dt);

    if (firstOrder) {
      // 余温预测分摊到每一帧推进；醒肉达峰后短暂停留，自动进入切开
      if (subPhase === 'sear') firstOrder.tickForecast(150);
      var fc = firstOrder.forecast();
      if (fc !== null) forecastShown = forecastShown ? forecastShown + (fc - forecastShown) * Math.min(1, dt * 8) : fc;
      if (subPhase === 'rest' && sim.state.restPeakReached) {
        restPeakHold += dt;
        if (restPeakHold >= 0.9) enterSlicePhase();
      }
    }

    // 切开页：自动刀切动画（点按或托管模式下完整播放牛排刀沿逆纹斜切过程）
    if (phase === 'playing' && subPhase === 'slice' && knifeState.autoAnim && !sliced) {
      knifeState.autoT += dt / 0.42;
      var guide = getSliceGuideCoords();
      var u = clamp(knifeState.autoT, 0, 1);
      knifeState.x = lerp(guide.x1, guide.x2, u);
      knifeState.y = lerp(guide.y1, guide.y2, u);
      knifeState.angle = guide.ang;
      sliceTrail.push({ x: knifeState.x, y: knifeState.y });
      if (knifeState.autoT >= 1.0) {
        knifeState.autoAnim = false;
        completeSlice();
      }
    }

    // 切开页：三段式无重叠转场严格按真实秒推进（0–0.35s 分半 -> 0.35–0.65s 退场与切面浮现 -> 0.65–1.15s 定格结算）
    if (phase === 'playing' && subPhase === 'slice' && sliced) {
      sliceProgress += dt;
      if (sliceProgress >= 1.15) finishToResult();
    }

    for (var i = particles.length - 1; i >= 0; i--) {
      var p = particles[i];
      p.age += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.age >= p.maxAge) particles.splice(i, 1);
    }

    for (var j = popups.length - 1; j >= 0; j--) {
      var u2 = popups[j];
      u2.age += dt;
      u2.y -= 28 * dt;
      if (u2.age >= u2.maxAge) popups.splice(j, 1);
    }
  }

  /* =========================================================================
   * 9. 方案 D 基础绘形原语、纯图标顶栏与动态快进胶囊
   * ========================================================================= */
  function roundRectPath(g, x, y, w, h, r) {
    r = Math.min(r, w * 0.5, h * 0.5);
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  }

  function regHit(id, x, y, w, h, onTap, meta) {
    hitRegions.push({ id: id, x: x, y: y, w: w, h: h, onTap: onTap, meta: meta || null });
  }

  function drawKeycap(id, x, y, w, h, label, opts) {
    opts = opts || {};
    var r = opts.radius || 20;
    var fill = opts.fill || PAL.accent;
    var lip = opts.lip || PAL.accentLip;
    var textCol = opts.textCol || '#FFF4E3';
    var fontSize = opts.fontSize || 28;
    var isDown = pressedId === id;
    var shiftY = isDown ? 3 : 0;

    roundRectPath(ctx, x, y + 4, w, h, r);
    ctx.fillStyle = lip;
    ctx.fill();

    roundRectPath(ctx, x, y + shiftY, w, h, r);
    ctx.fillStyle = fill;
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = textCol;
    ctx.font = 'bold ' + fontSize + 'px ' + FONT_FAMILY;
    ctx.fillText(label, x + w * 0.5, y + shiftY + h * 0.5 + 1);

    if (opts.onTap) regHit(id, x, y, w, h + 4, opts.onTap, opts.meta);
  }

  function drawMuteIcon(cx, cy) {
    var iconSize = 48;
    var isMuted = AudioManager.isMuted();
    ctx.save();
    ctx.translate(cx, cy);
    var sCol = isMuted ? PAL.inkMuted : PAL.ink;
    ctx.fillStyle = sCol;
    ctx.strokeStyle = sCol;
    ctx.lineWidth = 2.8;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-12, -5);
    ctx.lineTo(-6, -5);
    ctx.lineTo(2, -12);
    ctx.lineTo(2, 12);
    ctx.lineTo(-6, 5);
    ctx.lineTo(-12, 5);
    ctx.closePath();
    ctx.fill();
    if (!isMuted) {
      ctx.beginPath();
      ctx.arc(4, 0, 7, -0.75, 0.75);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(4, 0, 12.5, -0.75, 0.75);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(7, -6);
      ctx.lineTo(17, 6);
      ctx.moveTo(17, -6);
      ctx.lineTo(7, 6);
      ctx.stroke();
    }
    ctx.restore();
    regHit('icon_mute', cx - iconSize * 0.5, cy - iconSize * 0.5, iconSize, iconSize, function () {
      AudioManager.toggleMute();
    });
  }

  function drawIconButtons(rightEdgeX, centerY) {
    var iconSize = 48;
    var refreshCx = rightEdgeX - 24;
    var soundCx = refreshCx - 64;
    drawMuteIcon(soundCx, centerY);

    ctx.save();
    ctx.translate(refreshCx, centerY);
    ctx.strokeStyle = PAL.ink;
    ctx.lineWidth = 2.8;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, 12, -0.55, Math.PI * 1.45);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(5, -13);
    ctx.lineTo(12.5, -7);
    ctx.lineTo(5, -3.5);
    ctx.stroke();
    ctx.restore();
    regHit('icon_home', refreshCx - iconSize * 0.5, centerY - iconSize * 0.5, iconSize, iconSize, goHome);
  }

  function drawFastBadge(rightX, y, label) {
    var w = 178;
    var h = 32;
    var x = rightX - w;
    var now = performance.now() * 0.007;

    roundRectPath(ctx, x, y, w, h, 16);
    ctx.fillStyle = PAL.accent;
    ctx.fill();

    for (var k = 0; k < 3; k++) {
      var a = 0.35 + 0.65 * Math.pow(Math.max(0, Math.sin(now - k * 0.85)), 2);
      var ax = x + 16 + k * 8.5;
      var ay = y + h * 0.5;
      ctx.strokeStyle = 'rgba(255,244,227,' + a.toFixed(2) + ')';
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(ax - 2.8, ay - 4.2);
      ctx.lineTo(ax + 2.2, ay);
      ctx.lineTo(ax - 2.8, ay + 4.2);
      ctx.stroke();
    }

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFF4E3';
    ctx.font = 'bold 16px ' + FONT_FAMILY;
    ctx.fillText(label, x + 46, y + h * 0.5 + 0.5);
  }

  /* =========================================================================
   * 10. 部位解剖轮廓 + 分级霜降雪花纹 + 动态独立三香料 + 牛排夹 + 逆纹刀 + 纯图标燃气旋钮
   * ========================================================================= */
  // 单一数据源：直接调用 SI 引擎基于知识库 color_hex 与不可逆最高峰值温映射颜色
  function donenessColor(peakTempC) {
    return vivid(SI.donenessColorFromPeakTemp(KB, peakTempC));
  }

  // 动态独立三种香料绘制：根据香料 ID 与投放序号错落分布，并随锅温/淋油轻微律动
  function drawIndependentAromatics(g, cx, cy, aromMap, scale, burnt, dynOpts) {
    if (!aromMap) return;
    dynOpts = dynOpts || {};
    var panTemp = dynOpts.panTemp || 22;
    var basting = !!dynOpts.basting;
    var drops = dynOpts.drops || {};
    var now = performance.now();
    var sizzleAmp = panTemp > 115 ? clamp((panTemp - 115) / 90, 0.2, 1.0) : 0;

    function applyDropTransform(key, defaultOff) {
      var d = drops[key] || defaultOff;
      var age = d.dropAtMs ? clamp((now - d.dropAtMs) / 280, 0, 1) : 1;
      var popScale = age < 1 ? (1.26 - 0.26 * (1 - Math.pow(1 - age, 3))) : 1;
      var phaseSeed = (d.order || 1) * 2.1 + (key === 'garlic' ? 0 : (key === 'thyme' ? 1.7 : 3.4));
      var jitX = sizzleAmp > 0 ? Math.sin(now * 0.032 + phaseSeed) * (1.2 * sizzleAmp) : 0;
      var jitY = sizzleAmp > 0 ? Math.cos(now * 0.028 + phaseSeed * 1.3) * (1.0 * sizzleAmp) : 0;
      var bobY = basting ? Math.sin(now * 0.011 + phaseSeed) * 3.2 : 0;
      var bobAng = basting ? Math.sin(now * 0.009 + phaseSeed) * 0.08 : 0;

      g.translate(cx + (d.xOff + jitX) * scale, cy + (d.yOff + jitY + bobY) * scale);
      g.rotate((d.angle || 0) + bobAng);
      g.scale(scale * popScale, scale * popScale);
    }

    // 1. 拍蒜（两瓣带皮轻错位散落）
    if (aromMap.garlic) {
      g.save();
      applyDropTransform('garlic', { xOff: -32, yOff: -18, angle: -0.25, order: 1 });
      var gc = burnt ? '#6B3520' : '#FFF4E3';
      var gs = burnt ? '#3C1420' : '#D58AA6';
      var cloves = [{ x: -12, y: 4, a: -0.35 }, { x: 14, y: -7, a: 0.48 }];
      for (var i = 0; i < cloves.length; i++) {
        g.fillStyle = 'rgba(42,30,74,0.12)';
        g.beginPath();
        g.ellipse(cloves[i].x + 2, cloves[i].y + 4, 15, 10, cloves[i].a, 0, TAU);
        g.fill();
        g.fillStyle = gc;
        g.beginPath();
        g.ellipse(cloves[i].x, cloves[i].y, 15, 10, cloves[i].a, 0, TAU);
        g.fill();
        g.strokeStyle = gs;
        g.lineWidth = 2;
        g.stroke();
      }
      g.restore();
    }

    // 2. 百里香（细小圆叶温和草本，按投放位自然斜落）
    if (aromMap.thyme) {
      g.save();
      applyDropTransform('thyme', { xOff: 22, yOff: -10, angle: 0.28, order: 2 });
      var ts = burnt ? '#4A2420' : '#1F6350';
      var tl = burnt ? '#6B3A20' : '#57B07A';
      g.strokeStyle = ts;
      g.lineWidth = 2.4;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(-34, 12);
      g.quadraticCurveTo(0, -2, 36, -12);
      g.stroke();
      g.fillStyle = tl;
      for (var k = 0; k < 9; k++) {
        var t = k / 8;
        var lx = lerp(-30, 32, t);
        var ly = lerp(10, -11, t);
        for (var s = -1; s <= 1; s += 2) {
          g.beginPath();
          g.ellipse(lx + s * 3, ly + s * 5.8, 5.2, 2.7, s * 0.7 - 0.3, 0, TAU);
          g.fill();
        }
      }
      g.restore();
    }

    // 3. 迷迭香（深松绿木质茎 + 放射细长针叶，独立错位倾角）
    if (aromMap.rosemary) {
      g.save();
      applyDropTransform('rosemary', { xOff: -12, yOff: 22, angle: -0.38, order: 3 });
      var rs = burnt ? '#3C1C1C' : '#134436';
      var rn = burnt ? '#5C3020' : '#2F8F68';
      g.strokeStyle = rs;
      g.lineWidth = 3.2;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(-38, -4);
      g.quadraticCurveTo(0, 6, 38, 12);
      g.stroke();
      g.strokeStyle = rn;
      g.lineWidth = 2.6;
      for (var n = 0; n < 10; n++) {
        var u = n / 9;
        var nx = lerp(-32, 34, u);
        var ny = lerp(-2, 11, u);
        g.beginPath();
        g.moveTo(nx, ny);
        g.lineTo(nx + 7, ny - 13);
        g.moveTo(nx, ny);
        g.lineTo(nx + 4, ny + 13);
        g.stroke();
      }
      g.restore();
    }
  }

  /* ---------- 牛排贴图：几何算一次，焦壳变化时只重新上色，见 play/steak_model.js ---------- */
  var STEAK_RX = 172;          // 模型固定按这个尺寸算，各屏缩放使用
  var STEAK_RY = 113;
  var STEAK_W = 404;
  var STEAK_FIRST_MS = 60;     // 首次出现时最多占用一帧的时间，没算完先显示纯色轮廓
  var STEAK_STEP_MS = 10;
  var STEAK_LIVE_GAP = 120;    // 煎制时两次重新上色的最短间隔
  var steakGeoms = [];
  var steakSkins = [];

  // 取最近用过的缓存；没有就新建，超出上限丢掉最久没用的
  function cached(list, key, max, make) {
    for (var i = 0; i < list.length; i++) {
      if (list[i].key === key) {
        var hit = list.splice(i, 1)[0];
        list.push(hit);
        return hit;
      }
    }
    var item = make(list.length >= max ? list.shift() : null);
    item.key = key;
    list.push(item);
    return item;
  }

  // 肉比背景只略提饱和，太艳就不像肉了
  function meatTone(c) {
    var l = c[0] * 0.30 + c[1] * 0.59 + c[2] * 0.11;
    return [
      clamp(l + (c[0] - l) * 1.18 + 8, 0, 255),
      clamp(l + (c[1] - l) * 1.18 + 1, 0, 255),
      clamp(l + (c[2] - l) * 1.18 + 2, 0, 255)
    ];
  }

  function rawMeatColor(cutId, imfPct, dry) {
    var c;
    if (cutId === 'filet_mignon') c = imfPct >= 22 ? [172, 54, 62] : [150, 30, 40];
    else if (imfPct >= 22) c = [196, 82, 84];
    else if (imfPct >= 10) c = [176, 46, 50];
    else c = [156, 32, 40];
    return dry ? lerpRgb(c, [112, 24, 34], 0.40) : c;
  }

  function newRaster(old, w, h) {
    var cv = old ? old.cv : document.createElement('canvas');
    cv.width = w;
    cv.height = h;
    var cg = cv.getContext('2d');
    return { cv: cv, cg: cg, img: cg.createImageData(w, h), at: 0, cost: 0, shown: '' };
  }

  // 重绘限频：上次重绘越慢，间隔越长，慢机型不会被重绘占满
  function skinStale(skin, look, gap) {
    return skin.shown !== look && (!skin.shown || performance.now() - skin.at >= Math.max(gap, skin.cost * 6));
  }

  function commitSkin(skin, look, startedAt) {
    skin.cg.putImageData(skin.img, 0, 0);
    skin.shown = look;
    skin.at = performance.now();
    skin.cost = skin.at - startedAt;
  }

  function getSteakSkin(o, sync) {
    var depth = Math.round(14 + (o.thickMm - 15) * 0.55);
    var h = Math.round(STEAK_RY * 2.10) + depth + 8;
    var geoKey = [o.cutId, o.imfPct, depth].join('_');
    var geo = cached(steakGeoms, geoKey, 4, function () {
      return { job: SteakModel.startTop(o.cutId, o.imfPct, STEAK_W, h, STEAK_RX, STEAK_RY, depth), begun: false };
    });
    if (!geo.job.done) {
      SteakModel.stepTop(geo.job, geo.begun ? STEAK_STEP_MS : STEAK_FIRST_MS, sync ? null : function () { return performance.now(); });
      geo.begun = true;
      if (!geo.job.done) return null;
    }

    var look = [o.crust, o.charAmt, o.wet, o.dry, o.butter, o.fibers, o.fatExtra].join('_');
    // 煎制中的那块肉独占一张贴图并限频，其余画面各按状态缓存
    var skin = cached(steakSkins, geoKey + '|' + (o.live ? 'live' : look), 6, function (old) { return newRaster(old, STEAK_W, h); });
    if (skinStale(skin, look, STEAK_LIVE_GAP)) {
      var t0 = performance.now();
      var raw = rawMeatColor(o.cutId, o.imfPct, o.dry);
      var lut = new Float32Array(303);
      for (var i = 0; i <= 100; i++) lut.set(meatTone(SI.crustColorFromState(raw, i, 0)), i * 3);
      o.meatLut = lut;
      SteakModel.shadeTop(geo.job.model, o, skin.img.data);
      commitSkin(skin, look, t0);
    }
    return skin;
  }

  function drawSteakArt(g, cx, cy, rx, ry, opts) {
    opts = opts || {};
    var cutId = opts.cutId || 'ribeye';
    var flip = Math.max(0.16, Math.abs(opts.flipScale !== undefined ? opts.flipScale : 1));
    var lift = opts.shadowLift || 0;
    var fatRendered = opts.fatCapRendered || 0;
    var look = {
      cutId: cutId,
      imfPct: opts.imfPct !== undefined ? opts.imfPct : 10,
      thickMm: opts.thickMm || 30,
      // 分档，避免肉眼看不出的变化也触发重绘
      crust: Math.round(clamp(opts.crust || 0, 0, 100) / 2) * 2,
      charAmt: Math.round((opts.charAmt || 0) / 3) * 3,
      wet: Math.round((opts.wetLevel || 0) * 5) / 5,
      dry: !!opts.dryMatte,
      butter: !!opts.butterGloss,
      fibers: !!opts.showFibers,
      fatExtra: cutId === 'striploin' ? Math.round(fatRendered / 4) * 2 : 0,
      live: !!opts.live
    };
    var kx = rx / STEAK_RX;
    var ky = ry / STEAK_RY;
    var skin = getSteakSkin(look, g !== ctx);

    g.save();
    g.translate(cx, cy);

    // 投影：牛排夹提起时下移、变淡
    g.save();
    g.translate(9 * kx, (24 + (look.thickMm - 15) * 0.55) * ky * flip + lift * 0.8);
    g.scale(1 + lift * 0.002, flip);
    SteakModel.tracePath(g, cutId, rx * 1.01, ry * 1.01);
    g.fillStyle = 'rgba(28,8,44,' + clamp(0.40 - lift * 0.003, 0.16, 0.40).toFixed(2) + ')';
    g.fill();
    g.restore();

    g.save();
    g.scale(kx, ky * flip);
    if (skin) {
      g.drawImage(skin.cv, -STEAK_W / 2, -(skin.cv.height - Math.round(14 + (look.thickMm - 15) * 0.55)) / 2);
    } else {
      SteakModel.tracePath(g, cutId, STEAK_RX, STEAK_RY);
      g.fillStyle = rgbStr(meatTone(SI.crustColorFromState(rawMeatColor(cutId, look.imfPct, look.dry), look.crust, look.charAmt)).map(Math.round));
      g.fill();
    }
    g.restore();

    // 备料湿表皮水珠（风干后消失）
    if (opts.droplets && opts.droplets.length > 0 && !look.dry) {
      for (var d = 0; d < opts.droplets.length; d++) {
        var dr = opts.droplets[d];
        if (dr.alive <= 0.05) continue;
        var dxp = dr.nx * rx * 0.76;
        var dyp = dr.ny * ry * 0.72;
        var rr = dr.r * dr.alive * (opts.dropletScale || 1);
        g.fillStyle = 'rgba(70,40,130,0.34)';
        g.beginPath();
        g.ellipse(dxp + 1.5, dyp + 3, rr * 1.15, rr * 0.92, 0.2, 0, TAU);
        g.fill();
        g.fillStyle = '#BFD9FF';
        g.beginPath();
        g.ellipse(dxp, dyp, rr * 1.15, rr * 0.90, 0.2, 0, TAU);
        g.fill();
        g.fillStyle = '#FFFFFF';
        g.beginPath();
        g.arc(dxp - rr * 0.3, dyp - rr * 0.25, rr * 0.32, 0, TAU);
        g.fill();
      }
    }

    if (opts.aromaticsOnTop) {
      drawIndependentAromatics(g, 0, -4, opts.aromaticsOnTop, 1.0, opts.aromaticBurnt, opts.aromaticDyn);
    }

    g.restore();
  }

  // 不锈钢牛排夹绘制（随翻面进度从侧边伸入、夹起、180° 翻转、落锅退出）
  function drawSteakTongs(g, steakCx, steakCy, liftY, progress) {
    // 0..0.22 伸入夹紧 | 0.22..0.74 提起翻转落锅 | 0.74..1.0 松开撤出
    var reach;
    var pinch; // 0 = 夹紧, 1 = 张开
    var tilt = 0;
    if (progress < 0.22) {
      var u1 = progress / 0.22;
      reach = 1 - Math.pow(1 - u1, 2);
      pinch = 1 - u1;
    } else if (progress < 0.74) {
      var u2 = (progress - 0.22) / 0.52;
      reach = 1;
      pinch = 0;
      tilt = Math.sin(u2 * Math.PI) * -0.22;
    } else {
      var u3 = (progress - 0.74) / 0.26;
      reach = 1 - u3 * u3;
      pinch = Math.min(1, u3 * 1.5);
    }

    var baseX = lerp(steakCx + 340, steakCx + 150, reach);
    var baseY = steakCy + liftY - 12;

    g.save();
    g.translate(baseX, baseY);
    g.rotate(tilt);

    var spread = 16 + pinch * 26;
    // 上下两支拉丝不锈钢夹臂
    for (var arm = -1; arm <= 1; arm += 2) {
      g.save();
      g.strokeStyle = 'rgba(42,30,74,0.16)';
      g.lineWidth = 13;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(120, arm * 4 + 8);
      g.quadraticCurveTo(10, arm * (spread * 0.7) + 8, -142, arm * spread + 8);
      g.stroke();

      g.strokeStyle = PAL.steel;
      g.lineWidth = 11;
      g.beginPath();
      g.moveTo(120, arm * 4);
      g.quadraticCurveTo(10, arm * (spread * 0.7), -142, arm * spread);
      g.stroke();

      g.strokeStyle = PAL.steelHi;
      g.lineWidth = 3.2;
      g.beginPath();
      g.moveTo(112, arm * 3 - 2);
      g.quadraticCurveTo(10, arm * (spread * 0.7) - 2, -134, arm * spread - 2);
      g.stroke();

      // 扇贝形不锈钢夹头
      g.fillStyle = PAL.steel;
      g.beginPath();
      g.ellipse(-148, arm * spread, 18, 11, arm * -0.18, 0, TAU);
      g.fill();
      g.fillStyle = PAL.steelHi;
      g.beginPath();
      g.ellipse(-150, arm * spread - 2, 9, 4, arm * -0.18, 0, TAU);
      g.fill();
      g.restore();
    }

    // 尾部U形弹性铆接环
    g.fillStyle = '#8D84C4';
    g.beginPath();
    g.arc(122, 0, 12, 0, TAU);
    g.fill();
    g.fillStyle = PAL.ink;
    g.beginPath();
    g.arc(122, 0, 5, 0, TAU);
    g.fill();

    g.restore();
  }

  // 厚涂插画的公共笔触：提高饱和的上色、不规则色块、干刷纹
  function vivid(c) {
    var l = c[0] * 0.30 + c[1] * 0.59 + c[2] * 0.11;
    return [
      Math.round(clamp(l + (c[0] - l) * 1.38 + 12, 0, 255)),
      Math.round(clamp(l + (c[1] - l) * 1.38 + 2, 0, 255)),
      Math.round(clamp(l + (c[2] - l) * 1.30 + 4, 0, 255))
    ];
  }

  function traceBlob(g, cx, cy, r, seed, amp) {
    var n = 9;
    var pts = [];
    for (var i = 0; i < n; i++) {
      var a = (i / n) * TAU;
      var rr = r * (1 - amp + seededRand(seed + i * 5) * amp * 2);
      pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
    }
    g.beginPath();
    g.moveTo((pts[n - 1][0] + pts[0][0]) * 0.5, (pts[n - 1][1] + pts[0][1]) * 0.5);
    for (var k = 0; k < n; k++) {
      var q = pts[(k + 1) % n];
      g.quadraticCurveTo(pts[k][0], pts[k][1], (pts[k][0] + q[0]) * 0.5, (pts[k][1] + q[1]) * 0.5);
    }
    g.closePath();
  }

  // 在矩形范围内刷一组同向干笔触；调用方先裁剪好轮廓
  function drawDryBrush(g, x, y, w, h, ang, count, seed, col, maxW) {
    g.strokeStyle = col;
    g.lineCap = 'round';
    for (var i = 0; i < count; i++) {
      var s = seed + i * 7;
      var bx = x + seededRand(s + 1) * w;
      var by = y + seededRand(s + 2) * h;
      var len = (0.10 + seededRand(s + 3) * 0.24) * w;
      g.lineWidth = 1 + seededRand(s + 4) * maxW;
      g.beginPath();
      g.moveTo(bx, by);
      g.quadraticCurveTo(
        bx + Math.cos(ang) * len * 0.5, by + Math.sin(ang) * len * 0.5 + (seededRand(s + 5) - 0.5) * 8,
        bx + Math.cos(ang) * len, by + Math.sin(ang) * len);
      g.stroke();
    }
  }

  // 笔触多、但长时间不变的图层画一次存成贴图，低端机每帧只贴图。
  // key 必须包含所有会影响画面的量；画到主画布以外（导出缩略图）时直接画
  var SPRITE_MAX = 14;
  var spriteList = [];
  function drawSprite(g, key, x, y, w, h, paint) {
    if (g !== ctx) {
      g.save();
      g.translate(x, y);
      paint(g);
      g.restore();
      return;
    }
    var sc = fitScale * dpr;
    var full = key + '|' + w + 'x' + h + '@' + sc.toFixed(4);
    var hit = null;
    for (var i = 0; i < spriteList.length; i++) {
      if (spriteList[i].key === full) {
        hit = spriteList.splice(i, 1)[0];
        break;
      }
    }
    if (!hit) {
      // 满了就复用最久没用的那张画布，避免反复申请内存
      var old = spriteList.length >= SPRITE_MAX ? spriteList.shift() : null;
      var cv = old ? old.cv : document.createElement('canvas');
      cv.width = Math.ceil(w * sc);
      cv.height = Math.ceil(h * sc);
      var cg = cv.getContext('2d');
      cg.setTransform(1, 0, 0, 1, 0, 0);
      cg.clearRect(0, 0, cv.width, cv.height);
      cg.save();
      cg.scale(sc, sc);
      paint(cg);
      cg.restore();
      hit = { key: full, cv: cv, w: cv.width / sc, h: cv.height / sc };
    }
    spriteList.push(hit);
    g.drawImage(hit.cv, x, y, hit.w, hit.h);
  }

  // 砧板、备料盘、醒肉盘共用的色块台面
  function drawTray(x, y, w, h, r, base, lip, hi) {
    drawSprite(ctx, 'tray' + base, x, y, w, h + 10, function (g) {
      paintTray(g, 0, 0, w, h, r, base, lip, hi);
    });
  }

  function paintTray(ctx, x, y, w, h, r, base, lip, hi) {
    roundRectPath(ctx, x, y + 9, w, h, r);
    ctx.fillStyle = lip;
    ctx.fill();
    ctx.save();
    roundRectPath(ctx, x, y, w, h, r);
    ctx.fillStyle = base;
    ctx.fill();
    ctx.clip();
    drawDryBrush(ctx, x - 40, y, w, h, -0.16, 46, 71, hi, 5);
    ctx.fillStyle = 'rgba(255,240,205,0.13)';
    ctx.beginPath();
    ctx.moveTo(x + w * 0.52, y);
    ctx.lineTo(x + w * 0.80, y);
    ctx.lineTo(x + w * 0.44, y + h);
    ctx.lineTo(x + w * 0.10, y + h);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawLeaf(g, x, y, len, ang, col, vein) {
    g.save();
    g.translate(x, y);
    g.rotate(ang);
    g.fillStyle = col;
    g.beginPath();
    g.moveTo(-len * 0.5, 0);
    g.quadraticCurveTo(-len * 0.05, -len * 0.36, len * 0.5, 0);
    g.quadraticCurveTo(-len * 0.05, len * 0.36, -len * 0.5, 0);
    g.fill();
    g.strokeStyle = vein;
    g.lineWidth = Math.max(1.4, len * 0.05);
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(-len * 0.62, 0);
    g.lineTo(len * 0.34, 0);
    g.stroke();
    g.restore();
  }

  function drawPeppercorns(g, x, y, seed, count, spread) {
    for (var i = 0; i < count; i++) {
      g.fillStyle = i % 3 === 0 ? PAL.stamp : PAL.ink;
      g.beginPath();
      g.arc(x + (seededRand(seed + i * 3) - 0.5) * spread, y + (seededRand(seed + i * 3 + 1) - 0.5) * spread * 0.7, 4.5 + seededRand(seed + i) * 3.5, 0, TAU);
      g.fill();
    }
  }

  // 台面配料：盐碗、番茄、蒜头。纯装饰，不可点
  function drawSaltBowl(g, x, y, s) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    g.fillStyle = 'rgba(122,30,70,0.26)';
    g.beginPath(); g.ellipse(7, 12, 50, 47, 0, 0, TAU); g.fill();
    g.fillStyle = '#4A3C9C';
    g.beginPath(); g.arc(0, 0, 47, 0, TAU); g.fill();
    g.fillStyle = '#7C6FD0';
    g.beginPath(); g.arc(-2, -3, 40, 0, TAU); g.fill();
    g.fillStyle = '#2F2468';
    g.beginPath(); g.arc(0, 0, 35, 0, TAU); g.fill();
    traceBlob(g, 0, 2, 30, 31, 0.12);
    g.fillStyle = '#FFF4E3'; g.fill();
    traceBlob(g, 6, 9, 17, 57, 0.2);
    g.fillStyle = '#F4D3C6'; g.fill();
    g.restore();
  }

  function drawTomato(g, x, y, s) {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    g.fillStyle = 'rgba(122,30,70,0.26)';
    g.beginPath(); g.ellipse(6, 10, 34, 31, 0, 0, TAU); g.fill();
    g.fillStyle = '#A3152F';
    g.beginPath(); g.arc(0, 0, 32, 0, TAU); g.fill();
    g.fillStyle = '#DB2F3C';
    g.beginPath(); g.arc(-3, -4, 27, 0, TAU); g.fill();
    g.fillStyle = '#FF8E78';
    g.beginPath(); g.ellipse(-13, -13, 8, 4.5, -0.7, 0, TAU); g.fill();
    for (var i = 0; i < 5; i++) drawLeaf(g, Math.cos(i * 1.257) * 9, Math.sin(i * 1.257) * 9, 20, i * 1.257, '#1F6350', '#134436');
    g.restore();
  }

  function drawGarlicBulb(g, x, y, s) {
    g.save();
    g.translate(x, y);
    g.rotate(-0.4);
    g.scale(s, s);
    g.fillStyle = 'rgba(122,30,70,0.26)';
    g.beginPath(); g.ellipse(5, 11, 35, 30, 0, 0, TAU); g.fill();
    g.fillStyle = '#FFF4E3';
    g.beginPath();
    g.moveTo(-4, -42);
    g.quadraticCurveTo(-6, -24, -28, -12);
    g.quadraticCurveTo(-44, 14, -18, 28);
    g.quadraticCurveTo(0, 36, 18, 28);
    g.quadraticCurveTo(44, 14, 28, -12);
    g.quadraticCurveTo(8, -24, 7, -42);
    g.closePath();
    g.fill();
    g.strokeStyle = '#D58AA6';
    g.lineWidth = 3;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(-3, -26); g.quadraticCurveTo(-24, 0, -9, 27);
    g.moveTo(4, -26); g.quadraticCurveTo(24, 0, 9, 27);
    g.stroke();
    g.restore();
  }

  function drawButterDish(g, x, y, s) {
    g.save();
    g.translate(x, y);
    g.rotate(-0.22);
    g.scale(s, s);
    roundRectPath(g, -58, -30, 124, 82, 20);
    g.fillStyle = 'rgba(122,30,70,0.26)';
    g.fill();
    roundRectPath(g, -64, -42, 124, 82, 20);
    g.fillStyle = '#2C8C86';
    g.fill();
    roundRectPath(g, -56, -36, 108, 68, 15);
    g.fillStyle = '#6CC2B2';
    g.fill();
    roundRectPath(g, -40, -14, 72, 36, 5);
    g.fillStyle = '#D98A22';
    g.fill();
    roundRectPath(g, -40, -24, 72, 36, 5);
    g.fillStyle = '#FFD15C';
    g.fill();
    g.fillStyle = '#FFE9A8';
    g.fillRect(-34, -19, 40, 6);
    g.strokeStyle = '#E8A636';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(12, -24);
    g.lineTo(12, 21);
    g.stroke();
    g.restore();
  }

  // 灶边配料。minY / maxY 是上下文字与按钮的边界，放不下的那件不画，绝不压字
  function drawTableProps(cx, cy, r, compact, minY, maxY) {
    var top = cy - r * 1.22;
    var bot = cy + r * 1.24;
    var fit = [top - r * 0.17 > minY, bot + r * 0.12 < maxY, bot + r * 0.52 < maxY];
    var ox0 = r * 1.6;
    var oy0 = r * 1.6;
    drawSprite(ctx, 'props' + r + (compact ? 'c' : 'w') + fit.join(), cx - ox0, cy - oy0, r * 3.6, r * 3.5, function (g) {
      paintTableProps(g, ox0, oy0, r, compact, fit);
    });
  }

  function paintTableProps(ctx, cx, cy, r, compact, fit) {
    var top = cy - r * 1.22;
    var bot = cy + r * 1.24;
    if (fit[0]) {
      drawSaltBowl(ctx, cx - r * 1.24, top + r * 0.10, r / 190);
      drawLeaf(ctx, cx - r * 0.66, top - r * 0.03, r * 0.24, -0.5, '#1F6350', '#134436');
      drawLeaf(ctx, cx - r * 0.44, top + r * 0.01, r * 0.18, 0.5, '#3B8A63', '#1F6350');
      if (!compact) drawGarlicBulb(ctx, cx + r * 1.30, top + r * 0.20, r / 200);
    }
    if (!compact) {
      drawTomato(ctx, cx + r * 1.36, cy + r * 0.12, r / 200);
      drawTomato(ctx, cx + r * 1.50, cy + r * 0.40, r / 255);
    }
    if (fit[1]) {
      drawPeppercorns(ctx, cx - r * 1.12, bot - r * 0.08, 11, 9, r * 0.42);
      drawLeaf(ctx, cx - r * 0.66, bot, r * 0.22, 0.25, '#3B8A63', '#1F6350');
    }
    if (fit[2]) drawButterDish(ctx, cx + r * (compact ? 1.55 : 0.98), bot + r * 0.22, r / 200);
  }

  // 灶具 + 火焰 + 煎锅。火焰长度与颜色随旋钮功率 (0–2100W) 连续变化
  function drawSkilletArt(g, cx, cy, r, panId, opts) {
    opts = opts || {};
    var powerW = opts.stovePowerW !== undefined ? opts.stovePowerW : 0;
    var panTemp = opts.panTemp || 22;
    var skin = panId === 'tri_ply_stainless'
      ? { rim: '#A79FD6', side: '#7D74B4', base: '#D6D0F0', hi: '#F7F3FF', brush: 'rgba(141,132,196,0.34)', handle: '#8D84C4', handleHi: '#D6D0F0', oil: '#F3D39A', oilHi: '#FFF0C4' }
      : (panId === 'non_stick'
        ? { rim: '#2C7F84', side: '#154A54', base: '#1B5A63', hi: '#58B4B0', brush: 'rgba(88,180,176,0.20)', handle: '#154A54', handleHi: '#58B4B0', oil: '#4E7D5A', oilHi: '#F2C765' }
        : { rim: '#5347AC', side: '#2B2163', base: '#352A78', hi: '#8A7EE0', brush: 'rgba(138,126,224,0.22)', handle: '#40348F', handleHi: '#8A7EE0', oil: '#6B4290', oilHi: '#F2A95C' });

    g.save();
    g.translate(cx, cy);

    // 1. 灶具面板
    var half = r * 1.10;
    if (!opts.noHob) drawSprite(g, 'hob' + r, -half - 4, -half - 4, half * 2 + 16, half * 2 + 32, function (g) {
      g.translate(half + 4, half + 4);
      roundRectPath(g, -half + 6, -half + 22, half * 2, half * 2, r * 0.20);
      g.fillStyle = 'rgba(122,30,70,0.28)';
      g.fill();
      roundRectPath(g, -half, -half + 11, half * 2, half * 2, r * 0.20);
      g.fillStyle = '#3C1746';
      g.fill();
      g.save();
      roundRectPath(g, -half, -half, half * 2, half * 2, r * 0.20);
      g.fillStyle = '#6A2B63';
      g.fill();
      g.clip();
      drawDryBrush(g, -half - 20, -half, half * 2, half * 2, -0.5, 30, 41, 'rgba(178,84,128,0.26)', 5);
      g.restore();
    });

    // 2. 火焰
    if (powerW > 20) {
      var pRatio = clamp(powerW / SI.MAX_STOVE_W, 0, 1);
      var now = performance.now() * 0.009;
      g.fillStyle = 'rgba(255,96,48,' + (0.22 + pRatio * 0.36).toFixed(2) + ')';
      g.beginPath();
      g.arc(0, 0, r * (1.04 + pRatio * 0.11 + 0.008 * Math.sin(now)), 0, TAU);
      g.fill();
      var outer = '#FF7A34';
      var inner = '#FFD666';
      var len = r * (0.10 + pRatio * 0.17);
      var wide = r * (0.055 + pRatio * 0.030);
      for (var f = 0; f < 20; f++) {
        var fl = len * (0.84 + 0.20 * Math.sin(now * 1.4 + f * 1.7));
        var sway = Math.sin(now + f * 2.3) * wide * 0.6;
        g.save();
        g.rotate((f / 20) * TAU);
        for (var layer = 0; layer < 2; layer++) {
          var k = layer === 0 ? 1 : 0.55;
          g.fillStyle = layer === 0 ? outer : inner;
          g.beginPath();
          g.moveTo(r * 0.95, -wide * k);
          g.quadraticCurveTo(r + fl * 0.4 * k, -wide * 1.2 * k, r + fl * k, sway * k);
          g.quadraticCurveTo(r + fl * 0.4 * k, wide * 1.2 * k, r * 0.95, wide * k);
          g.closePath();
          g.fill();
        }
        g.restore();
      }
    }

    // 3. 锅柄与锅耳
    var plainOil = !!opts.hasOil && !opts.butterAdded && !((opts.renderedTallow || 0) > 0.05);
    var ext = r * 1.62;
    drawSprite(g, 'pan' + panId + r + plainOil, -r * 1.2, -r * 1.2, r * 1.2 + ext, r * 1.2 + ext, function (g) {
      g.translate(r * 1.2, r * 1.2);
      g.save();
      g.rotate(0.78);
      roundRectPath(g, r - 14, -10, r * 0.56, 36, 17);
      g.fillStyle = 'rgba(30,10,50,0.34)';
      g.fill();
      roundRectPath(g, r - 14, -18, r * 0.56, 36, 17);
      g.fillStyle = skin.handle;
      g.fill();
      g.strokeStyle = skin.handleHi;
      g.lineWidth = 4;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(r + 10, -9);
      g.lineTo(r + r * 0.28, -9);
      g.stroke();
      g.fillStyle = '#3C1746';
      g.beginPath();
      g.ellipse(r + r * 0.42, 0, 9, 6, 0, 0, TAU);
      g.fill();
      if (panId === 'cast_iron') {
        roundRectPath(g, -r - 20, -28, 34, 56, 14);
        g.fillStyle = skin.handle;
        g.fill();
        roundRectPath(g, -r - 11, -15, 14, 30, 7);
        g.fillStyle = '#3C1746';
        g.fill();
      }
      g.restore();

      // 4. 锅身：外壁、锅沿、锅底三层硬边色块
      g.fillStyle = 'rgba(30,10,50,0.38)';
      g.beginPath(); g.arc(5, 13, r, 0, TAU); g.fill();
      g.fillStyle = skin.side;
      g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill();
      g.fillStyle = skin.rim;
      g.beginPath(); g.arc(-r * 0.012, -r * 0.018, r * 0.975, 0, TAU); g.fill();
      g.fillStyle = skin.side;
      g.beginPath(); g.arc(0, 0, r * 0.90, 0, TAU); g.fill();

      g.save();
      g.beginPath(); g.arc(r * 0.008, r * 0.020, r * 0.865, 0, TAU);
      g.fillStyle = skin.base;
      g.fill();
      g.clip();
      // 锅底一圈圈的刷痕
      g.strokeStyle = skin.brush;
      g.lineCap = 'round';
      for (var b = 0; b < 26; b++) {
        var br = r * (0.24 + seededRand(b * 5 + 2) * 0.60);
        var ba = seededRand(b * 5 + 3) * TAU;
        g.lineWidth = 2 + seededRand(b * 5 + 4) * 5;
        g.beginPath();
        g.arc(0, 0, br, ba, ba + 0.25 + seededRand(b * 5 + 5) * 0.6);
        g.stroke();
      }

      if (plainOil) paintOilPool(g, r, skin, 0);
      g.restore();

      // 5. 锅沿高光
      g.strokeStyle = skin.hi;
      g.lineCap = 'round';
      g.lineWidth = r * 0.034;
      g.beginPath(); g.arc(0, 0, r * 0.935, 3.45, 4.35); g.stroke();
      g.beginPath(); g.arc(0, 0, r * 0.935, 4.52, 4.68); g.stroke();
    });

    // 6. 会动的部分：黄油与现炼牛油
    if (opts.butterAdded) {
      var browned = panTemp > 160;
      var foamy = panTemp >= 100 && panTemp <= 158;
      traceBlob(g, 0, 4, r * 0.80, 17, 0.06);
      g.fillStyle = browned ? '#6E3218' : (panTemp >= 120 ? '#E8962A' : '#FFC94F');
      g.fill();
      traceBlob(g, -r * 0.05, -r * 0.03, r * 0.68, 23, 0.08);
      g.fillStyle = browned ? '#8F4A1E' : (panTemp >= 120 ? '#FFB93C' : '#FFE08A');
      g.fill();
      if (foamy) {
        var now2 = performance.now() * 0.004;
        for (var q = 0; q < 24; q++) {
          var qa = (q / 24) * TAU + now2 * 0.2;
          var qr = r * (0.63 + 0.11 * Math.sin(q * 3 + now2));
          g.fillStyle = q % 3 === 0 ? '#FFF4E3' : '#FFE3A0';
          g.beginPath();
          g.arc(Math.cos(qa) * qr, Math.sin(qa) * qr, 4 + (q % 4) * 2.4, 0, TAU);
          g.fill();
        }
      }
    } else {
      var tallow = clamp(opts.renderedTallow || 0, 0, 1);
      if (tallow > 0.05) paintOilPool(g, r, skin, tallow);
    }
    g.restore();
  }

  function paintOilPool(g, r, skin, tallow) {
    g.fillStyle = tallow > 0.05 ? rgbStr(lerpRgb([190, 110, 70], [240, 160, 52], tallow)) : skin.oil;
    traceBlob(g, -r * 0.04, r * 0.05, r * (0.70 + tallow * 0.08), 63, 0.09);
    g.fill();
    g.fillStyle = skin.oilHi;
    traceBlob(g, -r * 0.56, r * 0.34, r * 0.10, 87, 0.2);
    g.fill();
    traceBlob(g, r * 0.52, -r * 0.42, r * 0.07, 93, 0.2);
    g.fill();
  }

  // 西冷竖立煎油边专属视觉：厚脂肪帽压锅起泡化油 + 侧立红肉断面 + 不锈钢夹稳固夹持 + 极简金黄进度条
  var edgeSkin = null;
  function drawStriploinEdgeArt(g, cx, cy, thickMm, opts) {
    opts = opts || {};
    var rendered = opts.fatCapRendered || 0;
    var charAmt = opts.fatCapChar || 0;
    var crustVal = opts.crustAvg || 0;
    var panTemp = opts.panTemp || 22;

    var w = 188;
    var h = clamp(44 + (thickMm - 20) * 0.9, 44, 68);
    var rFrac = clamp(rendered / 90, 0, 1);
    var capRgb = lerpRgb([247, 238, 222], [192, 122, 46], rFrac);
    if (charAmt > 5) capRgb = lerpRgb(capRgb, [56, 32, 20], clamp(charAmt / 55, 0, 1));
    var meatRgb = meatTone(SI.crustColorFromState([176, 46, 50], crustVal * 0.45, 0));

    g.save();
    g.translate(cx, cy);
    g.scale(1.36, 1.36);

    // 接触锅底的牛油热油晕
    if (rendered > 4 || panTemp > 120) {
      g.fillStyle = 'rgba(224,174,74,' + clamp(0.16 + rFrac * 0.32, 0.14, 0.48).toFixed(2) + ')';
      g.beginPath();
      g.ellipse(0, 22, w * 0.62, 22, 0, 0, TAU);
      g.fill();
    }

    // 柔和阴影
    g.fillStyle = 'rgba(42,30,74,0.18)';
    roundRectPath(g, -w * 0.5 + 3, 14, w, 16, 8);
    g.fill();

    // 侧立的肉身：上面是瘦肉断面，底下贴锅的是脂肪帽
    var y0 = 20 - h;
    var look = [Math.round(h), Math.round(rendered / 4), Math.round(charAmt / 5), Math.round(crustVal / 6)].join('_');
    if (!edgeSkin || skinStale(edgeSkin, look, STEAK_LIVE_GAP * 2)) {
      var t0 = performance.now();
      var ew = 240;
      var eh = Math.round(h * 240 / w);
      edgeSkin = newRaster(edgeSkin, ew, eh);
      SteakModel.shadeSlab(ew, eh, {
        layers: [meatRgb, lerpRgb(meatRgb, [150, 30, 42], 0.4), meatRgb],
        crust: crustVal, imf: opts.imfPct, seed: 9, capBottom: 0.30, capRgb: capRgb
      }, edgeSkin.img.data);
      commitSkin(edgeSkin, look, t0);
    }
    g.drawImage(edgeSkin.cv, -w * 0.5, y0, w, h);

    // 锅底接触线细密沸腾牛油泡
    if (panTemp >= 115) {
      var now = performance.now() * 0.008;
      g.fillStyle = charAmt > 25 ? 'rgba(92,50,24,0.7)' : 'rgba(246,216,122,0.75)';
      for (var b = 0; b < 9; b++) {
        var bx = lerp(-w * 0.44, w * 0.44, b / 8) + Math.sin(now + b * 2.1) * 4;
        var by = 21 + Math.cos(now * 1.3 + b) * 2.5;
        g.beginPath();
        g.arc(bx, by, 3.2 + (b % 3) * 1.4, 0, TAU);
        g.fill();
      }
    }

    // 夹持竖立西冷的不锈钢牛排夹
    g.save();
    g.translate(8, y0 - 8);
    g.rotate(-0.42);
    g.strokeStyle = PAL.steel;
    g.lineWidth = 9;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(-6, -12);
    g.lineTo(138, -22);
    g.moveTo(-2, 12);
    g.lineTo(138, -14);
    g.stroke();
    g.strokeStyle = PAL.steelHi;
    g.lineWidth = 2.6;
    g.beginPath();
    g.moveTo(-2, -13);
    g.lineTo(132, -23);
    g.stroke();
    g.restore();

    // 极简无文字金黄进度细条（贴于牛排左侧，满格转金黄提示炼油到位）
    var barX = -w * 0.5 - 24;
    var barH = 56;
    var barY = 20 - barH;
    roundRectPath(g, barX, barY, 8, barH, 4);
    g.fillStyle = 'rgba(42,30,74,0.16)';
    g.fill();
    var fillH = Math.max(8, barH * clamp(rendered / 100, 0, 1));
    roundRectPath(g, barX, barY + barH - fillH, 8, fillH, 4);
    g.fillStyle = charAmt > 25 ? PAL.stamp : (rendered >= 85 ? PAL.butter : PAL.accent);
    g.fill();

    g.restore();
  }

  // 旋钮外圈极简纯矢量图标：0档离火断开圆环，1~4档由单小焰递进至双焰/三焰
  function drawFlameDrop(g, x, y, w, h, fillCol, coreCol) {
    g.fillStyle = fillCol;
    g.beginPath();
    g.moveTo(x, y - h * 0.55);
    g.bezierCurveTo(x + w * 0.65, y - h * 0.05, x + w * 0.62, y + h * 0.48, x, y + h * 0.48);
    g.bezierCurveTo(x - w * 0.62, y + h * 0.48, x - w * 0.65, y - h * 0.05, x, y - h * 0.55);
    g.closePath();
    g.fill();
    if (coreCol) {
      g.fillStyle = coreCol;
      g.beginPath();
      g.moveTo(x, y - h * 0.12);
      g.bezierCurveTo(x + w * 0.28, y + h * 0.12, x + w * 0.28, y + h * 0.36, x, y + h * 0.36);
      g.bezierCurveTo(x - w * 0.28, y + h * 0.36, x - w * 0.28, y + h * 0.12, x, y - h * 0.12);
      g.closePath();
      g.fill();
    }
  }

  function drawKnobTickIcon(g, cx, cy, lvl, active) {
    var col = active ? (lvl === 0 ? PAL.ink : PAL.accent) : '#9A5670';
    var core = active ? '#FFF4E3' : PAL.zone;
    g.save();
    if (lvl === 0) {
      // 离火：极简电源断开图标（断口圆环 + 顶部短竖线）
      g.strokeStyle = col;
      g.lineWidth = 2.4;
      g.lineCap = 'round';
      g.beginPath();
      g.arc(cx, cy + 1, 6.2, -0.95, Math.PI * 1.32);
      g.stroke();
      g.beginPath();
      g.moveTo(cx, cy - 7.5);
      g.lineTo(cx, cy - 1.2);
      g.stroke();
    } else if (lvl === 1) {
      // 小火：迷你单焰
      drawFlameDrop(g, cx, cy, 8.5, 13, col, null);
    } else if (lvl === 2) {
      // 中火：饱满单焰（带亮心）
      drawFlameDrop(g, cx, cy, 11.5, 16.5, col, core);
    } else if (lvl === 3) {
      // 大火：并排双焰
      drawFlameDrop(g, cx - 4.2, cy + 1, 8.5, 13.5, col, null);
      drawFlameDrop(g, cx + 4.2, cy - 0.5, 10, 16, col, core);
    } else {
      // 猛火：三簇递增烈焰（中高两侧微低）
      drawFlameDrop(g, cx - 6.8, cy + 2, 7.6, 12.2, col, null);
      drawFlameDrop(g, cx + 6.8, cy + 2, 7.6, 12.2, col, null);
      drawFlameDrop(g, cx, cy - 1, 10.6, 17.5, col, core);
    }
    g.restore();
  }

  // 极简纯图标圆形燃气灶旋钮（直径 +12%，零文字！支持左右双向滑动、圆周旋转、点击外圈直达档位）
  function drawStoveKnob(cx, cy) {
    knobCenter.x = cx;
    knobCenter.y = cy;
    knobCenter.r = 54;
    var arcR = 69;
    var iconR = 93;
    var bgR = 110;
    var dialR = 52;
    var powerW = sim ? sim.state.stovePowerW : 0;
    var dispLvl = clamp(Math.round(((knobDisplayDeg - KNOB_MIN_DEG) / (KNOB_MAX_DEG - KNOB_MIN_DEG)) * 4), 0, 4);

    // 底部极淡圆环底槽
    ctx.beginPath();
    ctx.arc(cx, cy, bgR, 0, TAU);
    ctx.fillStyle = PAL.zone;
    ctx.fill();

    // 刻度弧轨道 (-135° 到 +135°，顶部为 -90°)
    var startRad = (KNOB_MIN_DEG - 90) * Math.PI / 180;
    var endRad = (KNOB_MAX_DEG - 90) * Math.PI / 180;
    var curRad = (knobDisplayDeg - 90) * Math.PI / 180;

    ctx.lineCap = 'round';
    ctx.lineWidth = 6.5;
    ctx.strokeStyle = PAL.zoneDeep;
    ctx.beginPath();
    ctx.arc(cx, cy, arcR, startRad, endRad);
    ctx.stroke();

    if (knobDisplayDeg > KNOB_MIN_DEG + 1.5) {
      ctx.strokeStyle = PAL.accent;
      ctx.beginPath();
      ctx.arc(cx, cy, arcR, startRad, curRad);
      ctx.stroke();
    }

    // 外圈 5 档极简纯矢量图标（零文字）
    for (var i = 0; i < 5; i++) {
      var deg = KNOB_MIN_DEG + (i / 4) * (KNOB_MAX_DEG - KNOB_MIN_DEG);
      var rad = (deg - 90) * Math.PI / 180;
      var ix = cx + Math.cos(rad) * iconR;
      var iy = cy + Math.sin(rad) * iconR;
      drawKnobTickIcon(ctx, ix, iy, i, dispLvl === i);
    }

    // 实体旋钮 4px 硬底阴影
    ctx.beginPath();
    ctx.arc(cx, cy + 4, dialR, 0, TAU);
    ctx.fillStyle = '#150D30';
    ctx.fill();

    // 干净哑光深炭灰旋钮主体（无中心文字）
    ctx.beginPath();
    ctx.arc(cx, cy, dialR, 0, TAU);
    ctx.fillStyle = PAL.ink;
    ctx.fill();

    // 内凹触觉圆面
    ctx.beginPath();
    ctx.arc(cx, cy, dialR - 10, 0, TAU);
    ctx.fillStyle = '#463A92';
    ctx.fill();

    // 阻尼旋转橘红指示指针（干净利落无文字干扰）
    var ix1 = cx + Math.cos(curRad) * 11;
    var iy1 = cy + Math.sin(curRad) * 11;
    var ix2 = cx + Math.cos(curRad) * (dialR - 8);
    var iy2 = cy + Math.sin(curRad) * (dialR - 8);
    ctx.strokeStyle = powerW > 20 ? PAL.accent : '#FFF4E3';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(ix1, iy1);
    ctx.lineTo(ix2, iy2);
    ctx.stroke();

    // 极简中心触点小圆心
    ctx.fillStyle = PAL.ink;
    ctx.beginPath();
    ctx.arc(cx, cy, 5, 0, TAU);
    ctx.fill();

    regHit('stove_knob', cx - bgR - 8, cy - bgR - 8, (bgR + 8) * 2, (bgR + 8) * 2, function (pt) {
      if (!sim) return;
      var dist = Math.hypot(pt.x - cx, pt.y - cy);
      if (dist > dialR + 4) {
        // 点击外圈刻度直接跳档
        var clickDeg = Math.atan2(pt.y - cy, pt.x - cx) * 180 / Math.PI + 90;
        if (clickDeg > 180) clickDeg -= 360;
        if (clickDeg < -180) clickDeg += 360;
        var clamped = clamp(clickDeg, KNOB_MIN_DEG, KNOB_MAX_DEG);
        var targetLvl = clamp(Math.round(((clamped - KNOB_MIN_DEG) / (KNOB_MAX_DEG - KNOB_MIN_DEG)) * 4), 0, 4);
        setKnobPowerW(SI.STOVE_POWERS_W[targetLvl], false);
      } else {
        var nextLvl = (sim.state.stoveLevel + 1) % 5;
        setKnobPowerW(SI.STOVE_POWERS_W[nextLvl], false);
      }
    });
  }

  // 木柄金属刃牛排刀绘制（沿手指斜切轨迹实时绘制）
  function drawSteakKnife(g, tipX, tipY, ang) {
    g.save();
    g.translate(tipX, tipY);
    g.rotate(ang);

    // 柔和刀影
    g.save();
    g.translate(6, 12);
    g.fillStyle = 'rgba(42,30,74,0.16)';
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(-140, -14);
    g.lineTo(-240, -10);
    g.lineTo(-240, 12);
    g.lineTo(-140, 12);
    g.closePath();
    g.fill();
    g.restore();

    // 金属刀刃（斜尖锋利廓形）
    g.fillStyle = PAL.steel;
    g.beginPath();
    g.moveTo(0, 0);
    g.quadraticCurveTo(-56, -15, -138, -14);
    g.lineTo(-138, 10);
    g.quadraticCurveTo(-50, 12, 0, 0);
    g.closePath();
    g.fill();

    // 刀锋亮银高光刃口
    g.strokeStyle = PAL.steelHi;
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(-4, 1);
    g.quadraticCurveTo(-52, 10, -134, 9);
    g.stroke();

    // 金属护手环
    roundRectPath(g, -148, -15, 14, 27, 4);
    g.fillStyle = '#8D84C4';
    g.fill();

    // 胡桃木刀柄 + 底部立体深木边
    roundRectPath(g, -248, -12, 104, 24, 11);
    g.fillStyle = PAL.woodDark;
    g.fill();
    roundRectPath(g, -248, -14, 104, 22, 10);
    g.fillStyle = PAL.wood;
    g.fill();

    // 两枚黄铜铆钉
    g.fillStyle = '#FFC04D';
    g.beginPath();
    g.arc(-176, -3, 3.6, 0, TAU);
    g.arc(-216, -3, 3.6, 0, TAU);
    g.fill();

    g.restore();
  }

  // 无边框 20 层热力竖条（支持备料页半透明微缩预览与煎制/醒肉实时温场）
  function drawThermalStrip(x, y, w, h, alpha, showLabels, previewMode, onDark) {
    ctx.save();
    roundRectPath(ctx, x - 6, y - 6, w + 12, h + 12, w * 0.5 + 6);
    ctx.fillStyle = PAL.paper;
    ctx.fill();
    if (previewMode) ctx.globalAlpha = 0.86;
    roundRectPath(ctx, x, y, w, h, w * 0.5);
    ctx.clip();

    var grad = ctx.createLinearGradient(0, y, 0, y + h);
    if (previewMode || !sim) {
      // 备料页预览：示意表层微红至中心深红的 20 层温场结构
      grad.addColorStop(0, '#9E4C32');
      grad.addColorStop(0.22, '#C86D6A');
      grad.addColorStop(0.5, '#A8323B');
      grad.addColorStop(0.78, '#C86D6A');
      grad.addColorStop(1, '#9E4C32');
    } else {
      // 单一数据源：严格按每层不可逆最高峰值温 layerPeakTemp[idx] 着色，降温后绝不把已熟变灰的肉重新画红
      var st = sim.state;
      for (var i = 0; i < st.N; i++) {
        var idx = st.N - 1 - i;
        var peakT = st.layerPeakTemp[idx];
        grad.addColorStop(i / (st.N - 1), rgbStr(donenessColor(peakT)));
      }
    }
    ctx.fillStyle = grad;
    ctx.fillRect(x, y, w, h);
    ctx.restore();

    if (showLabels && sim && !previewMode) {
      var st2 = sim.state;
      var topT = lerp(st2.prevT[st2.N - 1], st2.T[st2.N - 1], alpha);
      var coreT = (lerp(st2.prevT[9], st2.T[9], alpha) + lerp(st2.prevT[10], st2.T[10], alpha)) * 0.5;
      var botT = lerp(st2.prevT[0], st2.T[0], alpha);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = onDark ? '#D9CFF5' : PAL.inkMuted;
      ctx.font = 'bold 16px ' + FONT_FAMILY;
      ctx.fillText(Math.round(topT) + '℃', x + w + 10, y + 18);
      ctx.fillStyle = onDark ? PAL.paper : PAL.ink;
      ctx.font = 'bold 18px ' + FONT_FAMILY;
      ctx.fillText(coreT.toFixed(1) + '℃', x + w + 10, y + h * 0.5);
      ctx.fillStyle = onDark ? '#D9CFF5' : PAL.inkMuted;
      ctx.font = 'bold 16px ' + FONT_FAMILY;
      ctx.fillText(Math.round(botT) + '℃', x + w + 10, y + h - 18);
    }
  }

  // 切面贴图：按 20 层峰值温度上色，熟过的层不会变回红色
  var slabSkins = [];
  function getSlabSkin(w, h, ms) {
    w = Math.round(w * 0.70);
    h = Math.round(h * 0.70);
    var st = sim.state;
    var layers = [];
    for (var i = st.N - 1; i >= 0; i--) layers.push(meatTone(SI.donenessColorFromPeakTemp(KB, st.layerPeakTemp[i])));
    var crust = Math.round((st.crust[0] + st.crust[1]) * 0.5);
    var key = [w, h, st.cut.id, st.imfPct, crust, layers.map(function (c) { return c.map(Math.round).join('.'); }).join('_')].join('|');
    var skin = cached(slabSkins, key, 2, function (old) {
      var s = newRaster(old, w, h);
      s.layers = layers;
      s.job = SteakModel.startSlab(w, h, {
        layers: layers, crust: crust, imf: st.imfPct, seed: 5,
        capEnd: st.cut.id === 'ribeye' || st.cut.id === 'striploin'
      }, s.img.data);
      return s;
    });
    if (!skin.shown && SteakModel.stepSlab(skin.job, ms, function () { return performance.now(); })) {
      commitSkin(skin, key, performance.now());
    }
    return skin;
  }

  function drawOrganicCrossSection(x, y, w, h) {
    if (!sim) return;
    var skin = getSlabSkin(w, h, 30);
    roundRectPath(ctx, x + w * 0.03, y + h * 0.12, w * 0.95, h * 0.88, h * 0.16);
    ctx.fillStyle = 'rgba(20,6,40,0.45)';
    ctx.fill();
    if (skin.shown) {
      ctx.drawImage(skin.cv, x, y, w, h);
      return;
    }
    // 纹理还没算完（多见于慢机型）：先给出分层底色，熟度一眼可读
    var grad = ctx.createLinearGradient(0, y, 0, y + h);
    for (var i = 0; i < skin.layers.length; i++) {
      grad.addColorStop(i / (skin.layers.length - 1), rgbStr(skin.layers[i].map(Math.round)));
    }
    roundRectPath(ctx, x + w * 0.01, y + h * 0.05, w * 0.98, h * 0.90, h * 0.16);
    ctx.fillStyle = grad;
    ctx.fill();
  }

  // 正六边形六维雷达图（顶点依次：熟度、焦壳、灰边、融脂、香气、汁水）
  function drawHexRadarChart(cx, cy, radius, dims) {
    ctx.save();
    // 3 层同心正六边形浅灰网格
    var rings = [0.33, 0.66, 1.0];
    ctx.strokeStyle = PAL.zoneDeep;
    ctx.lineWidth = 1.8;
    for (var r = 0; r < rings.length; r++) {
      var rr = radius * rings[r];
      ctx.beginPath();
      for (var i = 0; i < 6; i++) {
        var ang = -Math.PI * 0.5 + (i * TAU) / 6;
        var px = cx + Math.cos(ang) * rr;
        var py = cy + Math.sin(ang) * rr;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      if (r === 2) {
        ctx.fillStyle = 'rgba(255,230,206,0.60)';
        ctx.fill();
      }
      ctx.stroke();
    }

    // 6 条径向轴线
    for (var a = 0; a < 6; a++) {
      var aAng = -Math.PI * 0.5 + (a * TAU) / 6;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(aAng) * radius, cy + Math.sin(aAng) * radius);
      ctx.stroke();
    }

    // 哑光赤陶橙半透明数据多边形
    var pts = [];
    ctx.beginPath();
    for (var k = 0; k < 6; k++) {
      var val = clamp((dims[k] ? dims[k].score : 0) / 100, 0.08, 1.0);
      var kAng = -Math.PI * 0.5 + (k * TAU) / 6;
      var kx = cx + Math.cos(kAng) * radius * val;
      var ky = cy + Math.sin(kAng) * radius * val;
      pts.push({ x: kx, y: ky });
      if (k === 0) ctx.moveTo(kx, ky);
      else ctx.lineTo(kx, ky);
    }
    ctx.closePath();
    ctx.fillStyle = 'rgba(184,28,60,0.28)';
    ctx.fill();
    ctx.strokeStyle = PAL.accent;
    ctx.lineWidth = 3;
    ctx.stroke();

    // 实心顶点圆点 + 顶点维度与分值标注
    for (var v = 0; v < 6; v++) {
      ctx.fillStyle = PAL.accent;
      ctx.beginPath();
      ctx.arc(pts[v].x, pts[v].y, 5, 0, TAU);
      ctx.fill();

      var vAng = -Math.PI * 0.5 + (v * TAU) / 6;
      var cosA = Math.cos(vAng);
      var sinA = Math.sin(vAng);
      var lx = cx + cosA * (radius + 32);
      var ly = cy + sinA * (radius + 26);

      ctx.textBaseline = 'middle';
      if (Math.abs(cosA) < 0.15) ctx.textAlign = 'center';
      else if (cosA > 0) ctx.textAlign = 'left';
      else ctx.textAlign = 'right';

      var dim = dims[v];
      ctx.fillStyle = PAL.ink;
      ctx.font = 'bold 21px ' + FONT_FAMILY;
      ctx.fillText(dim.label + ' ' + dim.score, lx, ly);
    }

    ctx.restore();
  }

  /* =========================================================================
   * 11. 五屏极简高质渲染
   * ========================================================================= */

  // 知识库实战方案指南数据（提炼自知识库 JSON，100% 纯中文）
  var GUIDE_TABS = ['部位', '等级厚度', '锅具底油', '满分节奏'];
  var GUIDE_DATA = {
    cuts: [
      {
        cutId: 'filet_mignon',
        name: '菲力（腰大肌）',
        tag: '一分至三分熟 · 50–54℃',
        summary: '质感极嫩几乎无筋膜，但油花仅约4.5%、含水高导热极快，极易过熟发柴。',
        plan: '推荐 40毫米 ＋ 铸铁锅 ＋ 菜籽油：大火快封双面焦壳后，降温用黄油与拍蒜勺淋补足润口脂香。',
        preset: { cutId: 'filet_mignon', gradeId: 'aus_m3', thickMm: 40, panId: 'cast_iron', oilId: 'canola_oil' }
      },
      {
        cutId: 'ribeye',
        name: '眼肉（肋脊核心＋上盖肉）',
        tag: '三分至五分熟 · 56–60℃',
        summary: '油花丰沛且中心带有大块脂肪眼，牛肉风味最浓；若中心低于54℃脂肪未化会略显蜡腻。',
        plan: '推荐 30毫米 ＋ 铸铁锅 ＋ 菜籽油：煎至三分偏五分熟，中心脂肪充分融化后口感最油润多汁。',
        preset: { cutId: 'ribeye', gradeId: 'aus_m6', thickMm: 30, panId: 'cast_iron', oilId: 'canola_oil' }
      },
      {
        cutId: 'striploin',
        name: '西冷（后腰脊外侧）',
        tag: '三分熟 · 53–57℃',
        summary: '肉质紧实有嚼感且鲜甜，单侧带厚白色脂肪帽；仅平煎会导致脂肪边生韧嚼不动。',
        plan: '推荐 30毫米 ＋ 铸铁锅：下锅可点「立边」竖煎脂肪边45–60秒炼出牛油润锅再放平（可选无油干煎），出锅逆纹斜切。',
        preset: { cutId: 'striploin', gradeId: 'aus_m3', thickMm: 30, panId: 'cast_iron', oilId: 'none' }
      },
      {
        cutId: 'flat_iron',
        name: '板腱（肩胛外侧）',
        tag: '三分熟 · 54–57℃',
        summary: '中央贯穿标志性脆中筋，羽状雪花细腻，价格亲民且肉香浓；但通常偏薄，灰边容错率低。',
        plan: '推荐 20毫米 ＋ 不锈钢锅 ＋ 菜籽油：高锅温短时快煎、每30秒勤翻压薄灰边，醒肉后务必沿虚线逆纹斜切。',
        preset: { cutId: 'flat_iron', gradeId: 'aus_m6', thickMm: 20, panId: 'tri_ply_stainless', oilId: 'canola_oil' }
      }
    ],
    gradesAndThick: [
      {
        title: '澳洲M3级（百日谷饲）',
        badge: '油花约6.2% · 熔点49.5℃',
        body: '瘦肉比例较高、肉香扎实、性价比高。导热较快，需使用菜籽油等底油起锅，并在后段用黄油勺淋提香保润。'
      },
      {
        title: '澳洲M6级（黄金雪花）',
        badge: '油花约16% · 熔点41℃',
        body: '雪花均匀丰腴，兼顾牛肉嚼劲与油脂甘香。薄刷底油即可下锅，末段少量黄油点香而不腻，适合多数厚切。'
      },
      {
        title: '澳洲M9级（高油花和牛）',
        badge: '油花约29.5% · 熔点32℃',
        body: '脂肪熔点极低、受热即化出充沛油汁。强烈建议选「无油干煎」高温快封，无需额外大块黄油久淋以免过腻。'
      },
      {
        title: '20毫米（薄切快煎）',
        badge: '总煎时约2–3分钟',
        body: '热量极易穿透中心，每30秒左右翻面一次；中心温距目标只差3–4℃即可起锅，网架醒肉约3分钟余温爬升3–4℃。'
      },
      {
        title: '30毫米（经典标准厚切）',
        badge: '总煎时约4–5分钟',
        body: '最容错的厚切比例，约200℃锅温每30–45秒勤翻；距目标温差5℃离锅，醒肉3–5分钟余温稳定爬升4–6℃。'
      },
      {
        title: '40毫米（超厚牛排）',
        badge: '总煎时约6–8分钟',
        body: '外焦内生风险高，结壳后应转中高火或中火勤翻慢慢推进中心温；提前6℃离锅，醒肉约6分钟防切开狂流肉汁。'
      }
    ],
    gearAndOil: [
      {
        title: '铸铁锅',
        badge: '蓄热极强 · 掉温最少',
        body: '厚重铸铁蓄热最稳，牛排下锅几乎不掉温、焦壳上色最快；缺点是关火后降温慢，下黄油前建议提前转小火晾锅。'
      },
      {
        title: '不锈钢锅',
        badge: '导热均匀 · 万能均衡',
        body: '多层复合结构受热均匀且升降温响应干脆，既适合高温封壳也方便迅速降温转入黄油勺淋温窗，容错极高。'
      },
      {
        title: '不粘锅',
        badge: '蓄热较弱 · 耐温上限225℃',
        body: '轻薄蓄热低、下肉掉温明显，适合中火稳煎与少油料理；注意锅温严禁长期突破225℃，以免涂层过热受损扣分。'
      },
      {
        title: '菜籽油（烟点204℃）',
        badge: '高温直煎主力底油',
        body: '风味中性、热稳定性高，适合搭配菲力、眼肉、板腱在200℃左右高温煎出酥脆深褐的美拉德焦壳而不易冒烟。'
      },
      {
        title: '特级初榨橄榄油（烟点190℃）',
        badge: '中火温煎清香',
        body: '特级初榨带有果木草本风味，但不耐猛火干烧，建议将锅温控制在185℃以内，以免超出烟点产生刺鼻焦烟。'
      },
      {
        title: '无油干煎（零外加油）',
        badge: '高油花 / 西冷现炼牛油',
        body: '直接下锅初期传热较温和；但配合澳洲M9级高油花，或用西冷开局点「立边」现炼天然牛油（烟点205℃），焦壳同样酥脆牛脂香。'
      }
    ],
    rhythm: [
      {
        title: '① 备料去水：破除100℃沸点拖延',
        badge: '擦干 / 风干肉',
        body: '表面液态水蒸发时会把锅底热能锁死在100℃。下锅前务必用厨房纸擦干水珠或开启「风干肉」，入锅数秒即可冲刺焦壳。'
      },
      {
        title: '② 西冷独有：竖立先煎脂肪边',
        badge: '立边 45–60秒',
        body: '西冷单侧厚脂肪帽在平煎时悬空难熟、易成白橡皮筋。开局先点「立边」竖煎至金黄，可化油酥脆、现炼牛油润锅且完全不拉厚灰边。'
      },
      {
        title: '③ 高温勤翻：把灰边压成一条细线',
        badge: '每30–45秒翻面',
        body: '约200℃锅温下每隔30–45秒勤翻，让双面轮流贴锅与透气散热，比单面死煎减少三成以上熟老灰边，同时双面焦壳照样酥脆。'
      },
      {
        title: '④ 降温淋油：120–145℃榛果焦香窗',
        badge: '黄油＋拍蒜＋香草',
        body: '焦壳成型后左滑旋钮转小火，等锅温降至145℃以下再放黄油、拍蒜与百里香/迷迭香并连续勺淋；超160℃黄油与蒜极易焦苦扣分。'
      },
      {
        title: '⑤ 提前起锅：网架醒肉达峰后逆纹切',
        badge: '提前4–6℃离锅',
        body: '中心温差4–6℃时及时「起锅」，用网架醒肉3–6分钟等待余温自然爬升并回流锁汁，达峰后再沿虚线逆纹斜切咬感最嫩。'
      }
    ]
  };

  function wrapTextLines(g, text, maxW) {
    var lines = [];
    var cur = '';
    for (var i = 0; i < text.length; i++) {
      var ch = text.charAt(i);
      if (ch === '\n') {
        lines.push(cur);
        cur = '';
        continue;
      }
      var next = cur + ch;
      if (cur.length > 0 && g.measureText(next).width > maxW) {
        lines.push(cur);
        cur = ch;
      } else {
        cur = next;
      }
    }
    if (cur.length > 0) lines.push(cur);
    return lines;
  }

  // 选材页单行居中均分轨道（全部排满，无需横向滑动）
  function drawCenteredRow(rowKey, y, rowLabel, items, activeIdx, onSelect, rowH) {
    var th = rowH || 64;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = PAL.inkMuted;
    ctx.font = 'bold 21px ' + FONT_FAMILY;
    ctx.fillText(rowLabel, 34, y + th * 0.5);

    var tx = 104;
    var tw = 582;
    roundRectPath(ctx, tx, y, tw, th, th * 0.5);
    ctx.fillStyle = PAL.zone;
    ctx.fill();

    var gap = 6;
    var itemW = (tw - 12 - gap * (items.length - 1)) / items.length;
    for (var i = 0; i < items.length; i++) {
      var ix = tx + 6 + i * (itemW + gap);
      var active = i === activeIdx;
      if (active) {
        roundRectPath(ctx, ix, y + 5, itemW, th - 10, (th - 10) * 0.5);
        ctx.fillStyle = PAL.ink;
        ctx.fill();
      }
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = active ? '#FFF4E3' : PAL.ink;
      ctx.font = (active ? 'bold ' : '600 ') + '21px ' + FONT_FAMILY;
      ctx.fillText(items[i].label, ix + itemW * 0.5, y + th * 0.5 + 1);

      regHit('opt_' + rowKey + '_' + i, ix, y, itemW, th, (function (idx) {
        return function () {
          onSelect(idx);
          playSfx('switch');
        };
      })(i));
    }
  }

  // 正式开始菜单（00：主视觉卡片 0.45 * usableH，锅柄完整落框，按钮吸底）
  function drawMenuScreen() {
    var top = safeTopY;
    drawMuteIcon(662, top + 42);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = PAL.ink;
    ctx.font = '900 66px ' + FONT_FAMILY;
    ctx.fillText(TITLE, 360, top + 50);

    var headerBottom = top + 104;
    var subBtnH = 82;
    var subBtnY = safeBottomY - subBtnH;
    var playBtnH = 92;
    var playBtnY = subBtnY - 20 - playBtnH;

    var cardX = 48;
    var cardW = 624;
    var cardH = Math.min(Math.round(0.45 * usableH), (playBtnY - 24) - (headerBottom + 16));
    var cardY = Math.round(headerBottom + ((playBtnY - headerBottom) - cardH) * 0.46);
    var panR = Math.round(clamp(cardH * 0.40, 150, 246));
    var skilletCx = 344;
    var skilletCy = Math.round(cardY + cardH * 0.46);
    drawTableProps(skilletCx, skilletCy, panR, false, top + 92, playBtnY - 56);
    drawSkilletArt(ctx, skilletCx, skilletCy, panR, 'cast_iron', {
      stovePowerW: 900,
      hasOil: true,
      butterAdded: false,
      panTemp: 195
    });
    drawSteakArt(ctx, skilletCx - 4, skilletCy - 4, Math.round(panR * 0.70), Math.round(panR * 0.47), {
      cutId: curCut().id,
      imfPct: 16,
      crust: 66,
      thickMm: 30,
      butterGloss: true
    });

    // 锅面轻盈上升的热气线条
    var now = performance.now() * 0.0022;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineWidth = 3.2;
    for (var s = -1; s <= 1; s++) {
      var sx = (skilletCx - 4) + s * 54;
      var phaseS = (now + s * 0.9) % 1;
      var sy = (skilletCy - Math.round(panR * 0.34)) - phaseS * 44;
      var aS = Math.sin(phaseS * Math.PI) * 0.36;
      ctx.strokeStyle = 'rgba(255,244,227,' + aS.toFixed(2) + ')';
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo(sx + 8, sy - 16, sx - 2, sy - 32);
      ctx.stroke();
    }
    ctx.restore();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = PAL.inkSoft;
    ctx.font = 'bold 24px ' + FONT_FAMILY;
    ctx.fillText([curCut().label, curThick().label, curPan().label].join(' · '), 360, playBtnY - 38);
    regHit('menu_pan_setup', cardX, cardY, cardW, cardH, openFreeKitchen);

    drawKeycap('btn_menu_play', 34, playBtnY, 652, playBtnH, '开始游戏', {
      fill: PAL.accent,
      lip: PAL.accentLip,
      fontSize: 34,
      radius: 24,
      onTap: startPrep
    });

    var links = [
      { id: 'btn_menu_setup', label: '自由厨房', onTap: openFreeKitchen },
      { id: 'btn_menu_first', label: '重玩第一单', onTap: function () { playSfx('tap'); startFirstOrder(); } },
      { id: 'btn_menu_guide', label: '牛排知识库', onTap: openGuide }
    ];
    var gap = 14;
    var lw = (652 - gap * 2) / 3;
    for (var li = 0; li < links.length; li++) {
      drawKeycap(links[li].id, 34 + li * (lw + gap), subBtnY, lw, subBtnH, links[li].label, {
        fill: PAL.zone,
        lip: PAL.zoneLip,
        textCol: PAL.ink,
        fontSize: 25,
        radius: 22,
        onTap: links[li].onTap
      });
    }
  }

  function openFreeKitchen() {
    playSfx('tap');
    titleView = 'setup';
  }

  // 屏 1：选材配置页（01：锅具预览 0.30 * usableH，5 行选项放宽至 10–12px 间距，「开始」吸底）
  function drawSetupScreen() {
    var top = safeTopY;

    roundRectPath(ctx, 34, top + 16, 92, 40, 20);
    ctx.fillStyle = PAL.zone;
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = PAL.inkSoft;
    ctx.font = 'bold 20px ' + FONT_FAMILY;
    ctx.fillText('← 返回', 80, top + 37);
    regHit('btn_back_menu', 28, top + 12, 104, 48, function () {
      playSfx('tap');
      titleView = 'menu';
    });

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = PAL.ink;
    ctx.font = '900 46px ' + FONT_FAMILY;
    ctx.fillText('自由厨房', 360, top + 38);

    if (!tutorial.active) {
      roundRectPath(ctx, 604, top + 16, 82, 40, 20);
      ctx.fillStyle = PAL.zone;
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = PAL.inkSoft;
      ctx.font = 'bold 20px ' + FONT_FAMILY;
      ctx.fillText('教学', 645, top + 37);
      regHit('btn_tutorial_replay', 600, top + 12, 90, 48, function () {
        playSfx('tap');
        startTutorial();
      });
    }

    var headerBottom = top + 72;
    var btnH = 88;
    var btnY = safeBottomY - btnH;
    var rowH = Math.round(clamp(usableH * 0.054, 60, 70));
    var rowSpace = Math.round(clamp(usableH * 0.017, 18, 22));
    var rowGap = rowH + rowSpace;
    var rowsTotalH = 5 * rowH + 4 * rowSpace;
    var gapBot = Math.round(clamp(usableH * 0.036, 28, 48));
    var listY = btnY - gapBot - rowsTotalH;

    var previewH = Math.round(0.30 * usableH);
    var panCy = Math.round((headerBottom + listY) * 0.49);
    var panR = Math.round(clamp(previewH * 0.42, 134, 166));
    var panCx = 336;
    var steakRx = Math.round(100 * (panR / 152));
    var steakRy = Math.round(65 * (panR / 152));

    // 居中主角煎锅：仅展示当前选中的牛排部位解剖轮廓、分级霜降雪花与底油
    drawTableProps(panCx, panCy, panR, false, headerBottom, listY - 8);
    drawSkilletArt(ctx, panCx, panCy, panR, curPan().id, {
      stovePowerW: 0,
      hasOil: curOil().id !== 'none',
      butterAdded: false
    });
    drawSteakArt(ctx, panCx - 4, panCy - 6, steakRx, steakRy, {
      cutId: curCut().id,
      imfPct: curGrade().data.imf_pct.default,
      crust: 0,
      thickMm: curThick().mm
    });
    regHit('title_pan_start', panCx - panR - 18, panCy - panR - 12, panR * 2 + 90, panR * 2 + 80, startPrep);

    drawCenteredRow('cut', listY, '部位', CUT_LIST, cutIdx, function (i) { cutIdx = i; }, rowH);
    drawCenteredRow('grade', listY + rowGap, '分级', GRADE_LIST, gradeIdx, function (i) { gradeIdx = i; }, rowH);
    drawCenteredRow('thick', listY + rowGap * 2, '厚度', THICK_LIST, thickIdx, function (i) { thickIdx = i; }, rowH);
    drawCenteredRow('pan', listY + rowGap * 3, '锅具', PAN_LIST, panIdx, function (i) { panIdx = i; }, rowH);
    drawCenteredRow('oil', listY + rowGap * 4, '底油', OIL_LIST, oilIdx, function (i) { oilIdx = i; }, rowH);

    drawKeycap('btn_start', 34, btnY, 652, btnH, '开始', {
      fill: PAL.accent,
      lip: PAL.accentLip,
      fontSize: 32,
      radius: 22,
      onTap: startPrep
    });

    tutAnchors.titleBannerY = Math.max(headerBottom + 6, listY - 72);
    tutAnchors.btn_start = { x: 34, y: btnY, w: 652, h: btnH, r: 22 };
  }

  // 牛排知识库页（基于知识库推荐方案的可滑动纯中文图鉴）
  function drawGuideScreen() {
    var top = safeTopY + 8;

    roundRectPath(ctx, 34, top + 12, 92, 42, 21);
    ctx.fillStyle = PAL.zone;
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = PAL.inkSoft;
    ctx.font = 'bold 20px ' + FONT_FAMILY;
    ctx.fillText('← 返回', 80, top + 34);
    regHit('btn_guide_back', 28, top + 8, 104, 50, function () {
      playSfx('tap');
      titleView = 'menu';
    });

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = PAL.ink;
    ctx.font = '900 36px ' + FONT_FAMILY;
    ctx.fillText('牛排知识库', 360, top + 34);
    drawMuteIcon(662, top + 34);

    // 4 分类切换条
    var tabY = top + 76;
    var tabH = 54;
    roundRectPath(ctx, 34, tabY, 652, tabH, 27);
    ctx.fillStyle = PAL.zone;
    ctx.fill();

    var tabGap = 6;
    var tabW = (652 - 12 - tabGap * 3) / 4;
    for (var ti = 0; ti < GUIDE_TABS.length; ti++) {
      var tx = 34 + 6 + ti * (tabW + tabGap);
      var activeT = ti === guideTab;
      if (activeT) {
        roundRectPath(ctx, tx, tabY + 5, tabW, tabH - 10, 22);
        ctx.fillStyle = PAL.ink;
        ctx.fill();
      }
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = activeT ? '#FFF4E3' : PAL.ink;
      ctx.font = (activeT ? 'bold ' : '600 ') + '21px ' + FONT_FAMILY;
      ctx.fillText(GUIDE_TABS[ti], tx + tabW * 0.5, tabY + tabH * 0.5 + 1);
      regHit('guide_tab_' + ti, tx, tabY, tabW, tabH, (function (idx) {
        return function () {
          if (guideTab !== idx) {
            guideTab = idx;
            guideScrollY = 0;
            playSfx('switch');
          }
        };
      })(ti));
    }

    var vpX = 34;
    var vpY = tabY + tabH + 20;
    var vpW = 652;
    var vpH = Math.max(360, safeBottomY - vpY - 8);
    guideViewport = { x: vpX, y: vpY, w: vpW, h: vpH };

    // 计算当前页全部卡片高度以便支持平滑滚动
    ctx.save();
    ctx.beginPath();
    ctx.rect(vpX - 4, vpY, vpW + 8, vpH);
    ctx.clip();

    var curY = vpY - guideScrollY;
    var contentBottom = 0;

    if (guideTab === 0) {
      var cuts = GUIDE_DATA.cuts;
      for (var ci = 0; ci < cuts.length; ci++) {
        var cItem = cuts[ci];
        ctx.font = '600 20px ' + FONT_FAMILY;
        var sumLines = wrapTextLines(ctx, cItem.summary, 456);
        var planLines = wrapTextLines(ctx, cItem.plan, 456);
        var cardH = Math.max(212, 76 + (sumLines.length + planLines.length) * 28 + 64);

        if (curY + cardH >= vpY - 20 && curY <= vpY + vpH + 20) {
          roundRectPath(ctx, vpX, curY, vpW, cardH, 26);
          ctx.fillStyle = PAL.paper;
          ctx.fill();

          // 左侧程序化部位解剖小图
          roundRectPath(ctx, vpX + 16, curY + 18, 138, 118, 20);
          ctx.fillStyle = PAL.zone;
          ctx.fill();
          drawSteakArt(ctx, vpX + 85, curY + 75, 48, 32, {
            cutId: cItem.cutId,
            imfPct: cItem.preset.gradeId === 'aus_m6' ? 16 : 6.2,
            crust: 0,
            thickMm: cItem.preset.thickMm
          });

          // 标题 + 熟度标签
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = PAL.ink;
          ctx.font = '900 26px ' + FONT_FAMILY;
          ctx.fillText(cItem.name, vpX + 170, curY + 34);

          ctx.fillStyle = PAL.accent;
          ctx.font = 'bold 18px ' + FONT_FAMILY;
          ctx.fillText(cItem.tag, vpX + 170, curY + 62);

          var ly = curY + 92;
          ctx.fillStyle = PAL.inkSoft;
          ctx.font = '600 20px ' + FONT_FAMILY;
          for (var sl = 0; sl < sumLines.length; sl++) {
            ctx.fillText(sumLines[sl], vpX + 170, ly);
            ly += 27;
          }
          ctx.fillStyle = PAL.ink;
          ctx.font = 'bold 20px ' + FONT_FAMILY;
          for (var pl = 0; pl < planLines.length; pl++) {
            ctx.fillText(planLines[pl], vpX + 170, ly);
            ly += 27;
          }

          var applyW = 148;
          var applyH = 44;
          var applyX = vpX + vpW - applyW - 18;
          var applyY = curY + cardH - applyH - 16;
          if (applyY >= vpY - 8 && applyY + applyH <= vpY + vpH + 8) {
            drawKeycap('guide_apply_' + ci, applyX, applyY, applyW, applyH, '按此选材', {
              fill: PAL.accent,
              lip: PAL.accentLip,
              fontSize: 20,
              radius: 16,
              onTap: (function (p) {
                return function () { applyGuidePreset(p); };
              })(cItem.preset)
            });
          } else {
            drawKeycap('guide_apply_vis_' + ci, applyX, applyY, applyW, applyH, '按此选材', {
              fill: PAL.accent,
              lip: PAL.accentLip,
              fontSize: 20,
              radius: 16
            });
          }
        }
        curY += cardH + 16;
      }
      contentBottom = curY + guideScrollY;
    } else {
      var list = guideTab === 1 ? GUIDE_DATA.gradesAndThick : (guideTab === 2 ? GUIDE_DATA.gearAndOil : GUIDE_DATA.rhythm);
      for (var li = 0; li < list.length; li++) {
        var gItem = list[li];
        ctx.font = '600 21px ' + FONT_FAMILY;
        var bLines = wrapTextLines(ctx, gItem.body, vpW - 44);
        var gH = 82 + bLines.length * 30;

        if (curY + gH >= vpY - 20 && curY <= vpY + vpH + 20) {
          roundRectPath(ctx, vpX, curY, vpW, gH, 24);
          ctx.fillStyle = PAL.paper;
          ctx.fill();

          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = PAL.ink;
          ctx.font = '900 25px ' + FONT_FAMILY;
          ctx.fillText(gItem.title, vpX + 22, curY + 32);

          ctx.textAlign = 'right';
          ctx.fillStyle = guideTab === 3 ? PAL.sage : PAL.accent;
          ctx.font = 'bold 18px ' + FONT_FAMILY;
          ctx.fillText(gItem.badge, vpX + vpW - 22, curY + 32);

          ctx.textAlign = 'left';
          ctx.fillStyle = PAL.inkSoft;
          ctx.font = '600 21px ' + FONT_FAMILY;
          for (var bi = 0; bi < bLines.length; bi++) {
            ctx.fillText(bLines[bi], vpX + 22, curY + 72 + bi * 30);
          }
        }
        curY += gH + 14;
      }
      contentBottom = curY + guideScrollY;
    }

    ctx.restore();

    guideMaxScroll = Math.max(0, (contentBottom - vpY) - vpH);
    guideScrollY = clamp(guideScrollY, 0, guideMaxScroll);

    // 极简右侧滚动指示条
    if (guideMaxScroll > 4) {
      var barX = vpX + vpW + 8;
      var thumbH = Math.max(46, (vpH / (vpH + guideMaxScroll)) * vpH);
      var thumbY = vpY + (guideScrollY / guideMaxScroll) * (vpH - thumbH);
      roundRectPath(ctx, barX, vpY, 5, vpH, 2.5);
      ctx.fillStyle = PAL.zoneDeep;
      ctx.fill();
      roundRectPath(ctx, barX, thumbY, 5, thumbH, 2.5);
      ctx.fillStyle = PAL.inkMuted;
      ctx.fill();
    }
  }

  function drawTitleScreen() {
    if (titleView === 'guide') {
      drawGuideScreen();
    } else if (titleView === 'setup') {
      drawSetupScreen();
    } else {
      drawMenuScreen();
    }
  }

  // 屏 2：备料页（02：卡片 0.54 * usableH，内部牛排/水珠/厨房纸 1.15x，开关与下锅按钮吸底）
  function drawPrepScreen() {
    drawIconButtons(686, safeTopY + 24);
    var headerBottom = safeTopY + 64;

    var btnDropH = 86;
    var btnY = safeBottomY - btnDropH;
    var swH = 76;
    var swY = btnY - 44 - swH;

    var matH = Math.min(Math.round(0.54 * usableH), (swY - 24) - (headerBottom + 14));
    var matY = Math.round(headerBottom + ((swY - headerBottom) - matH) * 0.44);
    drawTray(34, matY, 652, matH, 36, PAL.teal, PAL.tealLip, 'rgba(120,206,190,0.22)');

    var steakCx = thermalMirrorOn ? 304 : 360;
    var steakCy = matY + matH * 0.5;
    var isWet = !overnightDryOn && prepWipedCount < 2;

    drawSteakArt(ctx, steakCx, steakCy, 214, 138, {
      cutId: curCut().id,
      imfPct: curGrade().data.imf_pct.default,
      thickMm: curThick().mm,
      wetLevel: isWet ? (prepWipedCount === 0 ? 1.0 : 0.45) : 0,
      dryMatte: overnightDryOn,
      droplets: prepDroplets,
      dropletScale: 1.15
    });

    // 开启「热力镜」后，在牛排右侧立刻浮现半透明微型 20 层热力条预览
    if (thermalMirrorOn) {
      var thH = Math.round(matH * 0.50);
      drawThermalStrip(578, Math.round(steakCy - thH * 0.5), 32, thH, 0, false, true);
    }

    // 仅未开启风干肉时绘制厨房纸擦拭交互（同步放大 1.15x）
    if (!overnightDryOn) {
      ctx.save();
      var tx = wipeAnim > 0 ? (steakCx + Math.sin(wipeAnim * Math.PI * 2.5) * 109) : (steakCx + 136);
      var ty = wipeAnim > 0 ? (steakCy - 6 + Math.cos(wipeAnim * Math.PI * 2) * 30) : (steakCy + 66);
      var rot = wipeAnim > 0 ? (-0.18 + Math.sin(wipeAnim * Math.PI * 3) * 0.2) : 0.22;
      ctx.translate(tx, ty);
      ctx.rotate(rot);
      ctx.scale(1.15, 1.15);
      roundRectPath(ctx, -60, -42 + 8, 120, 88, 12);
      ctx.fillStyle = 'rgba(42,30,74,0.10)';
      ctx.fill();
      roundRectPath(ctx, -60, -42, 120, 88, 12);
      ctx.fillStyle = PAL.paper;
      ctx.fill();
      ctx.strokeStyle = 'rgba(165,155,140,0.22)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-40, -8);
      ctx.quadraticCurveTo(0, -18, 40, -4);
      ctx.moveTo(-36, 16);
      ctx.quadraticCurveTo(4, 10, 42, 20);
      ctx.stroke();
      ctx.restore();
    }

    regHit('prep_steak', 54, matY + 24, 596, matH - 48, wipeSteakPrep);

    // 两个无副标题开关 + 开启时正下方淡显 1 行 <=8 字极简轻提示
    drawKeycap('sw_mirror', 34, swY, 314, swH, '热力镜', {
      fill: thermalMirrorOn ? PAL.sage : PAL.zone,
      lip: thermalMirrorOn ? PAL.sageLip : PAL.zoneLip,
      textCol: thermalMirrorOn ? '#FFF4E3' : PAL.ink,
      fontSize: 26,
      radius: 22,
      onTap: function () {
        thermalMirrorOn = !thermalMirrorOn;
        playSfx('switch');
      }
    });

    drawKeycap('sw_dry', 372, swY, 314, swH, '风干肉', {
      fill: overnightDryOn ? PAL.sage : PAL.zone,
      lip: overnightDryOn ? PAL.sageLip : PAL.zoneLip,
      textCol: overnightDryOn ? '#FFF4E3' : PAL.ink,
      fontSize: 26,
      radius: 22,
      onTap: function () {
        overnightDryOn = !overnightDryOn;
        playSfx('switch');
      }
    });

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = PAL.inkMuted;
    ctx.font = '600 17px ' + FONT_FAMILY;
    if (thermalMirrorOn) {
      ctx.fillText('煎时透视20层温场', 34 + 157, swY + swH + 22);
    }
    if (overnightDryOn) {
      ctx.fillText('表皮极干·结壳更快', 372 + 157, swY + swH + 22);
    }

    drawKeycap('btn_drop', 34, btnY, 652, btnDropH, '下锅', {
      fill: PAL.accent,
      lip: PAL.accentLip,
      fontSize: 32,
      radius: 22,
      onTap: startSear
    });

    tutAnchors.prepBannerY = matY + 14;
    tutAnchors.prep_steak = { x: steakCx - 224, y: steakCy - 146, w: 448, h: 292, r: 48 };
    tutAnchors.sw_mirror = { x: 34, y: swY, w: 314, h: swH, r: 22 };
    tutAnchors.btn_drop = { x: 34, y: btnY, w: 652, h: btnDropH, r: 22 };
  }

  // 屏 3：煎制页（03：铁锅舞台 0.45 * usableH / 1.08x 放大，操控行与放大旋钮间留出 >= 24px 垂直间距且整体吸底）
  // 灶台舞台：锅、香料、牛排、牛排夹与淋油勺（常规煎制与第一单共用）
  function drawPanStage(L, st, dispPan) {
    var shakeX = panShake > 0 ? Math.sin(performance.now() * 0.08) * panShake * 6 : 0;
    var shakeY = panShake > 0 ? Math.cos(performance.now() * 0.09) * panShake * 4 : 0;
    var panCx = L.panCx + shakeX;
    var panCy = L.panCy + shakeY;
    var panR = L.panR;

    drawTableProps(L.panCx, L.panCy, panR, !firstOrder && thermalMirrorOn,
      firstOrder ? L.guestY + L.guestH : safeTopY + 78, firstOrder ? L.coachY - 24 : L.ctrlY - 6);
    drawSkilletArt(ctx, panCx, panCy, panR, st.pan.id, {
      stovePowerW: st.stovePowerW,
      hasOil: !!st.oil,
      butterAdded: st.butterAdded,
      renderedTallow: st.renderedTallow,
      panTemp: dispPan
    });

    // 区分落在锅侧热油区与牛排顶部的动态香料
    var sideHerbs = {};
    var topHerbs = {};
    var hasSideHerb = false;
    var hasTopHerb = false;
    var hKeys = ['garlic', 'thyme', 'rosemary'];
    for (var hk = 0; hk < hKeys.length; hk++) {
      var hName = hKeys[hk];
      if (!st.aromatics[hName]) continue;
      if (!aromaticDrops[hName]) assignAromaticDrop(hName);
      if (aromaticDrops[hName].onSide || st.aromaticsPlacement === 'pan_oil_pool') {
        sideHerbs[hName] = true;
        hasSideHerb = true;
      } else {
        topHerbs[hName] = true;
        hasTopHerb = true;
      }
    }
    var aromDyn = {
      panTemp: dispPan,
      basting: st.butterAdded && (st.bastingActiveTimer > 0 || basteSpoon.active),
      drops: aromaticDrops
    };
    if (hasSideHerb) {
      drawIndependentAromatics(ctx, panCx, panCy + 16, sideHerbs, 0.94 * L.panScale, st.aromaticBurnScore > 25, aromDyn);
    }

    // 计算牛排夹翻面提起高度与 180° 翻转缩放
    var liftY = 0;
    var flipScaleY = 1;
    if (tongsFlip.active && tongsFlip.progress >= 0.22 && tongsFlip.progress <= 0.74) {
      var fu = (tongsFlip.progress - 0.22) / 0.52;
      liftY = -Math.sin(fu * Math.PI) * 58;
      flipScaleY = Math.cos(fu * Math.PI);
    }

    var wetVis = st.WInit[st.N - 1] > 1e-9 ? clamp(st.W[st.N - 1] / st.WInit[st.N - 1], 0, 1) : 0;
    if (st.posture === 'edge' && st.hasFatCapEdge && !tongsFlip.active) {
      drawStriploinEdgeArt(ctx, panCx, panCy - 4, st.thicknessMm, {
        fatCapRendered: st.fatCapRendered,
        fatCapChar: st.fatCapChar,
        crustAvg: (st.crust[0] + st.crust[1]) * 0.5,
        imfPct: st.imfPct,
        panTemp: dispPan
      });
    } else {
      drawSteakArt(ctx, panCx, panCy - 6 + liftY, Math.round(132 * L.panScale), Math.round(88 * L.panScale), {
        cutId: st.cut.id,
        imfPct: st.imfPct,
        crust: st.crust[1],
        charAmt: st.charAmt[1],
        thickMm: st.thicknessMm,
        wetLevel: wetVis * 0.4,
        live: true,
        butterGloss: st.butterAdded,
        fatCapRendered: st.fatCapRendered,
        fatCapChar: st.fatCapChar,
        aromaticsOnTop: (hasTopHerb && !tongsFlip.active) ? topHerbs : null,
        aromaticBurnt: st.aromaticBurnScore > 25,
        aromaticDyn: aromDyn,
        flipScale: flipScaleY,
        shadowLift: -liftY
      });
    }

    // 不锈钢牛排夹前景绘制
    if (tongsFlip.active) {
      drawSteakTongs(ctx, panCx, panCy - 6, liftY, tongsFlip.progress);
    }

    // 淋油银勺动画
    if (basteSpoon.active || st.bastingActiveTimer > 0) {
      var sx = panCx + 42 + Math.sin(basteSpoon.phase) * 44;
      var sy = panCy - 18 + Math.cos(basteSpoon.phase * 0.8) * 18;
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(-0.48);
      ctx.strokeStyle = '#8D84C4';
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(16, 0);
      ctx.lineTo(106, -12);
      ctx.stroke();
      ctx.fillStyle = '#E6E1FA';
      ctx.beginPath();
      ctx.ellipse(0, 0, 24, 15, 0, 0, TAU);
      ctx.fill();
      ctx.fillStyle = dispPan > 160 ? '#743D18' : '#E2AA3B';
      ctx.beginPath();
      ctx.ellipse(-2, 0, 16, 10, 0, 0, TAU);
      ctx.fill();
      ctx.restore();
    }

    regHit('sear_steak', panCx - Math.round(135 * L.panScale), panCy - Math.round(102 * L.panScale), Math.round(270 * L.panScale), Math.round(204 * L.panScale), function () {
      if (firstOrder) doFirstOrderAction();
      else if (st.butterAdded) doButterAction();
      else startTongsFlip(0, -1);
    });
  }

  // 第一单各节拍的一句话指引与大按钮文案；waiting 表示正在自动推进，按钮显示进度
  var FIRST_ORDER_BEATS = {
    flip: { coach: '底面煎好了，翻过来看看', btn: '翻面' },
    heat: { coach: '另一面正在上色', btn: '关火', waiting: true },
    off: { coach: '两面都上色了，关火降温', btn: '关火' },
    cool: { coach: '锅凉一点，黄油才不会焦', btn: '下黄油', waiting: true },
    butter: { coach: '锅温正好，下黄油', btn: '下黄油' },
    baste: { coach: '热黄油淋上去，香味出来了', btn: '起锅', waiting: true },
    pull: { coach: '离火后还会继续升温，进绿区就起锅', btn: '起锅' }
  };

  function drawFirstOrderHeader() {
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = PAL.ink;
    ctx.font = '900 34px ' + FONT_FAMILY;
    ctx.fillText('第一单', 34, safeTopY + 28);
    drawMuteIcon(566, safeTopY + 28);
    roundRectPath(ctx, 604, safeTopY + 8, 82, 40, 20);
    ctx.fillStyle = PAL.zone;
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.fillStyle = PAL.inkSoft;
    ctx.font = 'bold 20px ' + FONT_FAMILY;
    ctx.fillText('跳过', 645, safeTopY + 29);
    regHit('btn_first_skip', 596, safeTopY, 98, 56, function () {
      playSfx('tap');
      skipFirstOrder();
    });
  }

  // 余温预测条：指针落在绿区内起锅，切开就是顾客要的熟度
  function drawForecastGauge(y) {
    var lo = 44;
    var hi = 72;
    var x0 = 60;
    var w = 600;
    var win = firstOrder.order.windowC;
    var best = firstOrder.order.bestC;
    function px(c) { return x0 + (clamp(c, lo, hi) - lo) / (hi - lo) * w; }
    var inZone = forecastShown >= win[0] && forecastShown <= win[1];

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = PAL.inkSoft;
    ctx.font = 'bold 22px ' + FONT_FAMILY;
    ctx.fillText('现在起锅，切开会是 ' + Math.round(forecastShown) + '℃', 360, y - 34);

    roundRectPath(ctx, x0, y, w, 22, 11);
    ctx.fillStyle = PAL.paper;
    ctx.fill();
    ctx.save();
    roundRectPath(ctx, x0, y, w, 22, 11);
    ctx.clip();
    ctx.fillStyle = 'rgba(184,28,60,0.30)';
    ctx.fillRect(px(win[1]), y, x0 + w - px(win[1]), 22);
    ctx.fillStyle = PAL.sage;
    ctx.globalAlpha = 0.55;
    ctx.fillRect(px(win[0]), y, px(win[1]) - px(win[0]), 22);
    ctx.globalAlpha = 1;
    ctx.fillRect(px(best[0]), y, px(best[1]) - px(best[0]), 22);
    ctx.restore();

    ctx.font = 'bold 18px ' + FONT_FAMILY;
    ctx.fillStyle = PAL.inkMuted;
    ctx.textAlign = 'left';
    ctx.fillText('偏生', x0 + 2, y + 44);
    ctx.textAlign = 'right';
    ctx.fillText('偏老', x0 + w - 2, y + 44);
    ctx.textAlign = 'center';
    ctx.fillStyle = PAL.sage;
    ctx.fillText('三分熟', (px(win[0]) + px(win[1])) * 0.5, y + 44);

    var mx = px(forecastShown);
    ctx.fillStyle = inZone ? PAL.sageLip : PAL.ink;
    roundRectPath(ctx, mx - 6, y - 9, 12, 40, 6);
    ctx.fill();
    ctx.strokeStyle = PAL.paper;
    ctx.lineWidth = 3;
    ctx.stroke();
    return inZone;
  }

  function drawFirstOrderSear(st, dispPan) {
    var L = getFirstOrderLayout();
    var beat = firstOrder.beat();
    var ui = FIRST_ORDER_BEATS[beat];
    if (!ui) return;
    drawFirstOrderHeader();

    // 顾客点单气泡
    roundRectPath(ctx, 34, L.guestY, 652, L.guestH, 26);
    ctx.fillStyle = PAL.paper;
    ctx.fill();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = PAL.inkMuted;
    ctx.font = 'bold 18px ' + FONT_FAMILY;
    ctx.fillText('客人点单', 62, L.guestY + 27);
    ctx.fillStyle = PAL.ink;
    ctx.font = '900 34px ' + FONT_FAMILY;
    ctx.fillText('「' + firstOrder.order.guest + '」', 48, L.guestY + 63);

    drawPanStage(L, st, dispPan);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = PAL.ink;
    ctx.font = '900 30px ' + FONT_FAMILY;
    ctx.fillText(ui.coach, 360, L.coachY);

    var gaugeOn = (beat === 'baste' || beat === 'pull') && forecastShown > 0;
    var inZone = gaugeOn && drawForecastGauge(L.gaugeY);
    if (beat === 'cool' || beat === 'butter') {
      ctx.textAlign = 'center';
      ctx.fillStyle = beat === 'butter' ? PAL.sage : PAL.accent;
      ctx.font = '900 46px ' + FONT_FAMILY;
      ctx.fillText('锅温 ' + Math.round(dispPan) + '℃', 360, L.gaugeY + 2);
    }

    if (ui.waiting) {
      // 自动推进中：按钮位置显示进度，满了才轮到玩家
      roundRectPath(ctx, 34, L.btnY, 652, L.btnH, 26);
      ctx.fillStyle = PAL.zone;
      ctx.fill();
      ctx.save();
      roundRectPath(ctx, 34, L.btnY, 652, L.btnH, 26);
      ctx.clip();
      ctx.fillStyle = PAL.zoneDeep;
      ctx.fillRect(34, L.btnY, 652 * firstOrder.progress(), L.btnH);
      ctx.restore();
      ctx.textAlign = 'center';
      ctx.fillStyle = PAL.inkMuted;
      ctx.font = 'bold 34px ' + FONT_FAMILY;
      ctx.fillText(ui.btn, 360, L.btnY + L.btnH * 0.5 + 1);
      return;
    }

    var urgent = beat !== 'pull' || inZone;
    if (urgent && !tongsFlip.active) {
      var pulse = (Math.sin(performance.now() * 0.0065) + 1) * 0.5;
      var pad = 6 + pulse * 8;
      roundRectPath(ctx, 34 - pad, L.btnY - pad, 652 + pad * 2, L.btnH + 4 + pad * 2, 26 + pad);
      ctx.strokeStyle = 'rgba(184,28,60,' + (0.5 - pulse * 0.36).toFixed(2) + ')';
      ctx.lineWidth = 5;
      ctx.stroke();
    }
    drawKeycap('btn_first_action', 34, L.btnY, 652, L.btnH, ui.btn, {
      fill: urgent ? PAL.accent : PAL.ink,
      lip: urgent ? PAL.accentLip : '#150D30',
      fontSize: 38,
      radius: 26,
      onTap: doFirstOrderAction
    });
  }

  function drawSearScreen(alpha) {
    if (!sim) return;
    var st = sim.state;
    var dispPan = lerp(st.prevPanTemp, st.panTemp, alpha);
    var dispCore = (lerp(st.prevT[9], st.T[9], alpha) + lerp(st.prevT[10], st.T[10], alpha)) * 0.5;
    if (firstOrder) {
      drawFirstOrderSear(st, dispPan);
      return;
    }
    var activeScale = getActiveTimeScale();

    var y = safeTopY;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = PAL.inkMuted;
    ctx.font = 'bold 18px ' + FONT_FAMILY;
    ctx.fillText('锅温', 34, y + 8);
    ctx.fillStyle = st.oilSmoking || st.coatingOverheat ? PAL.stamp : PAL.ink;
    ctx.font = '900 40px ' + FONT_FAMILY;
    ctx.fillText(Math.round(dispPan) + '℃', 34, y + 48);

    ctx.fillStyle = PAL.inkMuted;
    ctx.font = 'bold 18px ' + FONT_FAMILY;
    ctx.fillText('中心温', 196, y + 8);
    ctx.fillStyle = PAL.accent;
    ctx.font = '900 40px ' + FONT_FAMILY;
    ctx.fillText(dispCore.toFixed(1) + '℃', 196, y + 48);

    // 真实物理模拟计时器（与 1倍/4倍 物理步进时间轴严格对齐，等宽不抖动）
    ctx.fillStyle = PAL.inkMuted;
    ctx.font = 'bold 18px ' + FONT_FAMILY;
    ctx.fillText('计时', 382, y + 8);
    drawTabularClock(380, y + 48, formatClock(st.searTime), 40, PAL.ink);

    drawIconButtons(686, y + 26);

    var L = getSearStageLayout();
    drawPanStage(L, st, dispPan);
    if (thermalMirrorOn) {
      drawThermalStrip(556, L.stripY, 34, L.stripH, alpha, true, false);
    }

    var isFast = activeScale > 1;
    drawKeycap('btn_speed', 546, L.speedBtnY, 140, 70, isFast ? ('快进' + activeScale + '倍') : '真实1倍', {
      fill: isFast ? PAL.night : PAL.zone,
      lip: isFast ? PAL.nightLip : PAL.zoneLip,
      textCol: isFast ? '#FFF4E3' : PAL.ink,
      fontSize: 23,
      radius: 20,
      onTap: function () { /* pointerdown/up 处理 */ }
    });

    // 操作键行：西冷带厚脂肪帽时支持「立边 / 放平 + 翻面 + 淋油 + 香料」，其余部位为 3 键
    var ctrlY = L.ctrlY;
    var hasEdgeBtn = !!st.hasFatCapEdge;
    var gap = hasEdgeBtn ? 12 : 16;
    var bw = hasEdgeBtn ? Math.floor((652 - gap * 3) / 4) : Math.floor((652 - gap * 2) / 3);
    var xFlip = hasEdgeBtn ? (34 + bw + gap) : 34;
    var xButter = hasEdgeBtn ? (34 + (bw + gap) * 2) : (34 + bw + gap);
    var xArom = hasEdgeBtn ? (34 + (bw + gap) * 3) : (34 + (bw + gap) * 2);
    var btnFs = hasEdgeBtn ? 26 : 28;

    if (hasEdgeBtn) {
      var isEdge = st.posture === 'edge';
      drawKeycap('btn_edge', 34, ctrlY, bw, 74, isEdge ? '放平' : '立边', {
        fill: isEdge ? PAL.night : PAL.zone,
        lip: isEdge ? PAL.nightLip : PAL.zoneLip,
        textCol: isEdge ? '#FFF4E3' : PAL.ink,
        fontSize: btnFs,
        radius: 20,
        onTap: function () {
          if (tongsFlip.active) return;
          ensureAudio();
          playSfx('switch');
          herbsMenuOpen = false;
          sim.toggleEdgeSear();
        }
      });
    }

    drawKeycap('btn_flip', xFlip, ctrlY, bw, 74, '翻面', {
      fill: PAL.accent,
      lip: PAL.accentLip,
      fontSize: btnFs,
      radius: 20,
      onTap: function () { startTongsFlip(0, -1); }
    });

    drawKeycap('btn_butter', xButter, ctrlY, bw, 74, st.butterAdded ? '淋油' : '下黄油', {
      fill: st.butterAdded ? PAL.butter : PAL.zone,
      lip: st.butterAdded ? PAL.butterLip : PAL.zoneLip,
      textCol: PAL.ink,
      fontSize: btnFs,
      radius: 20,
      onTap: doButterAction
    });

    drawKeycap('btn_aromatics', xArom, ctrlY, bw, 74, '香料', {
      fill: (st.aromaticsAdded || herbsMenuOpen) ? PAL.sage : PAL.zone,
      lip: (st.aromaticsAdded || herbsMenuOpen) ? PAL.sageLip : PAL.zoneLip,
      textCol: (st.aromaticsAdded || herbsMenuOpen) ? '#FFF4E3' : PAL.ink,
      fontSize: btnFs,
      radius: 20,
      onTap: function () {
        herbsMenuOpen = !herbsMenuOpen;
        playSfx('tap');
      }
    });

    // 底部：极简圆形燃气灶旋钮（直径 +12%，与上方按钮行严格保持 >= 24px 垂直间距）+ 右侧「起锅」
    var knobCy = L.knobCy;
    drawStoveKnob(L.knobCx, knobCy);

    var nearPull = dispCore >= st.targetCoreC - 7.0;
    drawKeycap('btn_rest', 368, knobCy - 44, 318, 88, '起锅', {
      fill: nearPull ? PAL.accent : PAL.ink,
      lip: nearPull ? PAL.accentLip : '#150D30',
      fontSize: 30,
      radius: 22,
      onTap: startRestPhase
    });

    // 点击「香料」后展开的轻量悬浮多选条（拍蒜 / 百里香 / 迷迭香）
    if (herbsMenuOpen) {
      var popW = 368;
      var popH = 74;
      var popX = 686 - popW;
      var popY = ctrlY - popH - 16;

      ctx.save();
      ctx.shadowColor = 'rgba(42,30,74,0.16)';
      ctx.shadowBlur = 18;
      ctx.shadowOffsetY = 6;
      roundRectPath(ctx, popX, popY, popW, popH, 24);
      ctx.fillStyle = PAL.paper;
      ctx.fill();
      ctx.restore();

      var chipW = (popW - 28) / 3;
      for (var hi = 0; hi < AROMATIC_UI.length; hi++) {
        var hItem = AROMATIC_UI[hi];
        var hx = popX + 8 + hi * (chipW + 6);
        var activeH = !!st.aromatics[hItem.key];
        roundRectPath(ctx, hx, popY + 10, chipW, popH - 20, 16);
        ctx.fillStyle = activeH ? PAL.sage : PAL.zone;
        ctx.fill();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = activeH ? '#FFF4E3' : PAL.ink;
        ctx.font = 'bold 21px ' + FONT_FAMILY;
        ctx.fillText(hItem.label, hx + chipW * 0.5, popY + popH * 0.5 + 1);

        regHit('herb_' + hItem.key, hx, popY + 6, chipW, popH - 12, (function (k, lbl) {
          return function () {
            var on = sim.toggleAromatic(k);
            playSfx('switch');
            if (on) {
              assignAromaticDrop(k);
              spawnPopup('投入' + lbl, 330, L.panCy - 52, PAL.sage);
            } else {
              delete aromaticDrops[k];
            }
          };
        })(hItem.key, hItem.label));
      }
      tutAnchors.herbs_pop = { x: popX, y: popY, w: popW, h: popH, r: 24 };
    }

    tutAnchors.searBannerY = y + 96;
    tutAnchors.pan_temp = { x: 24, y: y - 10, w: 148, h: 82, r: 16 };
    tutAnchors.core_temp = { x: 186, y: y - 10, w: 172, h: 82, r: 16 };
    tutAnchors.btn_speed = { x: 546, y: L.speedBtnY, w: 140, h: 70, r: 20 };
    tutAnchors.btn_flip = { x: xFlip, y: ctrlY, w: bw, h: 74, r: 20 };
    tutAnchors.btn_butter = { x: xButter, y: ctrlY, w: bw, h: 74, r: 20 };
    tutAnchors.btn_aromatics = { x: xArom, y: ctrlY, w: bw, h: 74, r: 20 };
    tutAnchors.stove_knob = { x: L.knobCx - L.knobBgR, y: knobCy - L.knobBgR, w: L.knobBgR * 2, h: L.knobBgR * 2, r: L.knobBgR };
    tutAnchors.btn_rest = { x: 368, y: knobCy - 44, w: 318, h: 88, r: 22 };
  }

  // 屏 4：醒肉页（04：网架卡片 0.46 * usableH，大字与进度条垂直居中于卡片与底栏之间，底栏吸底）
  function drawRestScreen(alpha) {
    if (!sim) return;
    var st = sim.state;
    var activeScale = getActiveTimeScale();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = PAL.inkMuted;
    ctx.font = 'bold 18px ' + FONT_FAMILY;
    ctx.fillText('醒肉', 36, safeTopY + 8);
    drawTabularClock(34, safeTopY + 46, formatClock(st.restTime), 38, PAL.ink);

    // 第一单没有快进按钮，用角标说明时间走得快；常规局按钮上已写明倍率
    if (!firstOrder) drawIconButtons(686, safeTopY + 24);
    else if (activeScale > 1) drawFastBadge(686, safeTopY + 10, '快进中 · 十五倍');

    var L = getRestStageLayout();
    var matY = L.matY;
    var matH = L.matH;
    drawTray(34, matY, 652, matH, 36, PAL.night, PAL.nightLip, 'rgba(138,126,224,0.20)');

    var rackX = thermalMirrorOn ? 74 : 114;
    var rackW = thermalMirrorOn ? 416 : 492;
    var rackY = L.rackY;
    var rackH = L.rackH;
    ctx.save();
    ctx.strokeStyle = PAL.rack;
    ctx.lineWidth = 4;
    roundRectPath(ctx, rackX, rackY, rackW, rackH, 16);
    ctx.stroke();
    ctx.lineWidth = 3;
    for (var gx = rackX + 34; gx < rackX + rackW - 20; gx += 34) {
      ctx.beginPath();
      ctx.moveTo(gx, rackY + 4);
      ctx.lineTo(gx, rackY + rackH - 4);
      ctx.stroke();
    }
    ctx.restore();

    drawSteakArt(ctx, rackX + rackW * 0.5, L.steakCy, 180, 116, {
      cutId: st.cut.id,
      imfPct: st.imfPct,
      crust: st.crust[1],
      charAmt: st.charAmt[1],
      thickMm: st.thicknessMm,
      butterGloss: st.butterAdded,
      fatCapRendered: st.fatCapRendered,
      fatCapChar: st.fatCapChar,
      aromaticsOnTop: st.aromaticsAdded ? st.aromatics : null,
      aromaticDyn: { panTemp: 55, basting: false, drops: aromaticDrops }
    });

    if (thermalMirrorOn) {
      var rStripH = Math.round(matH * 0.64);
      drawThermalStrip(548, Math.round(matY + (matH - rStripH) * 0.5), 34, rStripH, alpha, true, false, true);
    }

    var dispCore = (lerp(st.prevT[9], st.T[9], alpha) + lerp(st.prevT[10], st.T[10], alpha)) * 0.5;
    var riseVal = st.restPeakReached
      ? Math.max(0, st.peakCoreTemp - st.pullCoreTemp)
      : Math.max(0, Math.min(st.peakCoreTemp, dispCore) - st.pullCoreTemp);
    var prog = clamp(st.restPeakReached ? 1 : (st.restTime / restTargetSec), 0, 1);

    var numY = L.numY;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'right';
    ctx.fillStyle = PAL.ink;
    ctx.font = '900 66px ' + FONT_FAMILY;
    ctx.fillText(dispCore.toFixed(1) + '℃', 426, numY);

    ctx.textAlign = 'left';
    ctx.fillStyle = st.restPeakReached ? PAL.accent : PAL.sage;
    ctx.font = '900 32px ' + FONT_FAMILY;
    ctx.fillText('+' + riseVal.toFixed(1) + '℃', 446, numY + 6);

    var barY = L.barY;
    roundRectPath(ctx, 56, barY, 608, 18, 9);
    ctx.fillStyle = PAL.zone;
    ctx.fill();
    roundRectPath(ctx, 56, barY, Math.max(18, 608 * prog), 18, 9);
    ctx.fillStyle = st.restPeakReached ? PAL.accent : PAL.sage;
    ctx.fill();

    var btnY = L.btnY;
    if (firstOrder) {
      ctx.textAlign = 'center';
      ctx.fillStyle = PAL.ink;
      ctx.font = '900 30px ' + FONT_FAMILY;
      ctx.fillText(st.restPeakReached ? '温度到顶，可以切了' : '已经离火，中心还在升温', 360, btnY + 30);
      return;
    }
    var isFast = activeScale > 1;
    drawKeycap('btn_speed', 34, btnY, 270, L.btnH, isFast ? '快进15倍' : '真实1倍', {
      fill: isFast ? PAL.night : PAL.zone,
      lip: isFast ? PAL.nightLip : PAL.zoneLip,
      textCol: isFast ? '#FFF4E3' : PAL.ink,
      fontSize: 28,
      radius: 22,
      onTap: function () { /* pointerdown/up */ }
    });

    drawKeycap('btn_slice', 324, btnY, 362, L.btnH, '切开', {
      fill: st.restPeakReached ? PAL.accent : PAL.ink,
      lip: st.restPeakReached ? PAL.accentLip : '#150D30',
      fontSize: 30,
      radius: 22,
      onTap: enterSlicePhase
    });

    tutAnchors.restBannerY = matY + 12;
    tutAnchors.btn_speed = { x: 34, y: btnY, w: 270, h: L.btnH, r: 22 };
    tutAnchors.btn_slice = { x: 324, y: btnY, w: 362, h: L.btnH, r: 22 };
  }

  // 切开页（04b：砧板卡片拉高至 0.68 * usableH 保证刀柄不戳出底边；底部加低对比度「沿虚线划开」）
  function drawSliceScreen() {
    if (!sim) return;
    var st = sim.state;
    if (firstOrder) drawFirstOrderHeader();
    else drawIconButtons(686, safeTopY + 24);

    var L = getSliceStageLayout();
    var matY = L.matY;
    var matH = L.matH;
    drawTray(34, matY, 652, matH, 36, PAL.teal, PAL.tealLip, 'rgba(120,206,190,0.22)');
    drawLeaf(ctx, 116, matY + matH - 78, 74, -0.6, '#8FD6A0', '#1F6350');
    drawLeaf(ctx, 168, matY + matH - 58, 54, 0.2, '#57B07A', '#134436');
    drawPeppercorns(ctx, 590, matY + matH - 74, 5, 10, 90);

    var guide = getSliceGuideCoords();
    getSlabSkin(484, 176, STEAK_STEP_MS);   // 等玩家下刀时就把切面算好，避免转场卡住
    if (!sliced) {
      drawSteakArt(ctx, guide.cx, guide.cy, 204, 130, {
        cutId: st.cut.id,
        imfPct: st.imfPct,
        crust: st.crust[1],
        charAmt: st.charAmt[1],
        thickMm: st.thicknessMm,
        butterGloss: st.butterAdded,
        fatCapRendered: st.fatCapRendered,
        fatCapChar: st.fatCapChar,
        showFibers: true
      });

      // 柔和「逆纹」下刀引导线（垂直于肌纤维）
      var pulse = 0.45 + 0.45 * ((Math.sin(performance.now() * 0.006) + 1) * 0.5);
      ctx.save();
      ctx.strokeStyle = 'rgba(255,244,227,' + pulse.toFixed(2) + ')';
      ctx.lineWidth = 4.5;
      ctx.setLineDash([12, 10]);
      ctx.beginPath();
      ctx.moveTo(guide.x1, guide.y1);
      ctx.lineTo(guide.x2, guide.y2);
      ctx.stroke();
      ctx.setLineDash([]);

      // 极简两字「逆纹」标签
      roundRectPath(ctx, guide.x2 + 12, guide.y2 - 18, 70, 34, 17);
      ctx.fillStyle = PAL.paper;
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = PAL.accent;
      ctx.font = 'bold 19px ' + FONT_FAMILY;
      ctx.fillText('逆纹', guide.x2 + 47, guide.y2);
      ctx.restore();

      // 手指划过刀痕 + 跟随木柄牛排刀
      if (sliceTrail.length > 1) {
        ctx.save();
        ctx.strokeStyle = 'rgba(72,26,22,0.55)';
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(sliceTrail[0].x, sliceTrail[0].y);
        for (var i = 1; i < sliceTrail.length; i++) ctx.lineTo(sliceTrail[i].x, sliceTrail[i].y);
        ctx.stroke();
        ctx.restore();
      }

      if (knifeState.active) {
        drawSteakKnife(ctx, knifeState.x, knifeState.y, knifeState.angle);
      } else {
        // 静态轻歇于下刀起点的牛排刀提示
        var idleShift = Math.sin(performance.now() * 0.004) * 8;
        drawSteakKnife(ctx, guide.x1 + idleShift * 0.4, guide.y1 + idleShift, guide.ang);
      }

      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = PAL.ink;
      ctx.font = '900 30px ' + FONT_FAMILY;
      ctx.fillText('沿虚线划一刀', 360, L.hintY);
      ctx.restore();

      regHit('slice_zone', 44, matY, 632, matH, triggerAutoKnifeSlice);
      tutAnchors.sliceBannerY = matY + 14;
      tutAnchors.slice_guide = guide;
    } else {
      // 三段式无重叠转场动画（0–0.35s 一刀分半、±18px/±2.5°分离与刀滑出淡出；0.35–0.45s 两半淡出微缩；0.45–0.65s 横切面居中弹性浮现；0.65–1.15s 定格转场）
      var t = sliceProgress;
      var nx = -Math.sin(guide.ang);
      var ny = Math.cos(guide.ang);

      if (t < 0.45) {
        var u1 = clamp(t / 0.35, 0, 1);
        var e1 = 1 - Math.pow(1 - u1, 3);
        var maxSep = Math.max(18, Math.round(18 / fitScale));
        var sep = maxSep * e1;
        var uFade = clamp((t - 0.35) / 0.10, 0, 1);
        var halvesAlpha = 1 - uFade;
        var halvesScale = lerp(1.0, 0.92, uFade);

        if (halvesAlpha > 0.001) {
          for (var sIdx = -1; sIdx <= 1; sIdx += 2) {
            ctx.save();
            ctx.globalAlpha = halvesAlpha;
            ctx.translate(guide.cx + nx * sep * sIdx, guide.cy + ny * sep * sIdx);
            ctx.rotate(sIdx * (2.5 * Math.PI / 180) * e1);
            ctx.scale(halvesScale, halvesScale);
            ctx.save();
            ctx.rotate(guide.ang);
            ctx.beginPath();
            if (sIdx > 0) ctx.rect(-320, 0, 640, 320);
            else ctx.rect(-320, -320, 640, 320);
            ctx.clip();
            ctx.rotate(-guide.ang);
            drawSteakArt(ctx, 0, 0, 204, 130, {
              cutId: st.cut.id,
              imfPct: st.imfPct,
              crust: st.crust[1],
              charAmt: st.charAmt[1],
              thickMm: st.thicknessMm,
              butterGloss: st.butterAdded,
              fatCapRendered: st.fatCapRendered,
              fatCapChar: st.fatCapChar,
              showFibers: true
            });
            ctx.restore();
            ctx.restore();
          }
        }

        if (t < 0.35) {
          ctx.save();
          roundRectPath(ctx, 34, matY, 652, matH, 32);
          ctx.clip();
          ctx.globalAlpha = 1 - u1;
          var kx = knifeExit.x + Math.cos(guide.ang) * (170 * e1);
          var ky = knifeExit.y + Math.sin(guide.ang) * (170 * e1);
          drawSteakKnife(ctx, kx, ky, knifeExit.angle);
          ctx.restore();
        }
      } else {
        var u2 = clamp((t - 0.45) / 0.20, 0, 1);
        var csAlpha = 1 - Math.pow(1 - u2, 3);
        var c1 = 1.35;
        var c3 = c1 + 1;
        var eBack = 1 + c3 * Math.pow(u2 - 1, 3) + c1 * Math.pow(u2 - 1, 2);
        var csScale = 0.90 + 0.10 * eBack;

        ctx.save();
        ctx.globalAlpha = csAlpha;
        ctx.translate(360, Math.round(matY + matH * 0.5));
        ctx.scale(csScale, csScale);
        drawOrganicCrossSection(-242, -88, 484, 176);
        ctx.restore();
      }
    }
  }

  // 屏 5：结算页（05：底栏三键吸底，雷达图弹性 >= 0.32 * usableH 且半径 +18%，上下各留白 >= 18px）
  function drawResultScreen() {
    if (!resultReport || !sim) return;
    var r = resultReport;
    var top = safeTopY + 4;

    // 左上：大号总分 + 熟度
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = PAL.ink;
    ctx.font = '900 54px ' + FONT_FAMILY;
    ctx.fillText(r.total + ' 分 · ' + r.doneness.name_zh, 36, top + 34);

    // 右上：S 至 D- 多档哑光朱红倾斜印章
    ctx.save();
    ctx.translate(616, top + 40);
    ctx.rotate(-0.14);
    roundRectPath(ctx, -56, -34, 112, 68, 12);
    ctx.strokeStyle = PAL.stamp;
    ctx.lineWidth = 4.2;
    ctx.stroke();
    roundRectPath(ctx, -49, -27, 98, 54, 7);
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = PAL.stamp;
    ctx.font = '900 40px ' + FONT_FAMILY;
    ctx.fillText(r.stamp, 0, 2);
    ctx.restore();

    var btnH = 92;
    var subH = 76;
    var subY = safeBottomY - subH;
    var btnY = subY - 18 - btnH;

    // 主角是剖面：占满剩余高度
    var tutDoneGap = (!tutorial.active && tutorial.justFinished) ? 76 : 0;
    var zoneY = safeTopY + 92 + tutDoneGap;
    var zoneH = Math.round(clamp(btnY - zoneY - 280, 210, 660));
    drawTray(34, zoneY, 652, zoneH, 36, PAL.night, PAL.nightLip, 'rgba(138,126,224,0.20)');
    var csH = Math.round(Math.min(zoneH - 56, 340));
    drawOrganicCrossSection(66, Math.round(zoneY + (zoneH - csH) * 0.5), 588, csH);

    // 剖面下方：评语、丢分最多的一项、三个读数，在剩余空间里均匀排开
    var infoTop = zoneY + zoneH;
    var infoH = btnY - infoTop;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = PAL.ink;
    ctx.font = '900 33px ' + FONT_FAMILY;
    var quote = wrapTextLines(ctx, '「' + resultQuote(r) + '」', 640);
    var quoteY = infoTop + infoH * 0.24 - (quote.length - 1) * 22;
    for (var qi = 0; qi < quote.length; qi++) ctx.fillText(quote[qi], 360, quoteY + qi * 44);

    ctx.fillStyle = PAL.inkSoft;
    ctx.font = 'bold 22px ' + FONT_FAMILY;
    ctx.fillText(SteakLossReason.lossLine(r, sim.state), 360, infoTop + infoH * 0.49);

    var metrics = [
      { k: '中心温', v: r.coreMax.toFixed(1) + '℃', c: PAL.accent },
      { k: '灰边', v: r.grayMm.toFixed(1) + '毫米', c: PAL.ink },
      { k: '余温', v: '+' + r.carryoverC.toFixed(1) + '℃', c: PAL.sage }
    ];
    var mY = infoTop + infoH * 0.77;
    for (var mi = 0; mi < 3; mi++) {
      var mx = 144 + mi * 216;
      ctx.fillStyle = PAL.inkMuted;
      ctx.font = 'bold 17px ' + FONT_FAMILY;
      ctx.fillText(metrics[mi].k, mx, mY - 18);
      ctx.fillStyle = metrics[mi].c;
      ctx.font = '900 28px ' + FONT_FAMILY;
      ctx.fillText(metrics[mi].v, mx, mY + 14);
    }

    var wasFirst = firstOrderVerdict !== null;
    drawKeycap('btn_retry', 34, btnY, 652, btnH, wasFirst ? '这次自己掌火' : '再煎一块', {
      fill: PAL.accent,
      lip: PAL.accentLip,
      fontSize: 34,
      radius: 24,
      onTap: wasFirst ? startSoloRound : startPrep
    });

    var links = [
      { id: 'btn_chef_review', label: '详细复盘', onTap: openChefReview },
      wasFirst
        ? { id: 'btn_first_again', label: '重煎这单', onTap: function () { playSfx('tap'); startFirstOrder(); } }
        : { id: 'btn_change', label: '换块肉', onTap: goSetup }
    ];
    if (isWechat && typeof wx.shareAppMessage === 'function') {
      links.push({ id: 'btn_share', label: '发给朋友', onTap: shareResult });
    }
    var gap = 14;
    var lw = (652 - gap * (links.length - 1)) / links.length;
    for (var li = 0; li < links.length; li++) {
      drawKeycap(links[li].id, 34 + li * (lw + gap), subY, lw, subH, links[li].label, {
        fill: PAL.zone,
        lip: PAL.zoneLip,
        textCol: PAL.ink,
        fontSize: 26,
        radius: 22,
        onTap: links[li].onTap
      });
    }
  }

  // 第一单由客人开口，其余用原有的毒舌评语
  function resultQuote(report) {
    if (firstOrderVerdict === 'hit') return '三分熟，就是这个味';
    if (firstOrderVerdict === 'under') return '里面还有点生，起早了';
    if (firstOrderVerdict === 'over') return '说好三分熟，煎老了';
    return report.roast;
  }

  function shareResult() {
    playSfx('tap');
    var payload = window.__wxSharePayload();
    var conf = window.GAME && window.GAME.wxConfig;
    if (conf && conf.shareImageUrl) payload.imageUrl = conf.shareImageUrl;
    wx.shareAppMessage(payload);
  }

  function buildChefReviewLines(report, st) {
    if (!report || !st) return [];
    if (report.total >= 95) {
      return [
        '• 挑不出毛病，灶台先让给你站——熟度、焦壳与灰边全线封神。',
        '• 别光顾着得意，换块「西冷无油立煎」或「40毫米菲力」再来交卷！'
      ];
    }
    var dims = (report.dims || []).slice().sort(function (a, b) { return a.score - b.score; });
    var lines = [];
    for (var i = 0; i < dims.length && lines.length < 2; i++) {
      var k = dims[i].label;
      if (k === '熟度') {
        var diff = report.coreMax - report.targetCore;
        var cTxt = report.coreMax.toFixed(1);
        if (report.coreMax < 44) {
          lines.push('• 中心才 ' + cTxt + '℃，再晚点它就要站起来吃草了：请煎到目标前 5℃再起锅。');
        } else if (diff < -1.5) {
          lines.push('• 中心 ' + cTxt + '℃ 还差点火候，急着出锅给谁抢？下次多推高 2–3℃再离锅醒肉。');
        } else if (diff <= 1.5) {
          lines.push('• 中心 ' + cTxt + '℃ 离理想只差毫厘，微调 1℃起锅时机就能把熟度拉满。');
        } else if (report.coreMax > 66) {
          lines.push('• 中心飙到 ' + cTxt + '℃ 喜提牛排干：厚肉余温还会猛涨，请提前 5–6℃果断撤离。');
        } else {
          lines.push('• 中心 ' + cTxt + '℃ 稍微煎老了点，别和锅谈恋爱——下次提前 4–5℃起锅留给余温爬坡。');
        }
      } else if (k === '焦壳') {
        if (st.hasFatCapEdge && st.fatCapChar >= 30) {
          lines.push('• 西冷油边被你炼成黑炭条了：立边 45–60 秒见金黄就放平，别拿脂肪边当燃料烧。');
        } else if (report.avgChar > 15) {
          lines.push('• 外壳都快炭化成黑曜石了（焦糊 ' + Math.round(report.avgChar) + '%）：锅温别死磕 230℃以上，勤翻降火。');
        } else if (st.oilSmokePenalty > 8) {
          lines.push('• 满屋青烟以为你在炼丹？菜籽油 204℃、橄榄油 190℃就起烟，改中火稳温更脆。');
        } else if (Math.abs(st.crust[0] - st.crust[1]) >= 35) {
          lines.push('• 一面焦脆一面素颜，阴阳面牛排？别偏爱单面，每 30–45 秒勤翻才能两面同脆。');
        } else {
          lines.push('• 表皮白嫩得像水煮肉：下锅前厨房纸吸干水珠（或开风干肉），高火多封一会儿壳。');
        }
      } else if (k === '灰边') {
        var gTxt = report.grayMm.toFixed(1);
        if (st.flipCount <= 3) {
          lines.push('• 全程才翻 ' + st.flipCount + ' 次，外圈煎成 ' + gTxt + ' 毫米老橡胶：每 30–45 秒勤翻可削薄三成灰边。');
        } else {
          lines.push('• ' + gTxt + ' 毫米厚灰边抢戏太重：封壳后尽早转小火或离火降温推中心，别一路猛火硬顶。');
        }
      } else if (k === '融脂') {
        if (st.hasFatCapEdge && st.fatCapRendered < 35) {
          lines.push('• 西冷厚白边躺平摆烂，嚼着像白橡皮筋：开局先点「立边」竖煎 45–60 秒炼油润锅！');
        } else {
          lines.push('• 中心雪花还没化开就下刀，油润感打折：多翻面加勺淋热油，把暖意送进中层脂肪。');
        }
      } else if (k === '香气') {
        if (st.butterBurnScore > 10) {
          lines.push('• 高温下黄油秒变黑苦酱，主厨连夜辞职：务必等锅温跌破 145℃再放黄油！');
        } else if (st.aromaticBurnScore > 10) {
          lines.push('• 蒜瓣香草全被你煎成中药渣：锅温降到 145℃以下再投香料，迷迭香也别泡太久。');
        } else if (!st.grade.butter_basting_recommended && !st.butterAdded) {
          lines.push('• 高油花和牛自带奶香却被焦烟呛歪：选「无油干煎」稳住锅温，别让黑烟抢脂香。');
        } else if (!st.butterAdded) {
          lines.push('• 连块黄油都舍不得给，香气只能靠脑补：后段降温至 145℃以下投香料黄油勺淋。');
        } else {
          lines.push('• 勺淋敷衍两下就收工？在 120–145℃榛果温窗多连淋 20–30 秒，满锅坚果香才起飞。');
        }
      } else if (k === '汁水') {
        if (report.slicedEarly) {
          lines.push('• 刚出锅就急着下刀，案板喝的肉汁比你多：老实等「余温达峰」锁汁完成再切！');
        } else if (st.coatingOverheat) {
          lines.push('• 不粘锅都给你干破 225℃警戒线，涂层在求饶：改中火稳煎，或换铸铁与不锈钢锅。');
        } else {
          lines.push('• 外层过热把肉汁硬挤干了，啃着像柴火：控火勤翻面，下锅前开「风干肉」更锁汁。');
        }
      }
    }
    return lines;
  }

  function rewardAdReady() {
    var ids = (window.GAME && window.GAME.adUnitIds) || {};
    return !!(ids.powerup || ids.default);
  }

  function openChefReview() {
    playSfx('tap');
    if (!rewardAdReady()) chefReviewUnlocked = true; // 未开通广告时主厨建议直接展示
    chefReviewOpen = true;
  }

  function unlockChefAdvice() {
    playSfx('tap');
    window.GAME.watchRewardedAd('powerup', function () {
      chefReviewUnlocked = true;
      playSfx('chime');
    });
  }

  function drawChefReviewModal() {
    if (!resultReport || !sim) return;
    hitRegions.length = 0;
    ctx.fillStyle = 'rgba(42,30,74,0.44)';
    ctx.fillRect(0, 0, world.w, world.h);
    regHit('btn_review_scrim', 0, 0, world.w, world.h, function () {
      chefReviewOpen = false;
      playSfx('tap');
    });

    var radarR = 128;
    var radarH = radarR * 2 + 116;
    var wrapped = [];
    ctx.font = '600 22px ' + FONT_FAMILY;
    if (chefReviewUnlocked) {
      buildChefReviewLines(resultReport, sim.state).forEach(function (line, idx) {
        if (idx > 0) wrapped.push('');
        wrapped = wrapped.concat(wrapTextLines(ctx, line, 540));
      });
    }
    var adviceH = chefReviewUnlocked ? wrapped.length * 32 + 20 : 92;
    var cardW = 608;
    var cardH = 84 + radarH + adviceH + 112;
    var cx = 56;
    var cy = Math.round((world.h - cardH) * 0.5);

    ctx.save();
    ctx.shadowColor = 'rgba(42,30,74,0.22)';
    ctx.shadowBlur = 28;
    ctx.shadowOffsetY = 10;
    roundRectPath(ctx, cx, cy, cardW, cardH, 28);
    ctx.fillStyle = PAL.paper;
    ctx.fill();
    ctx.restore();
    regHit('card_review_body', cx, cy, cardW, cardH, function () {});

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = PAL.ink;
    ctx.font = '900 32px ' + FONT_FAMILY;
    ctx.fillText('详细复盘', cx + 32, cy + 46);

    drawHexRadarChart(360, cy + 84 + radarH * 0.5, radarR, resultReport.dims);

    var adviceY = cy + 84 + radarH;
    if (chefReviewUnlocked) {
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = PAL.inkSoft;
      ctx.font = '600 22px ' + FONT_FAMILY;
      for (var wi = 0; wi < wrapped.length; wi++) {
        if (wrapped[wi]) ctx.fillText(wrapped[wi], cx + 32, adviceY + 16 + wi * 32);
      }
    } else {
      drawKeycap('btn_review_unlock', cx + 32, adviceY + 4, cardW - 64, 68, '看广告，听主厨怎么改', {
        fill: PAL.sage,
        lip: PAL.sageLip,
        fontSize: 26,
        radius: 20,
        onTap: unlockChefAdvice
      });
    }

    drawKeycap('btn_review_ok', cx + 32, cy + cardH - 96, cardW - 64, 72, '知道了', {
      fill: PAL.accent,
      lip: PAL.accentLip,
      fontSize: 28,
      radius: 20,
      onTap: function () {
        chefReviewOpen = false;
        playSfx('tap');
      }
    });
  }

  function slowForNewStep() {
    var step = getTutorialSpec();
    var id = step ? step.id : null;
    if (id === tutorial.stepId) return;
    tutorial.stepId = id;
    if (step && step.gesture && pace.brake('notice')) autoBrakeHitThisStep = true;
  }

  function getTutorialSpec() {
    if (!tutorial.active) return null;

    if (phase === 'title') {
      if (titleView !== 'setup') return null;
      return {
        id: 'title_start',
        dot: 1,
        text: '选好牛排配置，点「开始」进入备料',
        bannerX: 34,
        bannerY: tutAnchors.titleBannerY || (safeTopY + 940),
        bannerW: 652,
        target: tutAnchors.btn_start || null,
        gesture: 'tap'
      };
    }

    if (phase !== 'playing') return null;

    if (subPhase === 'prep') {
      var byP = tutAnchors.prepBannerY || (safeTopY + 94);
      if (!overnightDryOn && prepWipedCount < 2) {
        return {
          id: 'prep_wipe',
          dot: 2,
          text: '点击或划动牛排，用厨房纸擦干水珠',
          bannerX: 52,
          bannerY: byP,
          bannerW: 616,
          target: tutAnchors.prep_steak || null,
          gesture: 'swipe_h'
        };
      }
      if (!thermalMirrorOn) {
        return {
          id: 'prep_mirror',
          dot: 3,
          text: '打开「热力镜」，煎时透视20层熟度',
          bannerX: 52,
          bannerY: byP,
          bannerW: 616,
          target: tutAnchors.sw_mirror || null,
          gesture: 'tap'
        };
      }
      return {
        id: 'prep_drop',
        dot: 3,
        text: '准备就绪，点「下锅」开始高温煎制',
        bannerX: 52,
        bannerY: byP,
        bannerW: 616,
        target: tutAnchors.btn_drop || null,
        gesture: 'tap'
      };
    }

    if (subPhase === 'sear' && sim) {
      // 这条路线在三种厚度、两种锅、四个部位上照做平均都有 90 分：
      // 中火煎出两面焦壳 → 关火降温 → 香料与黄油 → 小火一直淋到起锅
      var st = sim.state;
      var core = sim.getCoreTemp();
      var pullTarget = st.targetCoreC - (st.thicknessMm <= 20 ? 7.5 : (st.thicknessMm >= 40 ? 1 : 4));
      var byS = tutAnchors.searBannerY || (safeTopY + 100);

      if (core >= pullTarget) {
        return {
          id: 'sear_pull',
          dot: 6,
          text: '中心 ' + core.toFixed(0) + '℃，剩下的交给余温，点「起锅」',
          bannerX: 34,
          bannerY: byS,
          bannerW: 652,
          target: tutAnchors.btn_rest || null,
          gesture: 'tap'
        };
      }
      if (st.flipCount === 0 && st.crust[0] < 60) {
        return {
          id: 'sear_wait_first',
          dot: 4,
          text: '中火慢煎，底面上色前先别动',
          bannerX: 34,
          bannerY: byS,
          bannerW: 652,
          target: null,
          gesture: null
        };
      }
      if (st.flipCount === 0) {
        return {
          id: 'sear_flip',
          dot: 4,
          text: '底面好了，点「翻面」或上划牛排',
          bannerX: 34,
          bannerY: byS,
          bannerW: 652,
          target: tutAnchors.btn_flip || null,
          gesture: 'tap'
        };
      }
      if (!st.butterAdded && st.stovePowerW > 300) {
        if (st.crust[0] < 20) {
          return {
            id: 'sear_wait_crust',
            dot: 4,
            text: '等另一面也上色',
            bannerX: 34,
            bannerY: byS,
            bannerW: 652,
            target: null,
            gesture: null
          };
        }
        return {
          id: 'sear_heat_off',
          dot: 5,
          text: '两面都好了，旋钮滑到最左关火',
          bannerX: 34,
          bannerY: byS,
          bannerW: 652,
          target: tutAnchors.stove_knob || null,
          gesture: 'knob_left'
        };
      }
      if (!st.butterAdded && st.panTemp > 155) {
        return {
          id: 'sear_cool_wait',
          dot: 5,
          text: '锅温降到155℃，黄油才不会焦',
          bannerX: 34,
          bannerY: byS,
          bannerW: 652,
          target: tutAnchors.pan_temp || null,
          gesture: null
        };
      }
      if (!st.butterAdded && !st.aromaticsAdded) {
        if (herbsMenuOpen) {
          return {
            id: 'sear_pick_herb',
            dot: 5,
            text: '选蒜或香草下锅',
            bannerX: 34,
            bannerY: byS,
            bannerW: 652,
            target: tutAnchors.herbs_pop || null,
            gesture: 'tap'
          };
        }
        return {
          id: 'sear_open_herb',
          dot: 5,
          text: '锅温正好，点「香料」',
          bannerX: 34,
          bannerY: byS,
          bannerW: 652,
          target: tutAnchors.btn_aromatics || null,
          gesture: 'tap'
        };
      }
      if (!st.butterAdded) {
        return {
          id: 'sear_butter',
          dot: 5,
          text: '点「下黄油」',
          bannerX: 34,
          bannerY: byS,
          bannerW: 652,
          target: tutAnchors.btn_butter || null,
          gesture: 'tap'
        };
      }
      if (st.stovePowerW < 100 && st.panTemp < 138) {
        return {
          id: 'sear_relight_low',
          dot: 6,
          text: '锅偏凉了，旋钮右滑到「小火」',
          bannerX: 34,
          bannerY: byS,
          bannerW: 652,
          target: tutAnchors.stove_knob || null,
          gesture: 'knob_right'
        };
      }
      if (st.stovePowerW < 700 && st.panTemp < 115) {
        return {
          id: 'sear_relight_mid',
          dot: 6,
          text: '还不够热，旋钮右滑到「中火」',
          bannerX: 34,
          bannerY: byS,
          bannerW: 652,
          target: tutAnchors.stove_knob || null,
          gesture: 'knob_right'
        };
      }
      if (st.thicknessMm > 20 && st.searTime - st.lastFlipTime >= 45) {
        return {
          id: 'sear_turn',
          dot: 6,
          text: '肉厚，再翻一次面煎匀',
          bannerX: 34,
          bannerY: byS,
          bannerW: 652,
          target: tutAnchors.btn_flip || null,
          gesture: 'tap'
        };
      }
      return {
        id: 'sear_baste',
        dot: 6,
        text: '一直连点「淋油」，浇到起锅',
        bannerX: 34,
        bannerY: byS,
        bannerW: 652,
        target: tutAnchors.btn_butter || null,
        gesture: 'tap'
      };
    }

    if (subPhase === 'rest' && sim) {
      var stR = sim.state;
      var byR = tutAnchors.restBannerY || (safeTopY + 120);
      if (stR.restPeakReached) {
        return {
          id: 'rest_slice',
          dot: 7,
          text: '温度到顶，点「切开」看看里面',
          bannerX: 52,
          bannerY: byR,
          bannerW: 616,
          target: tutAnchors.btn_slice || null,
          gesture: 'tap'
        };
      }
      return {
        id: 'rest_wait',
        dot: 7,
        text: '余温还在往里走，到顶会叫你切',
        bannerX: 52,
        bannerY: byR,
        bannerW: 616,
        target: null,
        gesture: null
      };
    }

    if (subPhase === 'slice' && !sliced) {
      return {
        id: 'slice_cut',
        dot: 8,
        text: '沿虚线划一刀，或轻点牛排',
        bannerX: 52,
        bannerY: tutAnchors.sliceBannerY || (safeTopY + 100),
        bannerW: 616,
        target: null,
        gesture: 'slice_line'
      };
    }

    return null;
  }

  function drawTutorialOverlay() {
    var now = performance.now();

    // 首次完整完成新手引导后，在结算页显示极简鼠尾草绿提示卡
    if (!tutorial.active && tutorial.justFinished && (phase === 'won' || phase === 'lost')) {
      var tx = 34;
      var ty = safeTopY + 88;
      var tw = 652;
      var th = 68;
      roundRectPath(ctx, tx, ty, tw, th, 18);
      ctx.fillStyle = PAL.sage;
      ctx.fill();
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FFF4E3';
      ctx.font = 'bold 19px ' + FONT_FAMILY;
      ctx.fillText('学会了，接下来随你发挥', tx + 18, ty + 23);

      ctx.fillStyle = 'rgba(255,244,227,0.92)';
      ctx.font = '600 16px ' + FONT_FAMILY;
      ctx.fillText('换部位、换厚度、换锅，火候都不一样', tx + 18, ty + 47);

      roundRectPath(ctx, tx + tw - 92, ty + 17, 78, 34, 17);
      ctx.fillStyle = 'rgba(255,244,227,0.22)';
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.fillStyle = '#FFF4E3';
      ctx.font = 'bold 16px ' + FONT_FAMILY;
      ctx.fillText('知道了', tx + tw - 53, ty + 34.5);
      regHit('btn_tut_done_ok', tx + tw - 98, ty + 10, 90, 48, function () {
        tutorial.justFinished = false;
        playSfx('tap');
      });
      return;
    }

    var spec = getTutorialSpec();
    if (!spec) return;

    var pulse = (Math.sin(now * 0.0065) + 1) * 0.5;

    // 1. 非阻塞高亮呼吸脉冲框 + 手势引导动效
    if (spec.target) {
      var tgt = spec.target;
      var pad = 5 + pulse * 4;
      var rad = (tgt.r || 20) + 4;

      ctx.save();
      roundRectPath(ctx, tgt.x - pad, tgt.y - pad, tgt.w + pad * 2, tgt.h + pad * 2, rad + 3);
      ctx.strokeStyle = 'rgba(184,28,60,' + (0.20 + pulse * 0.24).toFixed(2) + ')';
      ctx.lineWidth = 6;
      ctx.stroke();

      roundRectPath(ctx, tgt.x - 3, tgt.y - 3, tgt.w + 6, tgt.h + 6, rad);
      ctx.strokeStyle = PAL.accent;
      ctx.lineWidth = 3.2;
      ctx.stroke();

      if (spec.gesture === 'tap') {
        var cx = tgt.x + tgt.w * 0.5;
        var tipY = tgt.y - 10 - Math.sin(now * 0.0075) * 6;
        ctx.fillStyle = PAL.accent;
        ctx.beginPath();
        ctx.moveTo(cx, tipY);
        ctx.lineTo(cx - 10, tipY - 14);
        ctx.lineTo(cx + 10, tipY - 14);
        ctx.closePath();
        ctx.fill();
      } else if (spec.gesture === 'swipe_h') {
        var swU = Math.sin(now * 0.0045);
        var sx = tgt.x + tgt.w * 0.5 + swU * 72;
        var sy = tgt.y + tgt.h * 0.5;
        ctx.strokeStyle = 'rgba(255,244,227,0.72)';
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(tgt.x + tgt.w * 0.5 - 72, sy);
        ctx.lineTo(tgt.x + tgt.w * 0.5 + 72, sy);
        ctx.stroke();
        ctx.fillStyle = PAL.accent;
        ctx.beginPath();
        ctx.arc(sx, sy, 12, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = '#FFF4E3';
        ctx.lineWidth = 3;
        ctx.stroke();
      } else if (spec.gesture === 'knob_left' || spec.gesture === 'knob_right') {
        var kcx = tgt.x + tgt.w * 0.5;
        var kcy = tgt.y + tgt.h * 0.5;
        var kR = tgt.w * 0.5 + 10;
        var kT = (now * 0.0018) % 1;
        var kAng = spec.gesture === 'knob_right' ? lerp(-2.05, -0.35, kT) : lerp(-0.35, -2.05, kT);
        ctx.strokeStyle = PAL.accent;
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(kcx, kcy, kR, -2.05, -0.35);
        ctx.stroke();
        var kx = kcx + Math.cos(kAng) * kR;
        var ky = kcy + Math.sin(kAng) * kR;
        ctx.fillStyle = PAL.accent;
        ctx.beginPath();
        ctx.arc(kx, ky, 9, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = '#FFF4E3';
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }
      ctx.restore();
    }

    if (spec.gesture === 'slice_line' && tutAnchors.slice_guide) {
      var gd = tutAnchors.slice_guide;
      var sT = (now * 0.0014) % 1;
      var gx = lerp(gd.x1, gd.x2, sT);
      var gy = lerp(gd.y1, gd.y2, sT);
      ctx.save();
      ctx.fillStyle = 'rgba(184,28,60,0.32)';
      ctx.beginPath();
      ctx.arc(gx, gy, 20, 0, TAU);
      ctx.fill();
      ctx.fillStyle = PAL.accent;
      ctx.beginPath();
      ctx.arc(gx, gy, 10, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = '#FFF4E3';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();
    }

    // 2. 顶部/空区极简悬浮引导条（哑光深炭灰胶囊 + 进度圆点 + 跳过）
    var bx = spec.bannerX;
    var by = spec.bannerY;
    var bw = spec.bannerW;
    var bh = 58;
    var skipW = 84;
    var skipH = 38;
    var skipX = bx + bw - skipW - 12;
    var skipY = by + (bh - skipH) * 0.5;

    ctx.save();
    ctx.shadowColor = 'rgba(42,30,74,0.18)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 5;
    roundRectPath(ctx, bx, by, bw, bh, 18);
    ctx.fillStyle = 'rgba(42,30,74,0.93)';
    ctx.fill();
    ctx.restore();

    // 左端赤陶橙脉冲指示点
    ctx.fillStyle = PAL.accent;
    ctx.beginPath();
    ctx.arc(bx + 24, by + 23, 5.2 + pulse * 1.4, 0, TAU);
    ctx.fill();

    // 纯中文引导文案（自动按宽度适配字号）
    var maxTextW = skipX - (bx + 44) - 10;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFF4E3';
    var fs = 20;
    ctx.font = 'bold ' + fs + 'px ' + FONT_FAMILY;
    if (ctx.measureText(spec.text).width > maxTextW) {
      fs = 18;
      ctx.font = 'bold ' + fs + 'px ' + FONT_FAMILY;
    }
    ctx.fillText(spec.text, bx + 42, by + 23);

    // 8 颗极简进度圆点
    for (var d = 1; d <= 8; d++) {
      var dx = bx + 46 + (d - 1) * 18;
      var dy = by + 46;
      ctx.fillStyle = d <= spec.dot ? PAL.accent : 'rgba(255,244,227,0.26)';
      ctx.beginPath();
      ctx.arc(dx, dy, d === spec.dot ? 4.0 : 3.0, 0, TAU);
      ctx.fill();
    }

    // 右侧「跳过」按钮（独立热区，扩大点击容错）
    roundRectPath(ctx, skipX, skipY, skipW, skipH, 16);
    ctx.fillStyle = 'rgba(255,244,227,0.14)';
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFE6CE';
    ctx.font = 'bold 19px ' + FONT_FAMILY;
    ctx.fillText('跳过', skipX + skipW * 0.5, skipY + skipH * 0.5 + 1);
    regHit('btn_tut_skip', skipX - 6, skipY - 6, skipW + 12, skipH + 12, skipTutorial);
  }

  function drawOverlays() {
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      var t = p.age / p.maxAge;
      var a = (1 - t) * (p.kind === 'smoke' ? 0.34 : (p.kind === 'bubble' ? 0.65 : 0.28));
      ctx.save();
      if (p.kind === 'smoke') {
        ctx.fillStyle = 'rgba(74,40,92,' + a.toFixed(2) + ')';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * (0.7 + t * 0.9), 0, TAU);
        ctx.fill();
      } else if (p.kind === 'bubble') {
        ctx.fillStyle = p.dark ? ('rgba(82,44,18,' + a.toFixed(2) + ')') : ('rgba(248,224,142,' + a.toFixed(2) + ')');
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, TAU);
        ctx.fill();
      } else {
        ctx.fillStyle = 'rgba(255,253,248,' + a.toFixed(2) + ')';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * (0.7 + t * 0.8), 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    }

    for (var j = popups.length - 1; j >= 0; j--) {
      var u = popups[j];
      var progress = u.age / u.maxAge;
      var alpha = progress < 0.15 ? (progress / 0.15) : (progress > 0.72 ? (1 - progress) / 0.28 : 1);
      ctx.save();
      ctx.globalAlpha = clamp(alpha, 0, 1);
      ctx.font = 'bold 20px ' + FONT_FAMILY;
      var tw = Math.ceil(ctx.measureText(u.text).width) + 34;
      var th = 38;
      roundRectPath(ctx, u.x - tw * 0.5, u.y - th * 0.5, tw, th, 19);
      ctx.fillStyle = 'rgba(255,244,227,0.95)';
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = u.color;
      ctx.fillText(u.text, u.x, u.y + 1);
      ctx.restore();
    }
  }

  /* =========================================================================
   * 12. 指针/触控交互（燃气旋钮旋转拖拽 + 牛排夹滑动翻面 + 逆纹牛排刀拖拽）
   * ========================================================================= */
  function toWorld(clientX, clientY) {
    var rect = canvas.getBoundingClientRect();
    return {
      x: (clientX - rect.left - ox) / fitScale,
      y: (clientY - rect.top - oy) / fitScale
    };
  }

  function hitTest(pt) {
    for (var i = hitRegions.length - 1; i >= 0; i--) {
      var h = hitRegions[i];
      if (pt.x >= h.x && pt.x <= h.x + h.w && pt.y >= h.y && pt.y <= h.y + h.h) {
        return h;
      }
    }
    return null;
  }

  function applyKnobDrag(pt, dx) {
    if (knobDragKind === 'slide') {
      // 按住旋钮本体左右双向滑动：向左调小，向右调大
      var nextDeg = clamp(knobDragStartDeg + dx * 1.65, KNOB_MIN_DEG, KNOB_MAX_DEG);
      setKnobPowerW(angleToPowerW(nextDeg), false);
    } else {
      // 在外圈顺时针/逆时针圆周拖拽，防止底部 ±180° 处突跳
      var deg = Math.atan2(pt.y - knobCenter.y, pt.x - knobCenter.x) * 180 / Math.PI + 90;
      if (deg > 180) deg -= 360;
      if (deg < -180) deg += 360;
      var clamped = clamp(deg, KNOB_MIN_DEG, KNOB_MAX_DEG);
      if (Math.abs(clamped - knobTargetDeg) < 160) {
        setKnobPowerW(angleToPowerW(clamped), false);
      }
    }
  }

  function snapKnobToDetentIfClose() {
    if (!sim) return;
    var stepDeg = (KNOB_MAX_DEG - KNOB_MIN_DEG) / 4;
    for (var i = 0; i < 5; i++) {
      var d = KNOB_MIN_DEG + i * stepDeg;
      if (Math.abs(knobTargetDeg - d) <= 9.5) {
        setKnobPowerW(SI.STOVE_POWERS_W[i], true);
        return;
      }
    }
  }

  var pointerDownActive = false;
  function onPointerDown(e) {
    ensureAudio();
    pointerDownActive = true;
    var pt = toWorld(e.clientX, e.clientY);
    dragStart = { x: pt.x, y: pt.y, moved: false };
    dragMode = null;

    var hit = hitTest(pt);
    pressedId = hit ? hit.id : null;

    if (herbsMenuOpen && (!hit || (hit.id.indexOf('herb_') !== 0 && hit.id !== 'btn_aromatics'))) {
      herbsMenuOpen = false;
    }

    if (hit && hit.id === 'btn_speed') {
      speedBtnDownAt = performance.now();
      speedBtnHolding = true;
      speedBtnUsedHold = false;
      return;
    }

    if (phase === 'title' && titleView === 'guide' && pt.y >= guideViewport.y) {
      dragMode = 'guide_scroll';
      guideScrollStart = guideScrollY;
      return;
    }

    if (phase === 'playing') {
      if (subPhase === 'prep' && hit && hit.id === 'prep_steak') {
        dragMode = 'prep_wipe';
      } else if (subPhase === 'sear' && hit && hit.id === 'stove_knob') {
        dragMode = 'knob';
        var distK = Math.hypot(pt.x - knobCenter.x, pt.y - knobCenter.y);
        knobDragKind = distK <= knobCenter.r + 4 ? 'slide' : 'ring';
        knobDragStartDeg = knobTargetDeg;
      } else if (subPhase === 'sear' && !firstOrder && hit && hit.id === 'sear_steak') {
        dragMode = 'steak_sear';
      } else if (subPhase === 'slice' && !sliced && !knifeState.autoAnim && (!hit || hit.id === 'slice_zone')) {
        dragMode = 'slice';
        sliceTrail = [{ x: pt.x, y: pt.y }];
        knifeState.active = true;
        knifeState.x = pt.x;
        knifeState.y = pt.y;
        knifeState.angle = getSliceGuideCoords().ang;
      }
    }
  }

  function onPointerMove(e) {
    if (!pointerDownActive) return;
    var pt = toWorld(e.clientX, e.clientY);
    var dx = pt.x - dragStart.x;
    var dy = pt.y - dragStart.y;
    var moveThreshold = dragMode ? 12 : 24;
    if (Math.hypot(dx, dy) > moveThreshold) dragStart.moved = true;

    if (dragMode === 'guide_scroll') {
      if (dragStart.moved) pressedId = null;
      guideScrollY = clamp(guideScrollStart - dy, 0, guideMaxScroll);
      return;
    }

    if (dragMode === 'knob' && sim) {
      if (dragStart.moved) {
        pressedId = null;
        applyKnobDrag(pt, dx);
      }
      return;
    }

    if (dragMode === 'prep_wipe' && dragStart.moved) {
      if (wipeAnim <= 0.1) wipeSteakPrep();
      return;
    }

    if (dragMode === 'steak_sear' && sim) {
      if (!tongsFlip.active && (dy < -42 || (!sim.state.butterAdded && Math.hypot(dx, dy) > 48))) {
        startTongsFlip(dx, dy);
        dragMode = null;
        return;
      }
      if (sim.state.butterAdded && Math.abs(dx) > 22) {
        sim.triggerBaste(0.6 * getActiveTimeScale());
        basteSpoon.active = true;
        basteSpoon.timer = 0.5;
        dragStart.x = pt.x;
      }
      return;
    }

    if (dragMode === 'slice' && !sliced) {
      var prev = sliceTrail[sliceTrail.length - 1] || pt;
      var moveAng = Math.atan2(pt.y - prev.y, pt.x - prev.x);
      if (Math.hypot(pt.x - prev.x, pt.y - prev.y) > 4) {
        knifeState.angle = moveAng;
      }
      knifeState.x = pt.x;
      knifeState.y = pt.y;
      sliceTrail.push({ x: pt.x, y: pt.y });
      if (sliceTrail.length > 28) sliceTrail.shift();
      if (Math.hypot(dx, dy) > 135) {
        completeSlice();
        dragMode = null;
      }
    }
  }

  function onPointerUp(e) {
    if (!pointerDownActive) return;
    pointerDownActive = false;
    var pt = toWorld(e.clientX, e.clientY);

    if (speedBtnHolding) {
      speedBtnHolding = false;
      if (speedBtnUsedHold) pace.press(false);
      else {
        pace.toggle();
        playSfx('switch');
      }
      speedBtnUsedHold = false;
      pressedId = null;
      dragMode = null;
      return;
    }

    if (dragMode === 'knob' && dragStart.moved) {
      snapKnobToDetentIfClose();
    }

    if (dragMode === 'slice' && !sliced && !knifeState.autoAnim) {
      knifeState.active = false;
    }

    if (!dragStart.moved) {
      var hit = hitTest(pt);
      if (hit && hit.id === pressedId && typeof hit.onTap === 'function') {
        hit.onTap(pt);
      }
    }

    pressedId = null;
    dragMode = null;
  }

  canvas.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', onPointerUp);
  window.addEventListener('wheel', function (e) {
    if (phase === 'title' && titleView === 'guide') {
      guideScrollY = clamp(guideScrollY + e.deltaY * 0.65, 0, guideMaxScroll);
    }
  }, { passive: true });
  window.addEventListener('keydown', function (e) {
    if (e.code === 'Space' || e.code === 'Enter') {
      if (firstOrder && subPhase === 'sear') doFirstOrderAction();
      else if (phase === 'title' || phase === 'won' || phase === 'lost') startPrep();
      else if (phase === 'playing' && subPhase === 'prep') startSear();
      else if (phase === 'playing' && subPhase === 'sear') startTongsFlip(0, -1);
      else if (phase === 'playing' && subPhase === 'slice') triggerAutoKnifeSlice();
    }
  });

  /* =========================================================================
   * 13. 主循环（严格固定步长 dt = 0.1s 累加器）
   * ========================================================================= */
  var lastFrameMs = performance.now();
  var fpsAccum = 0;
  var fpsFrames = 0;

  function frame(now) {
    var dt = clamp((now - lastFrameMs) / 1000, 0.001, 0.05);
    lastFrameMs = now;

    fpsAccum += dt;
    fpsFrames++;
    if (fpsAccum >= 0.4) {
      fps = Math.round(fpsFrames / fpsAccum);
      fpsAccum = 0;
      fpsFrames = 0;
    }

    var activeScaleNow = getActiveTimeScale();
    if (phase === 'playing' && sim && (subPhase === 'sear' || subPhase === 'rest')) {
      physAccum += dt * activeScaleNow;
      var subSteps = 0;
      var maxSteps = 60;
      while (physAccum >= FIXED_SIM_DT && subSteps < maxSteps) {
        autoBrakeHitThisStep = false;
        stepSimOnce();
        physAccum -= FIXED_SIM_DT;
        subSteps++;
        if (autoBrakeHitThisStep) {
          physAccum = 0;
          break;
        }
      }

      if (subPhase === 'sear') AudioManager.updateCookAudio(sim.state);
      else AudioManager.silenceCookLoops();
      particleTimer += dt;
      if (particleTimer >= 0.11) {
        particleTimer = 0;
        emitParticles();
      }
    } else {
      AudioManager.silenceCookLoops();
    }

    AudioManager.update(dt, {
      phase: phase,
      subPhase: subPhase,
      sim: sim,
      activeScale: activeScaleNow
    });
    updateVisuals(dt);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = PAL.bg;
    ctx.fillRect(0, 0, canvas.width / dpr, canvas.height / dpr);

    ctx.save();
    ctx.translate(ox, oy);
    ctx.scale(fitScale, fitScale);

    hitRegions.length = 0;
    tutAnchors = {};
    if (paperTexCache) ctx.drawImage(paperTexCache, 0, 0, world.w, world.h);

    var alpha = clamp(physAccum / FIXED_SIM_DT, 0, 1);
    if (phase === 'title') {
      drawTitleScreen();
    } else if (phase === 'playing') {
      if (subPhase === 'prep') drawPrepScreen();
      else if (subPhase === 'sear') drawSearScreen(alpha);
      else if (subPhase === 'rest') drawRestScreen(alpha);
      else if (subPhase === 'slice') drawSliceScreen();
    } else {
      drawResultScreen();
    }

    drawTutorialOverlay();
    if (chefReviewOpen) drawChefReviewModal();
    drawOverlays();
    ctx.restore();
    requestAnimationFrame(frame);
  }

  /* =========================================================================
   * 14. 缩略图导出与无头托管状态机 window.__autoplay
   * ========================================================================= */
  function renderSlots(size) {
    var out = {};
    var keys = ['hero', 'enemy', 'pickup'];
    for (var i = 0; i < keys.length; i++) {
      var cv = document.createElement('canvas');
      cv.width = size;
      cv.height = size;
      var g = cv.getContext('2d');
      g.clearRect(0, 0, size, size);
      g.save();
      g.scale(size / 256, size / 256);
      if (keys[i] === 'hero') {
        drawSteakArt(g, 128, 126, 92, 60, { cutId: 'ribeye', imfPct: 16, crust: 66, thickMm: 30, butterGloss: true });
      } else if (keys[i] === 'enemy') {
        drawSkilletArt(g, 114, 118, 86, 'cast_iron', { stovePowerW: 1500, hasOil: true, noHob: true });
      } else {
        drawIndependentAromatics(g, 128, 134, { garlic: true, thyme: true, rosemary: true }, 1.45, false);
      }
      g.restore();
      try { out[keys[i]] = cv.toDataURL('image/png'); } catch (_e) { /* ignore */ }
    }
    return out;
  }

  function emitPhase() {
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ source: 'dsh-game-studio', type: 'phase', phase: phase, score: score }, '*');
      }
    } catch (_e) { /* ignore */ }
  }

  var autoTicks = 0;
  function autoplayStep() {
    autoTicks++;
    chefReviewOpen = false;
    if (firstOrder) {
      goHome();
      return;
    }
    if (tutorial.active || tutorial.justFinished) {
      tutorial.active = false;
      tutorial.justFinished = false;
    }
    if (phase === 'title') {
      cutIdx = 3;   // 板腱（展示中筋解剖轮廓）
      gradeIdx = 2; // 澳洲M9级（展示霜降网纹）
      thickIdx = 0; // 20毫米
      panIdx = 2;   // 不锈钢锅
      oilIdx = 0;   // 菜籽油
      startPrep();
      return;
    }
    if (phase !== 'playing') return;

    if (subPhase === 'prep') {
      if (autoTicks <= 2) {
        cutIdx = 3;
        gradeIdx = 2;
        thickIdx = 0;
        panIdx = 2;
        oilIdx = 0;
      }
      if (!thermalMirrorOn) { thermalMirrorOn = true; return; }
      if (!overnightDryOn) { overnightDryOn = true; return; }
      if (autoTicks >= 4) startSear();
      return;
    }

    if (subPhase === 'sear' && sim) {
      var st = sim.state;
      var core = sim.getCoreTemp();
      var avgCrust = (st.crust[0] + st.crust[1]) * 0.5;
      var idealCore = st.targetCoreC;

      if (pace.scale() <= 1) pace.toggle();

      if (st.searTime - st.lastFlipTime >= 16.0 && !tongsFlip.active) {
        startTongsFlip(0, -1);
      }

      if (avgCrust < 68) {
        setKnobPowerW(st.panTemp > 202 ? 700 : 1850, true);
      } else {
        setKnobPowerW(st.panTemp > 142 ? 0 : (st.panTemp < 130 ? 850 : 250), true);
        if (!st.aromatics.garlic && st.panTemp <= 165) {
          sim.setAromatic('garlic', true);
          assignAromaticDrop('garlic');
          sim.setAromatic('thyme', true);
          assignAromaticDrop('thyme');
        }
        if (!st.butterAdded && st.panTemp <= 145) doButterAction();
        if (st.butterAdded && st.panTemp <= 150) {
          sim.triggerBaste(0.95);
          basteSpoon.active = true;
          basteSpoon.timer = 0.6;
        }
      }

      if (core >= idealCore - 8.2) {
        startRestPhase();
      }
      return;
    }

    if (subPhase === 'rest' && sim) {
      if (!sim.state.restPeakReached) {
        if (pace.scale() <= 1) pace.toggle();
      } else {
        enterSlicePhase();
      }
      return;
    }

    if (subPhase === 'slice' && !sliced && !knifeState.autoAnim) {
      triggerAutoKnifeSlice();
    }
  }

  window.__gameState = function () {
    return {
      phase: phase,
      titleView: phase === 'title' ? titleView : null,
      subPhase: subPhase,
      score: score,
      hearts: hearts,
      fps: fps,
      muted: AudioManager.isMuted(),
      bgmVol: Number(AudioManager.getBgmVol().toFixed(2)),
      timeScale: getActiveTimeScale(),
      stovePowerW: sim ? Math.round(sim.state.stovePowerW) : 0,
      panTemp: sim ? Math.round(sim.state.panTemp) : 22,
      coreTemp: sim ? Number(sim.getCoreTemp().toFixed(1)) : 18,
      grayBandMm: sim ? Number(sim.getGrayBandMm().toFixed(1)) : 0,
      posture: sim ? sim.state.posture : 'flat',
      fatCapRendered: sim ? Number(sim.state.fatCapRendered.toFixed(1)) : 0,
      renderedTallow: sim ? Number(sim.state.renderedTallow.toFixed(2)) : 0,
      restPeakReached: sim ? sim.state.restPeakReached : false,
      sliced: sliced,
      sliceProgress: Number(sliceProgress.toFixed(3)),
      tutorialActive: tutorial.active,
      tutorialStep: tutorial.active && getTutorialSpec() ? getTutorialSpec().id : null,
      hero: { x: 360, y: 540 },
      pickups: [{ x: 360, y: 540 }],
      enemies: [],
      world: { w: world.w, h: world.h },
      safeTopY: safeTopY,
      safeBottomY: safeBottomY,
      usableH: usableH
    };
  };

  window.__autoplay = function () {
    autoplayStep();
  };

  window.__wxSharePayload = function () {
    if ((phase === 'won' || phase === 'lost') && resultReport) {
      return {
        title: '我在《' + TITLE + '》煎出了 ' + resultReport.total + ' 分（' + resultReport.doneness.name_zh + '），你能拿高分吗？'
      };
    }
    return {
      title: '快来玩《' + TITLE + '》，精准控火煎出完美牛排！'
    };
  };

  window.__renderSlots = renderSlots;

  try {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ source: 'dsh-game-studio', type: 'renders', renders: renderSlots(256) }, '*');
    }
  } catch (_e) { /* ignore */ }

  // 新玩家打开即进第一单；玩过第一单或旧版教程的直接到首页
  if (readFlag(FIRST_ORDER_KEY) || readFlag(TUT_STORAGE_KEY)) emitPhase();
  else startFirstOrder();
  requestAnimationFrame(frame);
})();

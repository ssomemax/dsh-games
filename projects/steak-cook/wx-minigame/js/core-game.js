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
      var targetCore = state.cut.recommended_core_temp_c.ideal;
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

  /* __EMBED_BGM_START__ */
  var EMBEDDED_BGM_DATA_URL = 'data:audio/mpeg;base64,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EoCAwLA1G4NPsBo6RHBMi5x+lxFLO2z0AApsOEfrBMj8rc3ElQnlZiShVpCBKcUjSKT2jwSkiICZ95KLWHZ0qDQs8q4KFp6mHSkSXJDH4/wNrgiwcIdwDkzzVezWrXDeN1pe5rInnL6G7AMDTwx8rLHv3bP/fX++v+stI+zyP+iUrxMBy9KtrJCyznh4YHiFE7YJF22wAhz/+3JkoAASLhpSYwxB3DEB2c0bCQUJLGk3p7BNIMOGpPDMJBDyxSXmlBeDYoK7or//zpjKwKLISIeiMAUaIbFToposUGXjBhGFEBGdGRBGhMUUYW1Rn4SBWLB+JpJKxTSJ0ic4X3Syw/rWKwUMDCgg4ZM/4MiosHjQqKCwe///xaQV0gRfzgMYuI3iAigqHcDKZDSHaxx6IkOdoJpoq//qv/K6VUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7cGSyjHG4EsUbDyjwJsHoUGEmMkmwcpgMMHCAjATTlPewEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=';
  /* __EMBED_BGM_END__ */

  var KB = EMBEDDED_KB;
  var SI = SteakSIPhysics;
  var TITLE = '你会煎牛排吗';
  var TAU = Math.PI * 2;
  var FIXED_SIM_DT = SI.FIXED_DT; // 0.1 s (10 Hz)
  var SEAR_FAST_SCALE = 4;
  var REST_FAST_SCALE = 15;

  /* =========================================================================
   * 1. 方案 D（现代极简触觉风）色板与字体
   * ========================================================================= */
  var PAL = {
    bg: '#F6F4EF',         // 温润哑光米白/陶土白
    zone: '#ECE8DF',       // 极淡暖灰无边框功能区
    zoneDeep: '#E2DDD3',   // 雷达网格线/旋钮刻度
    zoneLip: '#D3CCC0',    // 浅灰实体键底影
    ink: '#2B2A29',        // 深炭灰主文
    inkSoft: '#524F4A',    // 中炭灰
    inkMuted: '#7A7772',   // 暖石灰副文
    accent: '#C85A32',     // 哑光赤陶橙核心主键
    accentLip: '#993E1E',  // 4px 硬底阴影
    sage: '#5B7357',       // 哑光鼠尾草绿
    sageLip: '#3F523C',
    butter: '#D8A23E',     // 哑光暖黄油色
    butterLip: '#A67824',
    stamp: '#B83B2A',      // 哑光朱红印章
    paper: '#FCFBF7',      // 厨房纸暖白
    rack: '#B9B1A5',       // 醒肉网架
    wood: '#7B4F32',       // 牛排刀胡桃木柄
    woodDark: '#5A361F',
    steel: '#CFCBC4',      // 不锈钢夹/刀刃
    steelHi: '#F3F1EC'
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

  function buildPaperTexture() {
    var off = document.createElement('canvas');
    off.width = 720;
    off.height = 1720;
    var g = off.getContext('2d');
    g.fillStyle = PAL.bg;
    g.fillRect(0, 0, off.width, off.height);
    for (var i = 0; i < 2400; i++) {
      var x = seededRand(i * 3 + 1) * off.width;
      var y = seededRand(i * 3 + 2) * off.height;
      var r = 0.6 + seededRand(i * 3 + 3) * 1.1;
      g.fillStyle = i % 2 === 0 ? 'rgba(130,118,98,0.028)' : 'rgba(255,255,255,0.045)';
      g.fillRect(x, y, r, r);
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
  var manualFastMode = false;
  var holdFastActive = false;
  var autoBrakeHitThisStep = false;
  var nearPullNotified = false;
  var restTargetSec = 300;

  // 新手引导状态机（首次进入自动开启，支持随时跳过与首页重看）
  var TUT_STORAGE_KEY = 'steak_perfect_mr_tut_v1';
  function readTutDone() {
    try {
      if (isWechat && typeof wx.getStorageSync === 'function') {
        return wx.getStorageSync(TUT_STORAGE_KEY) === '1';
      }
      if (typeof window !== 'undefined' && window.localStorage) {
        return window.localStorage.getItem(TUT_STORAGE_KEY) === '1';
      }
    } catch (_e) { /* ignore */ }
    return false;
  }
  function writeTutDone(done) {
    try {
      var val = done ? '1' : '';
      if (isWechat && typeof wx.setStorageSync === 'function') {
        wx.setStorageSync(TUT_STORAGE_KEY, val);
      } else if (typeof window !== 'undefined' && window.localStorage) {
        if (done) window.localStorage.setItem(TUT_STORAGE_KEY, '1');
        else window.localStorage.removeItem(TUT_STORAGE_KEY);
      }
    } catch (_e) { /* ignore */ }
  }
  var initialTutDone = readTutDone();
  var tutorial = {
    active: false,
    done: initialTutDone,
    usedSearFast: false,
    bastedOnce: false,
    basteSimSec: 0,
    usedRestFast: false,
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
    var fastOn = manualFastMode || holdFastActive;
    if (!fastOn) return 1;
    if (subPhase === 'sear') return SEAR_FAST_SCALE;
    if (subPhase === 'rest') return REST_FAST_SCALE;
    return 1;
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

  function triggerAutoBrake(popupText, color) {
    if (!manualFastMode && !holdFastActive) return;
    manualFastMode = false;
    holdFastActive = false;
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
  function startTutorial(resetToHome) {
    ensureAudio();
    playSfx('tap');
    tutorial.active = true;
    tutorial.usedSearFast = false;
    tutorial.bastedOnce = false;
    tutorial.basteSimSec = 0;
    tutorial.usedRestFast = false;
    tutorial.justFinished = false;
    if (resetToHome) {
      if (phase !== 'title') goHome();
      titleView = 'setup';
    }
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
    tutorial.done = true;
    writeTutDone(true);
    spawnPopup('已跳过引导', 360, safeTopY + 130, PAL.inkSoft);
  }

  function completeTutorial() {
    if (!tutorial.active) return;
    tutorial.active = false;
    tutorial.done = true;
    tutorial.justFinished = true;
    writeTutDone(true);
  }

  function startPrep() {
    ensureAudio();
    playSfx('tap');
    phase = 'playing';
    subPhase = 'prep';
    chefReviewOpen = false;
    chefReviewUnlocked = false;
    tutorial.justFinished = false;
    prepWipedCount = 0;
    wipeAnim = 0;
    manualFastMode = false;
    holdFastActive = false;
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
    manualFastMode = false;
    holdFastActive = false;
    tutorial.usedSearFast = false;
    tutorial.bastedOnce = false;
    tutorial.basteSimSec = 0;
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
    var initLvl = panData.id === 'non_stick' ? 2 : 3;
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
      sim.triggerBaste(0.95);
      basteSpoon.active = true;
      basteSpoon.timer = 0.85;
      tutorial.bastedOnce = true;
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
    manualFastMode = false;
    holdFastActive = false;
    tutorial.usedRestFast = false;
    physAccum = 0;
    particles = [];
    popups = [];
  }

  function enterSlicePhase() {
    if (!sim || subPhase !== 'rest') return;
    ensureAudio();
    playSfx('tap');
    subPhase = 'slice';
    manualFastMode = false;
    holdFastActive = false;
    sliced = false;
    sliceProgress = 0;
    sliceTrail = [];
    knifeState = { active: false, x: 360, y: 520, angle: -0.35, autoAnim: false, autoT: 0 };
    popups = [];
  }

  // 三段式弹性舞台布局计算（煎制 / 醒肉 / 切开共用单一数据源，同步绘制、粒子、弹窗与触控坐标）
  function getSearStageLayout() {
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
    var panCx = thermalMirrorOn ? 278 : 324;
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
    // 肌纤维走向约 +22°，因此最佳「逆纹」下刀线垂直于纤维（约 -68° 斜切）
    var cutAng = -1.16;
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
    AudioManager.playResultStinger(resultReport ? resultReport.stamp : 'B');
    emitPhase();
  }

  function resetRoundVisualState() {
    silenceCookLoops();
    phase = 'title';
    subPhase = 'prep';
    chefReviewOpen = false;
    chefReviewUnlocked = false;
    tutorial.justFinished = false;
    sliced = false;
    sliceProgress = 0;
    manualFastMode = false;
    holdFastActive = false;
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
    var stPre = sim.state;
    var wasBasting = subPhase === 'sear' && stPre.butterAdded && stPre.bastingActiveTimer > 0 && stPre.posture !== 'edge';
    var ev = sim.step();
    var st = sim.state;
    if (wasBasting) tutorial.basteSimSec += SI.FIXED_DT;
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

      var pullEst = st.cut.recommended_core_temp_c.ideal - 5.2;
      if (!nearPullNotified && sim.getCoreTemp() >= pullEst - 3.0) {
        nearPullNotified = true;
        spawnPopup('临近起锅', anchorX, anchorY - 16, PAL.accent);
        triggerAutoBrake('临近起锅', PAL.accent);
      }
    } else if (subPhase === 'rest') {
      if (ev.restPeakReached) {
        spawnPopup('余温达峰', 360, getRestStageLayout().steakCy - 64, PAL.accent);
        triggerAutoBrake('余温达峰', PAL.accent);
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
      }
      if (!tongsFlip.landed && tongsFlip.progress >= 0.74) {
        tongsFlip.landed = true;
        panShake = 1.0;
        playSfx('flip');
        playSfx('sizzleBurst');
        triggerHaptic();
        var burstLay = getSearStageLayout();
        emitBurstAtPan(burstLay.panCx, burstLay.panCy + 6);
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
      holdFastActive = true;
      speedBtnUsedHold = true;
      if (subPhase === 'sear') tutorial.usedSearFast = true;
      else if (subPhase === 'rest') tutorial.usedRestFast = true;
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
    var textCol = opts.textCol || '#FCFBF7';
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
    var w = label.length > 8 ? 178 : 162;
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
      ctx.strokeStyle = 'rgba(252,251,247,' + a.toFixed(2) + ')';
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
    ctx.fillStyle = '#FCFBF7';
    ctx.font = 'bold 16px ' + FONT_FAMILY;
    ctx.fillText(label, x + 46, y + h * 0.5 + 0.5);
  }

  /* =========================================================================
   * 10. 部位解剖轮廓 + 分级霜降雪花纹 + 动态独立三香料 + 牛排夹 + 逆纹刀 + 纯图标燃气旋钮
   * ========================================================================= */
  // 单一数据源：直接调用 SI 引擎基于知识库 color_hex 与不可逆最高峰值温映射颜色
  function donenessColor(peakTempC) {
    return SI.donenessColorFromPeakTemp(KB, peakTempC);
  }

  // 四种部位独立程序化解剖轮廓（全局复用：选材、备料、煎制、切开）
  function traceAnatomicalCut(g, cutId, rx, ry) {
    g.beginPath();
    if (cutId === 'filet_mignon') {
      // 菲力：饱满紧凑的圆饼轮廓
      var r = Math.min(rx * 0.80, ry * 0.96);
      g.moveTo(-r * 0.96, -r * 0.16);
      g.bezierCurveTo(-r * 0.98, -r * 0.86, -r * 0.30, -r * 1.04, r * 0.24, -r * 0.96);
      g.bezierCurveTo(r * 0.92, -r * 0.84, r * 1.06, -r * 0.20, r * 0.94, r * 0.36);
      g.bezierCurveTo(r * 0.80, r * 0.96, r * 0.08, r * 1.04, -r * 0.44, r * 0.90);
      g.bezierCurveTo(-r * 0.94, r * 0.74, -r * 1.02, r * 0.28, -r * 0.96, -r * 0.16);
    } else if (cutId === 'ribeye') {
      // 眼肉：宽椭圆轮廓，上缘略饱满呈现老饕上盖肉外弧
      g.moveTo(-rx * 0.92, -ry * 0.24);
      g.bezierCurveTo(-rx * 0.76, -ry * 0.96, rx * 0.14, -ry * 1.06, rx * 0.78, -ry * 0.66);
      g.bezierCurveTo(rx * 1.08, -ry * 0.30, rx * 1.04, ry * 0.56, rx * 0.48, ry * 0.86);
      g.bezierCurveTo(-rx * 0.04, ry * 1.02, -rx * 0.66, ry * 0.92, -rx * 0.92, ry * 0.46);
      g.bezierCurveTo(-rx * 1.08, ry * 0.14, -rx * 1.04, -ry * 0.04, -rx * 0.92, -ry * 0.24);
    } else if (cutId === 'striploin') {
      // 西冷：微方正的长条轮廓，上缘略平直供厚实脂肪帽贴附
      g.moveTo(-rx * 0.96, -ry * 0.58);
      g.bezierCurveTo(-rx * 0.40, -ry * 0.84, rx * 0.42, -ry * 0.86, rx * 0.94, -ry * 0.56);
      g.bezierCurveTo(rx * 1.08, -ry * 0.24, rx * 1.06, ry * 0.46, rx * 0.76, ry * 0.72);
      g.bezierCurveTo(rx * 0.26, ry * 0.92, -rx * 0.46, ry * 0.88, -rx * 0.88, ry * 0.64);
      g.bezierCurveTo(-rx * 1.08, ry * 0.40, -rx * 1.08, -ry * 0.26, -rx * 0.96, -ry * 0.58);
    } else {
      // 板腱：修长带自然羽叶感的扁平轮廓
      g.moveTo(-rx * 1.06, -ry * 0.04);
      g.bezierCurveTo(-rx * 0.78, -ry * 0.72, -rx * 0.04, -ry * 0.84, rx * 0.62, -ry * 0.54);
      g.bezierCurveTo(rx * 0.96, -ry * 0.36, rx * 1.12, -ry * 0.08, rx * 1.04, ry * 0.12);
      g.bezierCurveTo(rx * 0.82, ry * 0.68, rx * 0.08, ry * 0.84, -rx * 0.58, ry * 0.58);
      g.bezierCurveTo(-rx * 0.94, ry * 0.42, -rx * 1.14, ry * 0.22, -rx * 1.06, -ry * 0.04);
    }
    g.closePath();
  }

  // 根据当前分级 imf_pct 生成固定种子的真实霜降雪花纹（严禁闪烁）
  function drawGradeMarbling(g, cutId, rx, ry, imfPct, crustVal) {
    // 澳洲M3级 (~6%) 稀疏几道细纹；M6 (~16%) 均匀大理石纹；M9 (~29.5%) 致密霜降网纹
    var crustFade = clamp(1.0 - crustVal * 0.0078, 0.14, 1.0);
    var seedBase = cutId === 'filet_mignon' ? 101 : (cutId === 'ribeye' ? 202 : (cutId === 'striploin' ? 303 : 404));
    var fatCol = crustVal > 45 ? [228, 194, 146] : [249, 239, 224];

    // 菲力本身极瘦，纹理克制减半；M9 仍呈现细密霜降感
    var cutFactor = cutId === 'filet_mignon' ? 0.52 : (cutId === 'flat_iron' ? 1.05 : 1.0);
    var veinCount;
    if (imfPct < 10) veinCount = Math.round(7 * cutFactor);
    else if (imfPct < 22) veinCount = Math.round(22 * cutFactor);
    else veinCount = Math.round(48 * cutFactor);

    g.lineCap = 'round';
    for (var i = 0; i < veinCount; i++) {
      var s = seedBase + i * 19;
      var sx, sy, len, ang;
      if (cutId === 'flat_iron') {
        // 板腱：沿中筋两侧对称分布细腻羽毛状雪花
        var side = i % 2 === 0 ? -1 : 1;
        sx = (seededRand(s + 1) - 0.5) * rx * 1.68;
        sy = side * (8 + seededRand(s + 2) * ry * 0.52);
        len = (16 + seededRand(s + 3) * 26) * (imfPct >= 22 ? 1.15 : 0.95);
        ang = side * (0.48 + (seededRand(s + 4) - 0.5) * 0.35);
      } else if (cutId === 'striploin') {
        // 西冷：略带平行纤维感的细碎分支雪花
        sx = (seededRand(s + 1) - 0.5) * rx * 1.55;
        sy = -ry * 0.32 + seededRand(s + 2) * ry * 1.02;
        len = 14 + seededRand(s + 3) * 28;
        ang = 0.25 + (seededRand(s + 4) - 0.5) * 0.65;
      } else if (cutId === 'ribeye') {
        // 眼肉：从脂肪眼向外辐射分支状油花
        var rAng = seededRand(s + 1) * TAU;
        var rDist = 0.16 + seededRand(s + 2) * 0.72;
        sx = Math.cos(rAng) * rx * rDist;
        sy = Math.sin(rAng) * ry * rDist;
        len = 15 + seededRand(s + 3) * 32;
        ang = rAng + (seededRand(s + 4) - 0.5) * 1.1;
      } else {
        // 菲力：极细微短纹
        var fAng = seededRand(s + 1) * TAU;
        var fDist = seededRand(s + 2) * 0.64;
        sx = Math.cos(fAng) * rx * fDist;
        sy = Math.sin(fAng) * ry * fDist;
        len = 10 + seededRand(s + 3) * 16;
        ang = seededRand(s + 4) * TAU;
      }

      var baseAlpha = imfPct >= 22 ? 0.72 : (imfPct >= 10 ? 0.58 : 0.44);
      g.strokeStyle = rgbStr(fatCol, (baseAlpha * crustFade).toFixed(2));
      g.lineWidth = (imfPct >= 22 ? 2.1 : 1.5) + seededRand(s + 5) * 1.4;
      var mx = sx + Math.cos(ang) * len * 0.5 + (seededRand(s + 6) - 0.5) * 8;
      var my = sy + Math.sin(ang) * len * 0.5 + (seededRand(s + 7) - 0.5) * 8;
      var ex = sx + Math.cos(ang) * len;
      var ey = sy + Math.sin(ang) * len;
      g.beginPath();
      g.moveTo(sx, sy);
      g.quadraticCurveTo(mx, my, ex, ey);
      g.stroke();

      // M6/M9 添加分叉细网丝，营造致密霜降网纹
      if (imfPct >= 14 && i % 2 === 0) {
        var bAng = ang + (i % 4 === 0 ? 0.82 : -0.82);
        var bLen = len * (imfPct >= 22 ? 0.62 : 0.42);
        g.lineWidth *= 0.65;
        g.beginPath();
        g.moveTo(mx, my);
        g.lineTo(mx + Math.cos(bAng) * bLen, my + Math.sin(bAng) * bLen);
        g.stroke();
      }
    }

    // M9 额外点缀柔和霜降脂肪微粒，增强粉润油花质感
    if (imfPct >= 22) {
      g.fillStyle = rgbStr(fatCol, (0.36 * crustFade).toFixed(2));
      for (var d = 0; d < 28; d++) {
        var ds = seedBase + 800 + d * 11;
        var dx = (seededRand(ds + 1) - 0.5) * rx * 1.55;
        var dy = (seededRand(ds + 2) - 0.5) * ry * 1.2;
        g.beginPath();
        g.ellipse(dx, dy, 3.2 + seededRand(ds + 3) * 3.5, 1.8 + seededRand(ds + 4) * 1.8, seededRand(ds + 5) * Math.PI, 0, TAU);
        g.fill();
      }
    }
  }

  // 四种部位标志性解剖结构（眼肉脂肪眼+上盖筋膜 / 西冷脂肪帽+平行肌纤维 / 板腱标志性中筋）
  function drawCutAnatomyFeatures(g, cutId, rx, ry, crustVal, showFibers, fatCapRendered, fatCapChar) {
    var fatRaw = [247, 236, 217];
    var fatSeared = [194, 142, 82];
    var fatRgb = lerpRgb(fatRaw, fatSeared, clamp(crustVal / 85, 0, 1));
    var fatAlpha = clamp(0.92 - crustVal * 0.0042, 0.42, 0.92);

    if (cutId === 'ribeye') {
      // 1) 外缘弧形筋膜分隔线（分隔老饕上盖肉与肋脊核心）
      g.strokeStyle = rgbStr(fatRgb, (fatAlpha * 0.85).toFixed(2));
      g.lineWidth = 6.5;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(-rx * 0.46, -ry * 0.86);
      g.bezierCurveTo(rx * 0.08, -ry * 0.58, rx * 0.54, -ry * 0.24, rx * 0.86, ry * 0.34);
      g.stroke();

      // 2) 中心不规则乳白脂肪眼
      g.fillStyle = rgbStr(fatRgb, fatAlpha.toFixed(2));
      g.beginPath();
      g.moveTo(-rx * 0.04, -ry * 0.14);
      g.bezierCurveTo(rx * 0.12, -ry * 0.30, rx * 0.32, -ry * 0.16, rx * 0.26, ry * 0.04);
      g.bezierCurveTo(rx * 0.20, ry * 0.20, -rx * 0.02, ry * 0.16, -rx * 0.10, ry * 0.02);
      g.closePath();
      g.fill();
    } else if (cutId === 'striploin') {
      // 1) 单侧厚实脂肪帽（贴合上缘，随立煎化油呈现乳白 → 金黄 → 焦酥 → 碳化色泽）
      var capRgb = fatRgb;
      if ((fatCapRendered || 0) > 0 || (fatCapChar || 0) > 0) {
        var rFrac = clamp((fatCapRendered || 0) / 90, 0, 1);
        capRgb = lerpRgb([247, 238, 222], [186, 118, 48], rFrac);
        if ((fatCapChar || 0) > 5) {
          capRgb = lerpRgb(capRgb, [56, 32, 20], clamp((fatCapChar || 0) / 55, 0, 1));
        }
      }
      g.fillStyle = rgbStr(capRgb, Math.min(0.98, fatAlpha + 0.08).toFixed(2));
      g.beginPath();
      g.moveTo(-rx * 1.05, -ry * 0.95);
      g.lineTo(rx * 1.05, -ry * 0.95);
      g.lineTo(rx * 1.05, -ry * 0.44);
      g.bezierCurveTo(rx * 0.45, -ry * 0.54, -rx * 0.35, -ry * 0.46, -rx * 1.05, -ry * 0.42);
      g.closePath();
      g.fill();

      // 2) 肉身平行肌纤维感
      g.strokeStyle = 'rgba(110,28,28,' + (showFibers ? 0.22 : 0.11) + ')';
      g.lineWidth = 1.6;
      for (var s = -4; s <= 4; s++) {
        var sx = s * rx * 0.20;
        g.beginPath();
        g.moveTo(sx - 12, -ry * 0.36);
        g.lineTo(sx + 22, ry * 0.84);
        g.stroke();
      }
    } else if (cutId === 'flat_iron') {
      // 板腱：正中央横向贯穿标志性半透明乳白脆筋（中筋）
      g.strokeStyle = rgbStr(fatRgb, (fatAlpha * 0.92).toFixed(2));
      g.lineWidth = 7.5;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(-rx * 1.02, ry * 0.04);
      g.bezierCurveTo(-rx * 0.34, -ry * 0.08, rx * 0.34, ry * 0.10, rx * 1.02, -ry * 0.02);
      g.stroke();
      // 脆筋内侧半透明珠光高光
      g.strokeStyle = 'rgba(255,252,245,' + (fatAlpha * 0.55).toFixed(2) + ')';
      g.lineWidth = 2.4;
      g.beginPath();
      g.moveTo(-rx * 0.94, ry * 0.03);
      g.bezierCurveTo(-rx * 0.34, -ry * 0.09, rx * 0.34, ry * 0.09, rx * 0.94, -ry * 0.03);
      g.stroke();
    }

    // 切开页强化展示细微肌纤维纹理（引导玩家认清「逆纹」方向）
    if (showFibers) {
      g.strokeStyle = 'rgba(248,224,204,0.22)';
      g.lineWidth = 1.8;
      g.lineCap = 'round';
      var fiberAng = 0.40; // 肌纤维倾角 +23°（与 -67° 逆纹刀线严格垂直）
      for (var f = -6; f <= 6; f++) {
        var oy = f * 18;
        g.beginPath();
        g.moveTo(-rx * 0.9, oy - Math.sin(fiberAng) * rx * 0.9);
        g.lineTo(rx * 0.9, oy + Math.sin(fiberAng) * rx * 0.9);
        g.stroke();
      }
    }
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
      var gc = burnt ? '#5C3C26' : '#F3E7CC';
      var gs = burnt ? '#3C2314' : '#D5BF94';
      var cloves = [{ x: -12, y: 4, a: -0.35 }, { x: 14, y: -7, a: 0.48 }];
      for (var i = 0; i < cloves.length; i++) {
        g.fillStyle = 'rgba(43,42,41,0.12)';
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
      var ts = burnt ? '#4B3A28' : '#567251';
      var tl = burnt ? '#5E4630' : '#73916B';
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
      var rs = burnt ? '#3E2E20' : '#3E5741';
      var rn = burnt ? '#503C2A' : '#4C6C50';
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

  function drawSteakArt(g, cx, cy, rx, ry, opts) {
    opts = opts || {};
    var cutId = opts.cutId || 'ribeye';
    var imfPct = opts.imfPct !== undefined ? opts.imfPct : 10;
    var crustVal = opts.crust || 0;
    var charVal = opts.charAmt || 0;
    var thickMm = opts.thickMm || 30;
    var wetLevel = opts.wetLevel || 0;
    var dryMatte = !!opts.dryMatte;
    var butterGloss = !!opts.butterGloss;
    var flipScale = opts.flipScale !== undefined ? opts.flipScale : 1;
    var shadowLift = opts.shadowLift || 0;

    g.save();
    g.translate(cx, cy);

    var sideDepth = Math.round(10 + (thickMm - 15) * 0.34);

    // 柔和接触底影（牛排夹提起时底影下移并变淡放大）
    g.save();
    g.translate(0, sideDepth + 6 + shadowLift * 0.8);
    g.scale(1 + shadowLift * 0.002, Math.max(0.22, Math.abs(flipScale)));
    traceAnatomicalCut(g, cutId, rx * 1.02, ry * 1.02);
    g.fillStyle = 'rgba(43,42,41,' + clamp(0.14 - shadowLift * 0.0012, 0.05, 0.14).toFixed(2) + ')';
    g.fill();
    g.restore();

    g.scale(1, Math.max(0.16, Math.abs(flipScale)));

    // 依据部位与分级动态调制生肉基色：菲力偏深红，M9 偏粉嫩霜降，风干肉略加深变哑光
    var rawBase;
    if (cutId === 'filet_mignon') {
      rawBase = imfPct >= 22 ? [184, 72, 74] : [162, 46, 50];
    } else if (imfPct >= 22) {
      rawBase = [206, 102, 100]; // 澳洲M9级 粉嫩霜降感
    } else if (imfPct >= 10) {
      rawBase = [192, 78, 72];   // 澳洲M6级
    } else {
      rawBase = [176, 58, 56];   // 澳洲M3级
    }
    if (dryMatte) {
      rawBase = lerpRgb(rawBase, [126, 42, 38], 0.30);
    }

    // 焦壳视觉色泽与六维雷达焦壳分共用 SI.crustColorFromState 单一数据源
    var topRgb = SI.crustColorFromState(rawBase, crustVal, charVal);
    var sideRgb = lerpRgb(topRgb, [72, 34, 24], 0.38);

    // 厚度侧面
    g.save();
    g.translate(0, sideDepth);
    traceAnatomicalCut(g, cutId, rx, ry);
    g.fillStyle = rgbStr(sideRgb);
    g.fill();
    g.restore();

    // 牛排顶面 + 解剖纹理裁剪层
    g.save();
    traceAnatomicalCut(g, cutId, rx, ry);
    g.fillStyle = rgbStr(topRgb);
    g.fill();
    g.clip();

    drawGradeMarbling(g, cutId, rx, ry, imfPct, crustVal);
    drawCutAnatomyFeatures(g, cutId, rx, ry, crustVal, !!opts.showFibers, opts.fatCapRendered || 0, opts.fatCapChar || 0);

    // 美拉德酥脆焦壳肌理斑点
    if (crustVal > 18) {
      var ca = clamp((crustVal - 18) / 82, 0, 1);
      for (var c = 0; c < 28; c++) {
        var cxp = (seededRand(c * 17 + 4) - 0.5) * rx * 1.6;
        var cyp = (seededRand(c * 17 + 8) - 0.5) * ry * 1.3;
        g.fillStyle = 'rgba(54,24,12,' + (ca * 0.36).toFixed(2) + ')';
        g.beginPath();
        g.ellipse(cxp, cyp, 6 + (c % 5) * 3, 3.2 + (c % 3) * 1.8, (c % 7) * 0.4, 0, TAU);
        g.fill();
      }
    }

    if (butterGloss) {
      var bg = g.createRadialGradient(-rx * 0.2, -ry * 0.25, 6, 0, 0, rx * 0.9);
      bg.addColorStop(0, 'rgba(248,218,142,0.34)');
      bg.addColorStop(1, 'rgba(248,218,142,0)');
      g.fillStyle = bg;
      g.fillRect(-rx, -ry, rx * 2, ry * 2);
    }

    if (wetLevel > 0.15 && !dryMatte) {
      var wg = g.createLinearGradient(-rx, -ry, rx, ry);
      wg.addColorStop(0, 'rgba(235,245,252,' + (wetLevel * 0.22).toFixed(2) + ')');
      wg.addColorStop(0.5, 'rgba(255,255,255,0)');
      wg.addColorStop(1, 'rgba(220,238,248,' + (wetLevel * 0.16).toFixed(2) + ')');
      g.fillStyle = wg;
      g.fillRect(-rx, -ry, rx * 2, ry * 2);
    }
    g.restore();

    // 备料湿表皮水珠（风干肉开启后立即消失）
    if (opts.droplets && opts.droplets.length > 0 && !dryMatte) {
      for (var d = 0; d < opts.droplets.length; d++) {
        var dr = opts.droplets[d];
        if (dr.alive <= 0.05) continue;
        var dxp = dr.nx * rx * 0.76;
        var dyp = dr.ny * ry * 0.72;
        var rr = dr.r * dr.alive * (opts.dropletScale || 1);
        g.fillStyle = 'rgba(182,212,232,0.80)';
        g.beginPath();
        g.ellipse(dxp, dyp, rr * 1.15, rr * 0.88, 0.2, 0, TAU);
        g.fill();
        g.fillStyle = 'rgba(255,255,255,0.88)';
        g.beginPath();
        g.arc(dxp - rr * 0.3, dyp - rr * 0.25, rr * 0.28, 0, TAU);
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
      g.strokeStyle = 'rgba(43,42,41,0.16)';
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
    g.fillStyle = '#9E9A93';
    g.beginPath();
    g.arc(122, 0, 12, 0, TAU);
    g.fill();
    g.fillStyle = PAL.bg;
    g.beginPath();
    g.arc(122, 0, 5, 0, TAU);
    g.fill();

    g.restore();
  }

  // 煎锅绘制 + 随旋钮功率 (0–2100W) 连续联动的炉底火苗光环
  function drawSkilletArt(g, cx, cy, r, panId, opts) {
    opts = opts || {};
    var powerW = opts.stovePowerW !== undefined ? opts.stovePowerW : 0;
    var hasOil = !!opts.hasOil;
    var butterAdded = !!opts.butterAdded;
    var panTemp = opts.panTemp || 22;

    g.save();
    g.translate(cx, cy);

    // 1. 随燃气旋钮功率连续联动的极简燃气环火（零廉价尖刺三角，蓝橙呼吸火珠 + 热辐射晕）
    if (powerW > 20) {
      var pRatio = clamp(powerW / SI.MAX_STOVE_W, 0, 1);
      var now = performance.now() * 0.009;
      var pulse = 0.94 + 0.06 * Math.sin(now);
      var glowR = r * (1.07 + pRatio * 0.19) * pulse;

      var gr = g.createRadialGradient(0, 0, r * 0.80, 0, 0, glowR);
      gr.addColorStop(0, 'rgba(200,90,50,0)');
      gr.addColorStop(0.52, 'rgba(232,118,46,' + (0.12 + pRatio * 0.36).toFixed(2) + ')');
      gr.addColorStop(0.80, 'rgba(72,146,220,' + (0.06 + pRatio * 0.16).toFixed(2) + ')');
      gr.addColorStop(1, 'rgba(232,118,46,0)');
      g.fillStyle = gr;
      g.beginPath();
      g.arc(0, 0, glowR, 0, TAU);
      g.fill();

      // 18 枚对称燃气微火珠，自然藏于锅底外缘并随功率向外呼吸舒展
      var flameLen = 7 + pRatio * 18;
      var flameW = 3.8 + pRatio * 3.6;
      for (var f = 0; f < 18; f++) {
        var fa = (f / 18) * TAU;
        var jit = 0.86 + 0.14 * Math.sin(now * 1.4 + f * 1.7);
        var fl = flameLen * jit;
        g.save();
        g.rotate(fa);
        // 外橙热舌（紧贴锅底外沿探出）
        g.fillStyle = 'rgba(236,122,48,' + (0.38 + pRatio * 0.48).toFixed(2) + ')';
        g.beginPath();
        g.ellipse(r + fl * 0.24, 0, fl * 0.62, flameW, 0, 0, TAU);
        g.fill();
        // 内蓝火芯
        g.fillStyle = 'rgba(84,162,238,' + (0.48 + pRatio * 0.42).toFixed(2) + ')';
        g.beginPath();
        g.ellipse(r + fl * 0.08, 0, fl * 0.36, flameW * 0.62, 0, 0, TAU);
        g.fill();
        g.restore();
      }
    }

    // 2. 锅底柔和接触阴影
    g.save();
    g.translate(4, 14);
    g.fillStyle = 'rgba(43,42,41,0.13)';
    g.beginPath();
    g.arc(0, 0, r, 0, TAU);
    g.fill();
    g.restore();

    // 3. 锅具材质配色（铸铁 / 不粘 / 不锈钢）
    var rimCol = panId === 'tri_ply_stainless' ? '#B9B5AE' : (panId === 'non_stick' ? '#4C4A47' : '#262422');
    var baseCol = panId === 'tri_ply_stainless' ? '#D5D1C9' : (panId === 'non_stick' ? '#3B3A38' : '#2D2B29');
    var handleCol = panId === 'tri_ply_stainless' ? '#ABA7A0' : '#262422';

    g.save();
    g.rotate(0.78);
    roundRectPath(g, r - 10, -14 + 8, 108, 30, 15);
    g.fillStyle = 'rgba(43,42,41,0.12)';
    g.fill();
    roundRectPath(g, r - 14, -15, 110, 30, 15);
    g.fillStyle = handleCol;
    g.fill();
    g.fillStyle = PAL.bg;
    g.beginPath();
    g.ellipse(r + 74, 0, 10, 6, 0, 0, TAU);
    g.fill();
    if (panId === 'cast_iron') {
      roundRectPath(g, -r - 22, -26, 30, 52, 12);
      g.fillStyle = rimCol;
      g.fill();
      roundRectPath(g, -r - 14, -15, 14, 30, 6);
      g.fillStyle = PAL.bg;
      g.fill();
    }
    g.restore();

    g.fillStyle = rimCol;
    g.beginPath();
    g.arc(0, 0, r, 0, TAU);
    g.fill();

    if (panId === 'cast_iron') {
      for (var sp = -1; sp <= 1; sp += 2) {
        g.beginPath();
        g.arc(sp * r * 0.96, 0, 17, 0, TAU);
        g.fillStyle = rimCol;
        g.fill();
      }
    }

    g.fillStyle = baseCol;
    g.beginPath();
    g.arc(0, 0, r * 0.87, 0, TAU);
    g.fill();

    if (hasOil && !butterAdded) {
      var og = g.createRadialGradient(-r * 0.15, -r * 0.15, 10, 0, 0, r * 0.82);
      og.addColorStop(0, 'rgba(232,198,112,0.22)');
      og.addColorStop(1, 'rgba(218,180,92,0.06)');
      g.fillStyle = og;
      g.beginPath();
      g.arc(0, 0, r * 0.82, 0, TAU);
      g.fill();
    }

    if (butterAdded) {
      var bCol = panTemp > 160 ? 'rgba(104,58,24,0.78)' : (panTemp >= 120 ? 'rgba(222,168,52,0.68)' : 'rgba(248,226,136,0.62)');
      g.fillStyle = bCol;
      g.beginPath();
      g.arc(0, 0, r * 0.78, 0, TAU);
      g.fill();
      if (panTemp >= 100 && panTemp <= 158) {
        var now2 = performance.now() * 0.004;
        g.fillStyle = panTemp >= 120 ? 'rgba(248,224,158,0.58)' : 'rgba(255,250,234,0.64)';
        for (var b = 0; b < 22; b++) {
          var ba = (b / 22) * TAU + now2 * 0.2;
          var br = r * (0.58 + 0.12 * Math.sin(b * 3 + now2));
          g.beginPath();
          g.arc(Math.cos(ba) * br, Math.sin(ba) * br, 6 + (b % 4) * 2.5, 0, TAU);
          g.fill();
        }
      }
    } else if ((opts.renderedTallow || 0) > 0.05) {
      // 西冷立煎现炼出的天然牛油在锅底形成暖金色亮油池
      var tFrac = clamp(opts.renderedTallow, 0, 1);
      var tg = g.createRadialGradient(-r * 0.08, 0, 12, 0, 0, r * (0.45 + tFrac * 0.36));
      tg.addColorStop(0, 'rgba(224,174,78,' + (0.28 + tFrac * 0.28).toFixed(2) + ')');
      tg.addColorStop(1, 'rgba(212,158,64,0)');
      g.fillStyle = tg;
      g.beginPath();
      g.arc(0, 0, r * 0.82, 0, TAU);
      g.fill();
    }

    g.restore();
  }

  // 西冷竖立煎油边专属视觉：厚脂肪帽压锅起泡化油 + 侧立红肉断面 + 不锈钢夹稳固夹持 + 极简金黄进度条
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
    var meatRgb = SI.crustColorFromState([186, 68, 66], crustVal * 0.45, 0);

    g.save();
    g.translate(cx, cy);

    // 接触锅底的牛油热油晕
    if (rendered > 4 || panTemp > 120) {
      g.fillStyle = 'rgba(224,174,74,' + clamp(0.16 + rFrac * 0.32, 0.14, 0.48).toFixed(2) + ')';
      g.beginPath();
      g.ellipse(0, 22, w * 0.62, 22, 0, 0, TAU);
      g.fill();
    }

    // 柔和阴影
    g.fillStyle = 'rgba(43,42,41,0.18)';
    roundRectPath(g, -w * 0.5 + 3, 14, w, 16, 8);
    g.fill();

    // 侧立厚牛排本体（上层是主瘦肉截面，最底部是贴锅的厚脂肪帽）
    var x0 = -w * 0.5;
    var y0 = 20 - h;
    g.save();
    roundRectPath(g, x0, y0, w, h, 14);
    g.fillStyle = rgbStr(meatRgb);
    g.fill();
    g.clip();

    // 底部贴锅厚脂肪帽带（占侧高约32%）
    var capH = Math.round(h * 0.34);
    g.fillStyle = rgbStr(capRgb);
    g.fillRect(x0 - 4, 20 - capH, w + 8, capH + 6);

    // 主肉侧缘微妙雪花与焦壳边线
    g.strokeStyle = 'rgba(249,239,224,0.42)';
    g.lineWidth = 1.6;
    for (var s = -3; s <= 3; s++) {
      g.beginPath();
      g.moveTo(s * 24 - 6, y0 + 8);
      g.lineTo(s * 24 + 8, 20 - capH - 4);
      g.stroke();
    }
    g.restore();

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
    g.fillStyle = 'rgba(43,42,41,0.16)';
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
    var col = active ? (lvl === 0 ? PAL.ink : PAL.accent) : '#8D8982';
    var core = active ? '#FCFBF7' : PAL.zone;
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
    ctx.fillStyle = '#161514';
    ctx.fill();

    // 干净哑光深炭灰旋钮主体（无中心文字）
    ctx.beginPath();
    ctx.arc(cx, cy, dialR, 0, TAU);
    ctx.fillStyle = PAL.ink;
    ctx.fill();

    // 内凹触觉圆面
    ctx.beginPath();
    ctx.arc(cx, cy, dialR - 10, 0, TAU);
    ctx.fillStyle = '#363432';
    ctx.fill();

    // 阻尼旋转橘红指示指针（干净利落无文字干扰）
    var ix1 = cx + Math.cos(curRad) * 11;
    var iy1 = cy + Math.sin(curRad) * 11;
    var ix2 = cx + Math.cos(curRad) * (dialR - 8);
    var iy2 = cy + Math.sin(curRad) * (dialR - 8);
    ctx.strokeStyle = powerW > 20 ? PAL.accent : '#FCFBF7';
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
    g.fillStyle = 'rgba(43,42,41,0.16)';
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
    g.fillStyle = '#9D9890';
    g.fill();

    // 胡桃木刀柄 + 底部立体深木边
    roundRectPath(g, -248, -12, 104, 24, 11);
    g.fillStyle = PAL.woodDark;
    g.fill();
    roundRectPath(g, -248, -14, 104, 22, 10);
    g.fillStyle = PAL.wood;
    g.fill();

    // 两枚黄铜铆钉
    g.fillStyle = '#DCBA72';
    g.beginPath();
    g.arc(-176, -3, 3.6, 0, TAU);
    g.arc(-216, -3, 3.6, 0, TAU);
    g.fill();

    g.restore();
  }

  // 无边框 20 层热力竖条（支持备料页半透明微缩预览与煎制/醒肉实时温场）
  function drawThermalStrip(x, y, w, h, alpha, showLabels, previewMode) {
    ctx.save();
    if (previewMode) ctx.globalAlpha = 0.72;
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
      ctx.fillStyle = PAL.inkMuted;
      ctx.font = 'bold 16px ' + FONT_FAMILY;
      ctx.fillText(Math.round(topT) + '℃', x + w + 10, y + 18);
      ctx.fillStyle = PAL.ink;
      ctx.font = 'bold 18px ' + FONT_FAMILY;
      ctx.fillText(coreT.toFixed(1) + '℃', x + w + 10, y + h * 0.5);
      ctx.fillStyle = PAL.inkMuted;
      ctx.font = 'bold 16px ' + FONT_FAMILY;
      ctx.fillText(Math.round(botT) + '℃', x + w + 10, y + h - 18);
    }
  }

  // 大号无边框 20 层有机牛排切面
  function drawOrganicCrossSection(x, y, w, h) {
    if (!sim) return;
    var st = sim.state;
    var cx = x + w * 0.5;
    var cy = y + h * 0.5;
    var hw = w * 0.5;
    var hh = h * 0.5;

    function traceSlice(inset) {
      var iw = hw - inset;
      var ih = hh - inset;
      ctx.beginPath();
      ctx.moveTo(cx - iw * 0.84, cy - ih * 0.82);
      ctx.bezierCurveTo(cx - iw * 0.25, cy - ih * 1.04, cx + iw * 0.30, cy - ih * 1.00, cx + iw * 0.85, cy - ih * 0.78);
      ctx.bezierCurveTo(cx + iw * 1.04, cy - ih * 0.42, cx + iw * 1.03, cy + ih * 0.42, cx + iw * 0.84, cy + ih * 0.82);
      ctx.bezierCurveTo(cx + iw * 0.28, cy + ih * 1.02, cx - iw * 0.30, cy + ih * 1.00, cx - iw * 0.85, cy + ih * 0.80);
      ctx.bezierCurveTo(cx - iw * 1.04, cy + ih * 0.44, cx - iw * 1.03, cy - ih * 0.44, cx - iw * 0.84, cy - ih * 0.82);
      ctx.closePath();
    }

    ctx.save();
    ctx.save();
    ctx.translate(0, 7);
    traceSlice(0);
    ctx.fillStyle = 'rgba(43,42,41,0.14)';
    ctx.fill();
    ctx.restore();

    ctx.save();
    traceSlice(4);
    ctx.clip();

    var grad = ctx.createLinearGradient(0, y, 0, y + h);
    for (var i = 0; i < st.N; i++) {
      var idx = st.N - 1 - i;
      grad.addColorStop(i / (st.N - 1), rgbStr(donenessColor(st.layerPeakTemp[idx])));
    }
    ctx.fillStyle = grad;
    ctx.fillRect(x - 6, y - 6, w + 12, h + 12);

    for (var f = 0; f < 34; f++) {
      var fx = x + 16 + seededRand(f * 13 + 3) * (w - 32);
      var fy = y + 14 + seededRand(f * 13 + 7) * (h - 28);
      var flen = 22 + seededRand(f * 13 + 11) * 48;
      var fang = -0.35 + seededRand(f * 13 + 17) * 0.7;
      ctx.strokeStyle = f % 2 === 0 ? 'rgba(92,24,26,0.12)' : 'rgba(255,232,220,0.16)';
      ctx.lineWidth = 1.4 + seededRand(f * 7) * 1.8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(fx, fy);
      ctx.quadraticCurveTo(fx + Math.cos(fang) * flen * 0.5, fy + Math.sin(fang) * flen * 0.5 + 4, fx + Math.cos(fang) * flen, fy + Math.sin(fang) * flen);
      ctx.stroke();
    }

    var flecks = Math.round(clamp(st.imfPct * 0.75, 4, 22));
    for (var m = 0; m < flecks; m++) {
      var mx = x + 36 + seededRand(m * 29 + 4) * (w - 72);
      var my = y + 24 + seededRand(m * 29 + 8) * (h - 48);
      ctx.fillStyle = 'rgba(252,240,218,0.34)';
      ctx.beginPath();
      ctx.ellipse(mx, my, 9 + (m % 4) * 3.5, 3.0 + (m % 2) * 1.4, (m % 5 - 2) * 0.25, 0, TAU);
      ctx.fill();
    }
    ctx.restore();

    var avgCrust = (st.crust[0] + st.crust[1]) * 0.5;
    var crustCol = lerpRgb([118, 68, 42], [58, 28, 16], clamp(avgCrust / 80, 0, 1));
    traceSlice(3);
    ctx.strokeStyle = rgbStr(crustCol);
    ctx.lineWidth = 9;
    ctx.stroke();

    ctx.restore();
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
        ctx.fillStyle = 'rgba(236,232,223,0.52)';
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
    ctx.fillStyle = 'rgba(200,90,50,0.28)';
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
      ctx.fillStyle = active ? '#FCFBF7' : PAL.ink;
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
    roundRectPath(ctx, cardX, cardY, cardW, cardH, 44);
    ctx.fillStyle = PAL.zone;
    ctx.fill();

    var panR = Math.round(clamp(cardH * 0.305, 146, 176));
    var skilletCx = 336;
    var skilletCy = Math.round(cardY + cardH * 0.46);
    drawSkilletArt(ctx, skilletCx, skilletCy, panR, 'cast_iron', {
      stovePowerW: 900,
      hasOil: true,
      butterAdded: false,
      panTemp: 195
    });
    drawSteakArt(ctx, skilletCx - 4, skilletCy - 4, Math.round(panR * 0.65), Math.round(panR * 0.42), {
      cutId: curCut().id,
      imfPct: 16,
      crust: 54,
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
      ctx.strokeStyle = 'rgba(122,119,114,' + aS.toFixed(2) + ')';
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo(sx + 8, sy - 16, sx - 2, sy - 32);
      ctx.stroke();
    }
    ctx.restore();

    regHit('menu_pan_play', cardX, cardY, cardW, cardH, function () {
      playSfx('tap');
      tutorial.active = false;
      tutorial.justFinished = false;
      titleView = 'setup';
    });

    drawKeycap('btn_menu_play', 34, playBtnY, 652, playBtnH, '开始游戏', {
      fill: PAL.accent,
      lip: PAL.accentLip,
      fontSize: 34,
      radius: 24,
      onTap: function () {
        playSfx('tap');
        tutorial.active = false;
        tutorial.justFinished = false;
        titleView = 'setup';
      }
    });

    var gap = 18;
    var hw = (652 - gap) * 0.5;
    drawKeycap('btn_menu_tut', 34, subBtnY, hw, subBtnH, '新手教程', {
      fill: PAL.zone,
      lip: PAL.zoneLip,
      textCol: PAL.ink,
      fontSize: 28,
      radius: 22,
      onTap: function () { startTutorial(true); }
    });
    if (!tutorial.done) {
      ctx.fillStyle = PAL.accent;
      ctx.beginPath();
      ctx.arc(34 + hw - 22, subBtnY + 20, 6, 0, TAU);
      ctx.fill();
    }

    drawKeycap('btn_menu_guide', 34 + hw + gap, subBtnY, hw, subBtnH, '牛排知识库', {
      fill: PAL.zone,
      lip: PAL.zoneLip,
      textCol: PAL.ink,
      fontSize: 28,
      radius: 22,
      onTap: openGuide
    });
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
    ctx.font = '900 54px ' + FONT_FAMILY;
    ctx.fillText(TITLE, 360, top + 38);

    if (!tutorial.active) {
      roundRectPath(ctx, 604, top + 16, 82, 40, 20);
      ctx.fillStyle = PAL.zone;
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = PAL.inkSoft;
      ctx.font = 'bold 20px ' + FONT_FAMILY;
      ctx.fillText('教学', 645, top + 37);
      regHit('btn_tutorial_replay', 600, top + 12, 90, 48, function () { startTutorial(false); });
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
      ctx.fillStyle = activeT ? '#FCFBF7' : PAL.ink;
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
    roundRectPath(ctx, 34, matY, 652, matH, 32);
    ctx.fillStyle = PAL.zone;
    ctx.fill();

    var steakCx = thermalMirrorOn ? 304 : 360;
    var steakCy = matY + matH * 0.5;
    var isWet = !overnightDryOn && prepWipedCount < 2;

    drawSteakArt(ctx, steakCx, steakCy, 186, 120, {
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
      ctx.fillStyle = 'rgba(43,42,41,0.10)';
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
      textCol: thermalMirrorOn ? '#FCFBF7' : PAL.ink,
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
      textCol: overnightDryOn ? '#FCFBF7' : PAL.ink,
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
    tutAnchors.prep_steak = { x: steakCx - 196, y: steakCy - 128, w: 392, h: 256, r: 44 };
    tutAnchors.sw_mirror = { x: 34, y: swY, w: 314, h: swH, r: 22 };
    tutAnchors.btn_drop = { x: 34, y: btnY, w: 652, h: btnDropH, r: 22 };
  }

  // 屏 3：煎制页（03：铁锅舞台 0.45 * usableH / 1.08x 放大，操控行与放大旋钮间留出 >= 24px 垂直间距且整体吸底）
  function drawSearScreen(alpha) {
    if (!sim) return;
    var st = sim.state;
    var dispPan = lerp(st.prevPanTemp, st.panTemp, alpha);
    var dispCore = (lerp(st.prevT[9], st.T[9], alpha) + lerp(st.prevT[10], st.T[10], alpha)) * 0.5;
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
    if (activeScale > 1) {
      drawFastBadge(686, y + 66, '快进中 · 四倍');
    }

    var L = getSearStageLayout();
    var shakeX = panShake > 0 ? Math.sin(performance.now() * 0.08) * panShake * 6 : 0;
    var shakeY = panShake > 0 ? Math.cos(performance.now() * 0.09) * panShake * 4 : 0;
    var panCx = L.panCx + shakeX;
    var panCy = L.panCy + shakeY;
    var panR = L.panR;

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
        panTemp: dispPan
      });
    } else {
      drawSteakArt(ctx, panCx, panCy - 6 + liftY, Math.round(114 * L.panScale), Math.round(74 * L.panScale), {
        cutId: st.cut.id,
        imfPct: st.imfPct,
        crust: st.crust[1],
        charAmt: st.charAmt[1],
        thickMm: st.thicknessMm,
        wetLevel: wetVis * 0.4,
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
      ctx.strokeStyle = '#8F8A83';
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(16, 0);
      ctx.lineTo(106, -12);
      ctx.stroke();
      ctx.fillStyle = '#D5D0C8';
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
      if (st.butterAdded) doButterAction();
      else startTongsFlip(0, -1);
    });

    if (thermalMirrorOn) {
      drawThermalStrip(556, L.stripY, 34, L.stripH, alpha, true, false);
    }

    var isFast = activeScale > 1;
    drawKeycap('btn_speed', 546, L.speedBtnY, 140, 70, isFast ? '快进4倍' : '真实1倍', {
      fill: isFast ? PAL.accent : PAL.zone,
      lip: isFast ? PAL.accentLip : PAL.zoneLip,
      textCol: isFast ? '#FCFBF7' : PAL.ink,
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
        fill: isEdge ? PAL.accent : PAL.zone,
        lip: isEdge ? PAL.accentLip : PAL.zoneLip,
        textCol: isEdge ? '#FCFBF7' : PAL.ink,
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

    drawKeycap('btn_butter', xButter, ctrlY, bw, 74, '淋油', {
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
      textCol: (st.aromaticsAdded || herbsMenuOpen) ? '#FCFBF7' : PAL.ink,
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

    var nearPull = dispCore >= st.cut.recommended_core_temp_c.ideal - 7.0;
    drawKeycap('btn_rest', 368, knobCy - 44, 318, 88, '起锅', {
      fill: nearPull ? PAL.accent : PAL.ink,
      lip: nearPull ? PAL.accentLip : '#151413',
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
      ctx.shadowColor = 'rgba(43,42,41,0.16)';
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
        ctx.fillStyle = activeH ? '#FCFBF7' : PAL.ink;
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

    drawIconButtons(686, safeTopY + 24);
    if (activeScale > 1) {
      drawFastBadge(686, safeTopY + 62, '快进中 · 十五倍');
    }

    var L = getRestStageLayout();
    var matY = L.matY;
    var matH = L.matH;
    roundRectPath(ctx, 34, matY, 652, matH, 32);
    ctx.fillStyle = PAL.zone;
    ctx.fill();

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

    drawSteakArt(ctx, rackX + rackW * 0.5, L.steakCy, 154, 98, {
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
      drawThermalStrip(548, Math.round(matY + (matH - rStripH) * 0.5), 34, rStripH, alpha, true, false);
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
    var isFast = activeScale > 1;
    drawKeycap('btn_speed', 34, btnY, 270, L.btnH, isFast ? '快进15倍' : '真实1倍', {
      fill: isFast ? PAL.accent : PAL.zone,
      lip: isFast ? PAL.accentLip : PAL.zoneLip,
      textCol: isFast ? '#FCFBF7' : PAL.ink,
      fontSize: 28,
      radius: 22,
      onTap: function () { /* pointerdown/up */ }
    });

    drawKeycap('btn_slice', 324, btnY, 362, L.btnH, '切开', {
      fill: st.restPeakReached ? PAL.accent : PAL.ink,
      lip: st.restPeakReached ? PAL.accentLip : '#151413',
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
    drawIconButtons(686, safeTopY + 24);

    var L = getSliceStageLayout();
    var matY = L.matY;
    var matH = L.matH;
    roundRectPath(ctx, 34, matY, 652, matH, 32);
    ctx.fillStyle = PAL.zone;
    ctx.fill();

    var guide = getSliceGuideCoords();
    if (!sliced) {
      drawSteakArt(ctx, guide.cx, guide.cy, 178, 114, {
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
      ctx.strokeStyle = 'rgba(252,251,247,' + pulse.toFixed(2) + ')';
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
      ctx.fillStyle = 'rgba(122,119,114,0.68)';
      ctx.font = '600 21px ' + FONT_FAMILY;
      ctx.fillText('沿虚线划开', 360, L.hintY);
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
            drawSteakArt(ctx, 0, 0, 178, 114, {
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

    var btnH = 86;
    var btnY = safeBottomY - btnH;

    // 中上：大号无边框 20 层有机切面
    var tutDoneGap = (!tutorial.active && tutorial.justFinished) ? 76 : 0;
    var zoneY = safeTopY + 92 + tutDoneGap;
    var zoneH = Math.round(clamp(usableH * 0.195, 192, 254));
    roundRectPath(ctx, 34, zoneY, 652, zoneH, 28);
    ctx.fillStyle = PAL.zone;
    ctx.fill();
    var csH = Math.round(zoneH * 0.68);
    drawOrganicCrossSection(118, Math.round(zoneY + (zoneH - csH) * 0.5), 484, csH);

    // 3 项关键数值（中心温 / 灰边 / 余温）
    var mY = zoneY + zoneH + Math.round(clamp(usableH * 0.042, 42, 52));
    var metrics = [
      { k: '中心温', v: r.coreMax.toFixed(1) + '℃', c: PAL.accent },
      { k: '灰边', v: r.grayMm.toFixed(1) + '毫米', c: PAL.ink },
      { k: '余温', v: '+' + r.carryoverC.toFixed(1) + '℃', c: PAL.sage }
    ];
    for (var mi = 0; mi < 3; mi++) {
      var mx = 144 + mi * 216;
      ctx.textAlign = 'center';
      ctx.fillStyle = PAL.inkMuted;
      ctx.font = 'bold 17px ' + FONT_FAMILY;
      ctx.fillText(metrics[mi].k, mx, mY - 14);
      ctx.fillStyle = metrics[mi].c;
      ctx.font = '900 28px ' + FONT_FAMILY;
      ctx.fillText(metrics[mi].v, mx, mY + 18);
    }

    // 1 句犀利诊断式锐评（底部数字居中在 mY + 18，保证与锐评条顶缘留足呼吸间距）
    var roastY = mY + Math.round(clamp(usableH * 0.058, 70, 76));
    var roastBottom = roastY + 24;
    roundRectPath(ctx, 34, roastY - 24, 652, 48, 24);
    ctx.fillStyle = PAL.zone;
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = PAL.ink;
    ctx.font = 'bold 21px ' + FONT_FAMILY;
    ctx.fillText('「' + r.roast + '」', 360, roastY + 1);

    // 正六边形六维雷达图（弹性区 >= 0.32 * usableH，半径放大 +18%，确保顶部「熟度」与锐评条、底部「融脂」与按钮均 >= 18px 留白）
    var radarBandH = btnY - roastBottom;
    var minClearWorld = Math.max(18, Math.round(18 / fitScale));
    var maxAllowedR = Math.floor((radarBandH - minClearWorld * 2 - 74) * 0.5);
    var targetR = Math.round(clamp(usableH * 0.122, 134, 150));
    var radarR = Math.min(targetR, Math.max(96, maxAllowedR));
    var radarCy = Math.round((roastBottom + btnY) * 0.5);
    drawHexRadarChart(360, radarCy, radarR, r.dims);

    // 底部三键吸底（再煎一块 / 主厨复盘[无插屏激励] / 换肉）
    drawKeycap('btn_retry', 34, btnY, 274, btnH, '再煎一块', {
      fill: PAL.accent,
      lip: PAL.accentLip,
      fontSize: 29,
      radius: 22,
      onTap: startPrep
    });

    drawKeycap('btn_chef_review', 324, btnY, 200, btnH, '主厨复盘', {
      fill: PAL.sage,
      lip: PAL.sageLip,
      textCol: '#FCFBF7',
      fontSize: 27,
      radius: 22,
      onTap: requestChefReview
    });

    drawKeycap('btn_change', 540, btnY, 146, btnH, '换肉', {
      fill: PAL.zone,
      lip: PAL.zoneLip,
      textCol: PAL.ink,
      fontSize: 27,
      radius: 22,
      onTap: goSetup
    });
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

  function requestChefReview() {
    ensureAudio();
    playSfx('tap');
    if (chefReviewUnlocked) {
      chefReviewOpen = true;
      return;
    }
    var onUnlock = function () {
      chefReviewUnlocked = true;
      chefReviewOpen = true;
      playSfx('chime');
    };
    if (typeof window !== 'undefined' && window.GAME && typeof window.GAME.watchRewardedAd === 'function') {
      try {
        window.GAME.watchRewardedAd('powerup', onUnlock);
        return;
      } catch (_e) { /* fallback below */ }
    }
    onUnlock();
    spawnPopup('首发限免已解锁', 360, safeTopY + 120, PAL.sage);
  }

  function drawChefReviewModal() {
    if (!resultReport || !sim) return;
    hitRegions.length = 0;
    ctx.fillStyle = 'rgba(43,42,41,0.44)';
    ctx.fillRect(0, 0, world.w, world.h);
    regHit('btn_review_scrim', 0, 0, world.w, world.h, function () {
      chefReviewOpen = false;
      playSfx('tap');
    });

    var lines = buildChefReviewLines(resultReport, sim.state);
    ctx.font = '600 22px ' + FONT_FAMILY;
    var wrapped = [];
    for (var i = 0; i < lines.length; i++) {
      var part = wrapTextLines(ctx, lines[i], 540);
      for (var j = 0; j < part.length; j++) wrapped.push(part[j]);
      if (i === 0 && lines.length > 1) wrapped.push('');
    }
    var cardW = 608;
    var cardH = 228 + wrapped.length * 32;
    var cx = 56;
    var cy = Math.round((world.h - cardH) * 0.5);

    ctx.save();
    ctx.shadowColor = 'rgba(43,42,41,0.22)';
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
    ctx.fillText('主厨热力学复盘', cx + 32, cy + 44);

    roundRectPath(ctx, cx + cardW - 144, cy + 26, 112, 34, 17);
    ctx.fillStyle = PAL.sage;
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FCFBF7';
    ctx.font = 'bold 17px ' + FONT_FAMILY;
    ctx.fillText('首发限免', cx + cardW - 88, cy + 44);

    ctx.textAlign = 'left';
    ctx.fillStyle = PAL.inkSoft;
    ctx.font = '600 22px ' + FONT_FAMILY;
    for (var wi = 0; wi < wrapped.length; wi++) {
      if (wrapped[wi]) ctx.fillText(wrapped[wi], cx + 32, cy + 102 + wi * 32);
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
      var st = sim.state;
      var core = sim.getCoreTemp();
      var ideal = st.cut.recommended_core_temp_c.ideal;
      var pullTarget = Math.round(ideal - 5);
      var avgCrust = (st.crust[0] + st.crust[1]) * 0.5;
      var byS = tutAnchors.searBannerY || (safeTopY + 100);

      if (core >= pullTarget) {
        return {
          id: 'sear_pull',
          dot: 6,
          text: '中心达标！点「起锅」离火醒肉锁汁',
          bannerX: 34,
          bannerY: byS,
          bannerW: 652,
          target: tutAnchors.btn_rest || null,
          gesture: 'tap'
        };
      }
      if (st.flipCount === 0 && !tutorial.usedSearFast && st.searTime < 26) {
        return {
          id: 'sear_speed',
          dot: 4,
          text: '点「真实1倍」可切4倍快进，临近自动停',
          bannerX: 34,
          bannerY: byS,
          bannerW: 652,
          target: tutAnchors.btn_speed || null,
          gesture: 'tap'
        };
      }
      if (st.flipCount === 0 && st.searTime < 25 && st.crust[0] < 15) {
        return {
          id: 'sear_wait_first',
          dot: 4,
          text: '大火煎出底面焦壳，约30秒后翻面',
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
          text: '点「翻面」或上划牛排，减少灰边',
          bannerX: 34,
          bannerY: byS,
          bannerW: 652,
          target: tutAnchors.btn_flip || null,
          gesture: 'tap'
        };
      }
      var flipsBeforeLower = st.thicknessMm <= 20 ? 2 : 3;
      if (!st.butterAdded && avgCrust < 45 && st.flipCount < flipsBeforeLower && core < pullTarget - 12) {
        if (st.searTime - st.lastFlipTime >= 28) {
          return {
            id: 'sear_flip_again',
            dot: 4,
            text: '再点「翻面」，勤翻面让双面焦壳均匀',
            bannerX: 34,
            bannerY: byS,
            bannerW: 652,
            target: tutAnchors.btn_flip || null,
            gesture: 'tap'
          };
        }
        return {
          id: 'sear_wait_crust',
          dot: 4,
          text: '继续煎出双面焦壳，约30秒可再翻面',
          bannerX: 34,
          bannerY: byS,
          bannerW: 652,
          target: null,
          gesture: null
        };
      }
      if (!st.butterAdded && st.panTemp > 145 && st.stovePowerW > 300) {
        return {
          id: 'sear_lower_heat',
          dot: 5,
          text: '向左滑燃气旋钮转小火，降温下黄油',
          bannerX: 34,
          bannerY: byS,
          bannerW: 652,
          target: tutAnchors.stove_knob || null,
          gesture: 'knob_left'
        };
      }
      if (!st.butterAdded && st.panTemp > 145 && st.stovePowerW <= 300) {
        if (st.searTime - st.lastFlipTime >= 45) {
          return {
            id: 'sear_flip_cool',
            dot: 5,
            text: '降温中再点「翻面」，避免单面过熟',
            bannerX: 34,
            bannerY: byS,
            bannerW: 652,
            target: tutAnchors.btn_flip || null,
            gesture: 'tap'
          };
        }
        return {
          id: 'sear_cool_wait',
          dot: 5,
          text: '等待锅温降至145℃以下再放黄油',
          bannerX: 34,
          bannerY: byS,
          bannerW: 652,
          target: tutAnchors.pan_temp || null,
          gesture: null
        };
      }
      if (!st.aromaticsAdded && !st.butterAdded && st.panTemp <= 145) {
        if (herbsMenuOpen) {
          return {
            id: 'sear_pick_herb',
            dot: 5,
            text: '点选拍蒜、百里香或迷迭香入锅',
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
          text: '锅温正好！点「香料」放蒜瓣香草',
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
          text: '点「淋油」放黄油，低温焦化更香',
          bannerX: 34,
          bannerY: byS,
          bannerW: 652,
          target: tutAnchors.btn_butter || null,
          gesture: 'tap'
        };
      }
      if (st.butterAdded && st.stovePowerW < 100 && st.panTemp < 135) {
        return {
          id: 'sear_relight_low',
          dot: 6,
          text: '锅温偏低，右滑旋钮回「小火」继续推温',
          bannerX: 34,
          bannerY: byS,
          bannerW: 652,
          target: tutAnchors.stove_knob || null,
          gesture: 'knob_right'
        };
      }
      if (st.butterAdded && tutorial.basteSimSec < 15) {
        var basteSecDisp = Math.min(15, Math.floor(tutorial.basteSimSec));
        return {
          id: 'sear_baste',
          dot: 6,
          text: '连点「淋油」或划肉勺淋热黄油（' + basteSecDisp + '/15秒）',
          bannerX: 34,
          bannerY: byS,
          bannerW: 652,
          target: tutAnchors.btn_butter || null,
          gesture: 'tap'
        };
      }
      if (st.searTime - st.lastFlipTime >= 45) {
        return {
          id: 'sear_flip_wait',
          dot: 6,
          text: '继续每45秒点「翻面」，均匀推高中心温',
          bannerX: 34,
          bannerY: byS,
          bannerW: 652,
          target: tutAnchors.btn_flip || null,
          gesture: 'tap'
        };
      }
      return {
        id: 'sear_wait_pull',
        dot: 6,
        text: '中心温接近' + pullTarget + '℃时点「起锅」',
        bannerX: 34,
        bannerY: byS,
        bannerW: 652,
        target: tutAnchors.core_temp || null,
        gesture: null
      };
    }

    if (subPhase === 'rest' && sim) {
      var stR = sim.state;
      var byR = tutAnchors.restBannerY || (safeTopY + 120);
      if (stR.restPeakReached) {
        return {
          id: 'rest_slice',
          dot: 7,
          text: '余温达峰锁汁完成！点「切开」验成果',
          bannerX: 52,
          bannerY: byR,
          bannerW: 616,
          target: tutAnchors.btn_slice || null,
          gesture: 'tap'
        };
      }
      if (!manualFastMode && !holdFastActive && !tutorial.usedRestFast) {
        return {
          id: 'rest_fast',
          dot: 7,
          text: '醒肉时余温还会上升，点「真实1倍」快进',
          bannerX: 52,
          bannerY: byR,
          bannerW: 616,
          target: tutAnchors.btn_speed || null,
          gesture: 'tap'
        };
      }
      return {
        id: 'rest_wait',
        dot: 7,
        text: '等待余温达峰自动刹车后再切开',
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
        text: '沿虚线划过或轻点牛排，逆纹斜切',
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
      ctx.fillStyle = '#FCFBF7';
      ctx.font = 'bold 19px ' + FONT_FAMILY;
      ctx.fillText('新手教学已完成 · 教程并非完美方案', tx + 18, ty + 23);

      ctx.fillStyle = 'rgba(252,251,247,0.92)';
      ctx.font = '600 16px ' + FONT_FAMILY;
      ctx.fillText('试试调火控烟、勤翻面与延长淋油，自己探索更高分', tx + 18, ty + 47);

      roundRectPath(ctx, tx + tw - 92, ty + 17, 78, 34, 17);
      ctx.fillStyle = 'rgba(252,251,247,0.22)';
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.fillStyle = '#FCFBF7';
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
      ctx.strokeStyle = 'rgba(200,90,50,' + (0.20 + pulse * 0.24).toFixed(2) + ')';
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
        ctx.strokeStyle = 'rgba(252,251,247,0.72)';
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
        ctx.strokeStyle = '#FCFBF7';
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
        ctx.strokeStyle = '#FCFBF7';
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
      ctx.fillStyle = 'rgba(200,90,50,0.32)';
      ctx.beginPath();
      ctx.arc(gx, gy, 20, 0, TAU);
      ctx.fill();
      ctx.fillStyle = PAL.accent;
      ctx.beginPath();
      ctx.arc(gx, gy, 10, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = '#FCFBF7';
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
    ctx.shadowColor = 'rgba(43,42,41,0.18)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 5;
    roundRectPath(ctx, bx, by, bw, bh, 18);
    ctx.fillStyle = 'rgba(43,42,41,0.93)';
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
    ctx.fillStyle = '#FCFBF7';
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
      ctx.fillStyle = d <= spec.dot ? PAL.accent : 'rgba(252,251,247,0.26)';
      ctx.beginPath();
      ctx.arc(dx, dy, d === spec.dot ? 4.0 : 3.0, 0, TAU);
      ctx.fill();
    }

    // 右侧「跳过」按钮（独立热区，扩大点击容错）
    roundRectPath(ctx, skipX, skipY, skipW, skipH, 16);
    ctx.fillStyle = 'rgba(252,251,247,0.14)';
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ECE8DF';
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
        ctx.fillStyle = 'rgba(72,68,64,' + a.toFixed(2) + ')';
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
      ctx.fillStyle = 'rgba(252,251,247,0.95)';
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
      } else if (subPhase === 'sear' && hit && hit.id === 'sear_steak') {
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
        sim.triggerBaste(0.6);
        basteSpoon.active = true;
        basteSpoon.timer = 0.5;
        tutorial.bastedOnce = true;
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
      if (speedBtnUsedHold) holdFastActive = false;
      else {
        manualFastMode = !manualFastMode;
        if (manualFastMode) {
          if (subPhase === 'sear') tutorial.usedSearFast = true;
          else if (subPhase === 'rest') tutorial.usedRestFast = true;
        }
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
      if (phase === 'title' || phase === 'won' || phase === 'lost') startPrep();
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
        drawSteakArt(g, 128, 126, 92, 60, { cutId: 'ribeye', imfPct: 16, crust: 60, thickMm: 30, butterGloss: true });
      } else if (keys[i] === 'enemy') {
        drawSkilletArt(g, 114, 118, 86, 'cast_iron', { stovePowerW: 1500, hasOil: true });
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
      var idealCore = st.cut.recommended_core_temp_c.ideal;

      if (!manualFastMode) manualFastMode = true;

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
        manualFastMode = true;
      } else {
        manualFastMode = false;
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

  emitPhase();
  requestAnimationFrame(frame);
})();


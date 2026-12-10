# 《你会煎牛排吗》微信小游戏 Phase 4 / Phase 5 全套提审与上线运营材料

> **正式 AppID**：`wxc3e12b424bbf9581` ｜ **构建基准**：`buildId: 4785fe6b69ee` ｜ **主包体积**：`1,689,699 B`（约 `1.61 MB`，占 `4.00 MB` 上限 `40.3%`，`warnings: []`）  
> **GitHub 仓库与在线试玩**：`ssomemax/dsh-games` ｜ https://ssomemax.github.io/dsh-games/steak-cook/

---

## 一、基础提审信息与 ≤ 20 字纯中文简介

| 提交字段 | 填写内容（直接复制使用） | 说明 |
| :--- | :--- | :--- |
| **小游戏名称** | `你会煎牛排吗` | 100% 纯中文（5 字），与游戏首页标题一字不差 |
| **小程序简称** | *留空不填* | 节省一次简称审核及改名额度，搜一搜仍展示完整名称 |
| **AppID** | `wxc3e12b424bbf9581` | 正式主体小游戏 AppID（已写入 `wx-minigame/project.config.json`） |
| **游戏类目 / 玩法形态** | 休闲模拟 / 单机游戏 | 纯单机无内购、无现金充值、无虚拟货币 |
| **屏幕方向** | 竖屏（`portrait`） | 已完成 `19.5:9` 与 `16:9` 三段式弹性安全区适配 |
| **游戏简介（推荐 · 19 字）** | `精准控火煎完美牛排，解压烹饪一口封神！` | 严格 `≤ 20` 字纯中文 |
| **上传版本备注（`--desc`）** | `沉浸式牛排烹饪模拟：精准控火煎制、静置醒肉、逆纹切开与主厨六维复盘。` | 本次上传 `1.0.0` 使用的纯中文版本简介 |

---

## 二、重提纠偏重点（针对微信审核打回原因）

1. **彻底删除不存在的系统栏目**：本作不含虚拟货币、也不含付费商城，**切勿填写「货币系统」与「商城系统」**（若后台该两栏无法删除则留空不填、不要上传截图）。系统功能只填本作真实存在且截图可见的 **3 项**：**道具系统、设置系统、自定义系统**。
2. **「01-场景」只上传纯游戏内实机截图**：移除非游戏内黑底微信加载页（旧启动页已移出 [submission-screenshots](file:///d:/Projects/SteakCook/steak-cook/wechat-release-kit/submission-screenshots)，单独存为备用 [00_备用_原生启动页.png](file:///d:/Projects/SteakCook/steak-cook/wechat-release-kit/00_备用_原生启动页.png)），`01-场景` 改用 **首页主界面 + 常规煎制主场景 + 西冷立煎油边特色场景** 共 3 张 100% 游戏内实机图。
3. **100% 所写即所见**：本稿每一段描述里提及的所有界面、按钮文字、温度与得分维度，均在同栏对应的真机截图中清晰可见，绝不跨页或超前描述未截图画面。

---

## 三、Phase 4｜微信后台「场景 / 玩法 / 系统功能」图文一一对应清单与文案

> 全套已对齐的真机提审图目录：[submission-screenshots](file:///d:/Projects/SteakCook/steak-cook/wechat-release-kit/submission-screenshots)

### 1. `01-场景`（上传这 3 张纯游戏内实机图）
- **配图目录**：[01-场景](file:///d:/Projects/SteakCook/steak-cook/wechat-release-kit/submission-screenshots/01-场景)
  1. [01_首页主界面.png](file:///d:/Projects/SteakCook/steak-cook/wechat-release-kit/submission-screenshots/01-场景/01_首页主界面.png)
  2. [02_常规煎制主场景.jpg](file:///d:/Projects/SteakCook/steak-cook/wechat-release-kit/submission-screenshots/01-场景/02_常规煎制主场景.jpg)
  3. [03_西冷立煎油边特色场景.jpg](file:///d:/Projects/SteakCook/steak-cook/wechat-release-kit/submission-screenshots/01-场景/03_西冷立煎油边特色场景.jpg)
- **直接复制填入后台「场景说明」**：
  > 游戏主场景为极简暖色调个人后厨料理台，核心包含首页灶台主视觉展示、常规平底锅煎制主场景与西冷立煎油边特色场景三类游戏内画面。首页中央展示厚重铸铁锅与正在烹煎的牛排，配有燃气环火与热气动效，下方提供「开始游戏」「新手教程」「牛排知识库」入口；进入常规煎制主场景后，屏幕上方实时呈现「锅温」「中心温」与「计时」，中央铸铁锅外圈随火力档位显示动态燃气火焰，右侧配备「热力镜」温度分布透视条与倍速按钮，下方布局「翻面」「淋油」「香料」操作键、圆形燃气旋钮及「起锅」键；在选用带厚脂肪帽的西冷部位时，玩家还可在煎制场景切换「立边 / 放平」，使用不锈钢夹将牛排竖立压在锅面炼制油边，呈现逼真的牛油起泡视觉表现。

### 2. `02-玩法`（上传这 4 张操作前→操作中→操作结果连贯图）
- **配图目录**：[02-玩法](file:///d:/Projects/SteakCook/steak-cook/wechat-release-kit/submission-screenshots/02-玩法)
  1. [01_操作前_备料擦水.png](file:///d:/Projects/SteakCook/steak-cook/wechat-release-kit/submission-screenshots/02-玩法/01_操作前_备料擦水.png)
  2. [02_操作中_翻面控火.jpg](file:///d:/Projects/SteakCook/steak-cook/wechat-release-kit/submission-screenshots/02-玩法/02_操作中_翻面控火.jpg)
  3. [03_操作结果_切面与六维结算.png](file:///d:/Projects/SteakCook/steak-cook/wechat-release-kit/submission-screenshots/02-玩法/03_操作结果_切面与六维结算.png)
  4. [04_操作结果_主厨热力学复盘.jpg](file:///d:/Projects/SteakCook/steak-cook/wechat-release-kit/submission-screenshots/02-玩法/04_操作结果_主厨热力学复盘.jpg)
- **直接复制填入后台「玩法说明」**：
  > 本作是一款纯单机牛排烹饪模拟游戏，玩家通过单手触控完成「备料处理—控火煎制—出锅结算与复盘」完整玩法流程。操作前，玩家在备料台界面使用白色厨房纸擦拭牛排表面水珠，并可自由切换「热力镜」「风干肉」备料状态后点击「下锅」；操作中，玩家在灶台通过底部圆形燃气旋钮无级调节炉火大小，使用「翻面」按钮或滑动牛排控制不锈钢牛排夹将牛排 180 度翻面使其两面均匀受热，适时结合「淋油」「香料」及「真实1倍 / 快进4倍」推进火候，当中心温度接近目标熟度时点击「起锅」结束烹调；操作结果阶段，结算页直观给出总分（如「34 分 · 近生」）与印章评级，完整展示牛排横切面熟度渐层、「中心温」「灰边」「余温」三项核心数据、趣味点评语以及「熟度、焦壳、灰边、融脂、香气、汁水」六维雷达图，点击「主厨复盘」还可免费查看「主厨热力学复盘」针对性改进建议，并支持「再煎一块」或「换肉」继续体验。

### 3. `03-系统功能`（仅填写以下 3 项，**不要填写货币系统与商城系统**）

#### ⛔ 已剔除的 2 项（后台若存在请删除或留空不填）
- `货币系统`：**删除/不填**（本作无任何游戏币/金币/点券等货币体系）
- `商城系统`：**删除/不填**（本作无付费商城、无抽卡抽奖、无商品售卖界面）

#### ✅ 1）`道具系统`（上传这 2 张）
- **配图**：
  - [01_道具系统_A_备料工具.png](file:///d:/Projects/SteakCook/steak-cook/wechat-release-kit/submission-screenshots/03-系统功能/01_道具系统_A_备料工具.png)
  - [01_道具系统_B_香料热力镜与快进.jpg](file:///d:/Projects/SteakCook/steak-cook/wechat-release-kit/submission-screenshots/03-系统功能/01_道具系统_B_香料热力镜与快进.jpg)
- **直接复制填入后台「道具系统」说明**：
  > 玩家在烹饪流程中可免费使用各类厨房辅助工具与调味道具。备料阶段可使用「厨房纸」擦除牛排表面水珠，开启「热力镜」开关即可在煎制时通过右侧纵向温度透视条实时观察表层与中心温场变化，开启「风干肉」则可体验低水分表皮煎制效果；煎制阶段点击绿色「香料」键可展开风味辅料栏，自由添加或取消「拍蒜」「百里香」「迷迭香」并配合「淋油」与「快进4倍」辅助工具控制出锅时机，所有工具与调味辅料均无需解锁付费即可直接使用。

#### ✅ 2）`设置系统`（上传这 2 张）
- **配图**：
  - [02_设置系统_A_首页全局静音.png](file:///d:/Projects/SteakCook/steak-cook/wechat-release-kit/submission-screenshots/03-系统功能/02_设置系统_A_首页全局静音.png)
  - [02_设置系统_B_局内静音重开与倍速.jpg](file:///d:/Projects/SteakCook/steak-cook/wechat-release-kit/submission-screenshots/03-系统功能/02_设置系统_B_局内静音重开与倍速.jpg)
- **直接复制填入后台「设置系统」说明**：
  > 游戏在首页及烹饪局内右上角均设有清晰易触控的系统控制入口。玩家点击「小喇叭」静音图标可随时一键关闭或恢复游戏背景音乐与煎制音效；局内「环形箭头」重开按钮支持一键重置当前局重来；同时玩家可在局内点按「真实1倍 / 快进4倍」切换烹饪时间流速（右上显示「快进中 · 四倍」状态胶囊），满足不同节奏的游玩偏好。

#### ✅ 3）`自定义系统`（自由选材配置与牛排知识库图鉴，上传这 2 张）
- **配图**：
  - [03_自定义系统_A_自由选材配置.png](file:///d:/Projects/SteakCook/steak-cook/wechat-release-kit/submission-screenshots/03-系统功能/03_自定义系统_A_自由选材配置.png)
  - [03_自定义系统_B_牛排知识库图鉴.jpg](file:///d:/Projects/SteakCook/steak-cook/wechat-release-kit/submission-screenshots/03-系统功能/03_自定义系统_B_牛排知识库图鉴.jpg)
- **直接复制填入后台「自定义系统」说明**：
  > 玩家可在选材配置页与「牛排知识库」图鉴中自由自定义每局烹饪方案。选材配置页提供五大独立选项轨道，支持自由组合「部位（菲力、眼肉、西冷、板腱）」「分级（澳洲M3级、澳洲M6级、澳洲M9级）」「厚度（20毫米、30毫米、40毫米）」「锅具（铸铁锅、不粘锅、不锈钢锅）」「底油（菜籽油、橄榄油、无油干煎）」，上方锅具会实时同步预览对应肉块形态与底油效果；在「牛排知识库」内按「部位」「等级厚度」「锅具底油」「满分节奏」分类展示各食材特性与推荐参数，点击任意部位卡片上的「按此选材」按钮即可一键套用该方案进入制作。

---

## 四、Phase 5｜搜一搜运营素材清单与上线放量节奏

### 1. 已生成的无胶囊运营素材清单（位于 [wechat-release-kit](file:///d:/Projects/SteakCook/steak-cook/wechat-release-kit)，不计入 `wx-minigame/` 4 MB 主包）

| 素材类型 | 文件路径 | 实测尺寸 | 实测体积 | 规范核验 |
| :--- | :--- | :---: | :---: | :--- |
| **搜一搜通用封面** | [search_cover_650x250.jpg](file:///d:/Projects/SteakCook/steak-cook/wechat-release-kit/search_cover_650x250.jpg) | `650×250 px` | `10.0 KB` (`10,216 B`) | 直角无圆角、`<= 80 KB`、零文字/Logo/遮罩、左侧 `216px` 纯净留白、主体居右 `434×250` |
| **竖版推广图 1（煎制控火）** | [promo_portrait_01_sear.jpg](file:///d:/Projects/SteakCook/steak-cook/wechat-release-kit/promo_portrait_01_sear.jpg) | `720×1280 px` | `61.9 KB` (`63,432 B`) | `<= 200 KB`、无微信胶囊、全中文 |
| **竖版推广图 2（逆纹切开）** | [promo_portrait_02_slice.jpg](file:///d:/Projects/SteakCook/steak-cook/wechat-release-kit/promo_portrait_02_slice.jpg) | `720×1280 px` | `32.5 KB` (`33,230 B`) | `<= 200 KB`、无微信胶囊、全中文 |
| **竖版推广图 3（结算复盘）** | [promo_portrait_03_result.jpg](file:///d:/Projects/SteakCook/steak-cook/wechat-release-kit/promo_portrait_03_result.jpg) | `720×1280 px` | `70.8 KB` (`72,510 B`) | `<= 200 KB`、无微信胶囊、`94 分 · A+` 高光表现 |
| **横版推广图 1（精准控火）** | [promo_landscape_01_sear.jpg](file:///d:/Projects/SteakCook/steak-cook/wechat-release-kit/promo_landscape_01_sear.jpg) | `1280×720 px` | `77.5 KB` (`79,382 B`) | `<= 200 KB`、无微信胶囊、左文右机编辑风排版 |
| **横版推广图 2（醒肉切开）** | [promo_landscape_02_slice.jpg](file:///d:/Projects/SteakCook/steak-cook/wechat-release-kit/promo_landscape_02_slice.jpg) | `1280×720 px` | `66.6 KB` (`68,161 B`) | `<= 200 KB`、无微信胶囊、左机右文视觉切换 |
| **横版推广图 3（六维复盘）** | [promo_landscape_03_result.jpg](file:///d:/Projects/SteakCook/steak-cook/wechat-release-kit/promo_landscape_03_result.jpg) | `1280×720 px` | `78.8 KB` (`80,739 B`) | `<= 200 KB`、无微信胶囊、二十层切面与雷达图焦点 |

### 2. 上线后变现节奏
1. 过审上线后分享种子用户满 `100 UV`，缴纳 `¥30/年` 个人主体微信认证费开通流量主；
2. 将激励视频 `adunit-xxx` 填入 `wx-config.js` 的 `adUnitIds.default` 发布小版本即可无缝接通「主厨热力学复盘」激励变现；
3. 观察首局完成率与复玩表现稳定后，于上线 **90 天窗口期内** 择机激活微信小游戏官方 **「新游种子计划」**。

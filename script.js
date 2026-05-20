const spots = [
  {
    name: "上翁哨油菜花田",
    season: "春季",
    location: "贵州省黔东南州施秉县",
    period: "3 月至 4 月",
    image:
      "https://images.unsplash.com/photo-1525468568166-6f2cd17c7ec9?auto=format&fit=crop&w=900&q=78",
    tags: ["花田", "河谷", "乡村"],
    highlight: "山地田园、油菜花、河谷春色、苗乡村落周边自然景观。",
    quietReason:
      "相比罗平、婺源等全国性赏花目的地，游客关注度更低，更适合安静赏花和乡野漫步。",
    development: "以乡村田园和周边自然环境为主，商业化程度较低，配套相对基础。",
    people: "喜欢春季花田、乡村慢旅行、轻摄影的普通游客。",
    transport: "建议从凯里、镇远或施秉县城中转，自驾或包车更灵活。",
    safety: "不要进入未允许进入的农田；雨后乡村道路湿滑，注意行车和步行安全。"
  },
  {
    name: "坡山村",
    season: "春季",
    location: "安徽省黄山市歙县",
    period: "3 月至 4 月",
    image:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=78",
    tags: ["云海", "梯田", "山村"],
    highlight: "云海、山村、梯田、油菜花、皖南山地春景。",
    quietReason:
      "相比宏村、西递、婺源等热门皖南目的地，坡山村游客密度更低，旅行节奏更安静。",
    development: "村落和观景点开发程度有限，保留山地村落和田园景观。",
    people: "喜欢山村云海、轻徒步和摄影的游客。",
    transport: "建议从歙县县城自驾或包车前往，山路较多。",
    safety: "清晨看云海需注意低温和山路能见度；不建议夜间走陌生山路。"
  },
  {
    name: "屏南鸳鸯溪周边",
    season: "春季",
    location: "福建省宁德市屏南县",
    period: "3 月至 5 月",
    image:
      "https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=900&q=78",
    tags: ["峡谷", "溪流", "瀑布"],
    highlight: "峡谷、溪流、瀑布、山地森林、春季湿润植被。",
    quietReason: "相比武夷山、太姥山等福建热门自然目的地，屏南山地峡谷线路更低调。",
    development: "核心景区有基础游览设施，周边村落和自然区域开发度较低。",
    people: "喜欢峡谷、瀑布、森林步道的普通游客。",
    transport: "建议从宁德、福州或屏南县城中转，自驾便利度更高。",
    safety: "雨季溪流水位变化快，只走开放步道，不进入未开放河道和峡谷。"
  },
  {
    name: "茂兰喀斯特森林",
    season: "夏季",
    location: "贵州省黔南州荔波县",
    period: "6 月至 8 月",
    image:
      "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=900&q=78",
    tags: ["森林", "喀斯特", "避暑"],
    highlight: "喀斯特森林、溪流、峰丛、洞穴、湿润山地生态。",
    quietReason: "荔波游客多集中在小七孔，茂兰更偏自然保护和森林体验，游客密度相对低。",
    development: "保留较强原生森林感，配套不如成熟热门景区密集。",
    people: "喜欢森林避暑、自然观察、轻徒步的游客。",
    transport: "建议从荔波县城自驾、包车或参加合规当地向导线路。",
    safety: "只走开放路线；夏季注意暴雨、落石、蚊虫和湿滑路面。"
  },
  {
    name: "小溪国家级自然保护区周边",
    season: "夏季",
    location: "湖南省湘西州永顺县",
    period: "6 月至 8 月",
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=78",
    tags: ["森林", "峡谷", "溪流"],
    highlight: "原始次生林、峡谷、溪流、峰林地貌、清凉山地气候。",
    quietReason: "湘西游客多集中在凤凰、芙蓉镇、张家界，小溪周边自然旅行关注度更低。",
    development: "保护区属性强，开放游览范围有限，整体商业开发较少。",
    people: "喜欢森林避暑、安静山地环境的游客。",
    transport: "建议从永顺县城或芙蓉镇方向自驾前往，提前确认开放范围。",
    safety: "保护区内不得擅自进入未开放区域；夏季山区天气变化快，避免暴雨天进山。"
  },
  {
    name: "大九湖湿地周边",
    season: "夏季",
    location: "湖北省神农架林区",
    period: "6 月至 8 月",
    image:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=78",
    tags: ["湿地", "湖泊", "晨雾"],
    highlight: "高山湿地、草甸、晨雾、湖泊、森林。",
    quietReason: "神农架游客更集中在神农顶等核心景点，大九湖清晨和非节假日体验更安静。",
    development: "有景区接驳和基础设施，但自然景观完整度较高，商业干扰相对有限。",
    people: "喜欢避暑、湿地、晨雾摄影和轻松步行的游客。",
    transport: "建议自驾至游客中心后按景区规定换乘接驳。",
    safety: "高海拔早晚温差大；湿地内不得离开栈道；雾天驾驶需降低车速。"
  },
  {
    name: "党岭村及周边",
    season: "秋季",
    location: "四川省甘孜州丹巴县",
    period: "10 月至 11 月",
    image:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=78",
    tags: ["彩林", "雪山", "山谷"],
    highlight: "彩林、雪山、海子、藏寨、山谷秋色。",
    quietReason: "相比稻城亚丁、四姑娘山等川西热门目的地，党岭游客量相对更低。",
    development: "村落和道路配套较基础，自然环境保留度较高。",
    people: "有高原旅行经验、接受较长车程的普通游客。",
    transport: "建议从丹巴县城自驾或包车前往，避开雨雪天气。",
    safety: "高原地区注意保暖和高反；不推荐进入未开放海子线路或进行高强度徒步。"
  },
  {
    name: "南太行王莽岭周边村落",
    season: "秋季",
    location: "山西省晋城市陵川县",
    period: "9 月至 10 月",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=78",
    tags: ["峡谷", "绝壁", "云海"],
    highlight: "太行山峡谷、绝壁、云海、秋季山林。",
    quietReason: "相比云台山、太行大峡谷等热门目的地，陵川南太行部分村落和观景点游客更少。",
    development: "有基础道路和景区设施，但周边自然村落开发较少。",
    people: "喜欢山地公路、峡谷景观、短途自驾的游客。",
    transport: "建议从晋城、陵川方向自驾，关注山区道路情况。",
    safety: "不在悬崖边拍照停留；山路弯多，雨雾天谨慎驾驶。"
  },
  {
    name: "念湖",
    season: "秋季",
    location: "云南省曲靖市会泽县",
    period: "10 月至 11 月",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=78",
    tags: ["湖泊", "草甸", "观鸟"],
    highlight: "高原湖泊、草甸、候鸟、晨雾、开阔山地。",
    quietReason: "相比洱海、泸沽湖、普者黑等云南热门水域，念湖知名度更低，商业开发更轻。",
    development: "整体配套较基础，以自然观鸟和湖岸风景为主。",
    people: "喜欢湖泊、观鸟、安静摄影的游客。",
    transport: "建议从会泽县城自驾前往，提前确认道路和停车点。",
    safety: "不靠近湿滑湖岸和鸟类栖息核心区域；尊重保护区管理要求。"
  },
  {
    name: "库尔滨雾凇",
    season: "冬季",
    location: "黑龙江省伊春市逊克县",
    period: "12 月至次年 2 月",
    image:
      "https://images.unsplash.com/photo-1483664852095-d6cc6870702d?auto=format&fit=crop&w=900&q=78",
    tags: ["雾凇", "林海", "冰雪"],
    highlight: "雾凇、河谷、林海、北方冰雪景观。",
    quietReason: "相比哈尔滨冰雪大世界、雪乡等热门冬季目的地，库尔滨更偏自然雾凇观赏。",
    development: "配套相对基础，景观依赖自然天气条件，商业化程度较低。",
    people: "喜欢自然雪景、雾凇摄影、安静冬季旅行的游客。",
    transport: "建议从伊春或黑河方向中转，自驾需具备冰雪路面经验，也可选择当地合规包车。",
    safety: "冬季极寒，必须准备防寒装备；冰雪路面谨慎驾驶；不要踏入不明冰面。"
  },
  {
    name: "荣成天鹅湖及海岸",
    season: "冬季",
    location: "山东省威海市荣成市",
    period: "12 月至次年 2 月",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=78",
    tags: ["海岸", "观鸟", "潟湖"],
    highlight: "海岸、天鹅越冬、潟湖、冬季海风景观。",
    quietReason: "相比三亚、厦门等冬季海滨热门地，荣成冬季更安静，以自然观鸟和海岸景观为主。",
    development: "有基础观景和交通配套，但整体商业密度较低。",
    people: "喜欢海岸、观鸟、轻松自驾和冬季慢旅行的游客。",
    transport: "可从威海、荣成城区自驾或打车前往主要观鸟点。",
    safety: "保持观鸟距离，不投喂野生动物；冬季海边风大，注意防寒和防滑。"
  },
  {
    name: "阿尔山不冻河周边",
    season: "冬季",
    location: "内蒙古自治区兴安盟阿尔山市",
    period: "12 月至次年 2 月",
    image:
      "https://images.unsplash.com/photo-1517299321609-52687d1bc55a?auto=format&fit=crop&w=900&q=78",
    tags: ["雪原", "林海", "不冻河"],
    highlight: "雪原、林海、不冻河、火山地貌、冬季雾气。",
    quietReason: "阿尔山夏秋更受关注，冬季游客相对少，适合体验安静林海雪景。",
    development: "核心景区有基础设施，但冬季整体商业活动较少，自然景观占比高。",
    people: "喜欢林海雪原、冬季摄影和低温自然景观的游客。",
    transport: "可从阿尔山市区自驾或包车前往，冬季需确认道路开放。",
    safety: "低温和冰雪道路风险高；不进入封闭林区；提前确认景区冬季开放和接驳安排。"
  }
];

const grid = document.querySelector("#spotGrid");
const emptyState = document.querySelector("#emptyState");
const searchInput = document.querySelector("#spotSearch");
const tabs = [...document.querySelectorAll("[data-season]")];
const dialog = document.querySelector("#spotDialog");
const closeDialogButton = document.querySelector(".dialog-close");

let activeSeason = "all";

function renderSpots() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = spots.filter((spot) => {
    const seasonMatch = activeSeason === "all" || spot.season === activeSeason;
    const queryText = [
      spot.name,
      spot.location,
      spot.season,
      spot.period,
      spot.highlight,
      spot.tags.join(" ")
    ]
      .join(" ")
      .toLowerCase();

    return seasonMatch && (!query || queryText.includes(query));
  });

  grid.innerHTML = filtered.map(createSpotCard).join("");
  emptyState.hidden = filtered.length > 0;

  grid.querySelectorAll("[data-spot]").forEach((button) => {
    button.addEventListener("click", () => openSpot(button.dataset.spot));
  });
}

function createSpotCard(spot) {
  const tags = spot.tags.map((tag) => `<span class="tag">${tag}</span>`).join("");

  return `
    <article class="spot-card">
      <img class="spot-image" src="${spot.image}" alt="${spot.name}自然风景" loading="lazy">
      <div class="spot-body">
        <div class="spot-meta">
          <span class="tag">${spot.season}</span>
          <span class="tag">${spot.period}</span>
        </div>
        <h3>${spot.name}</h3>
        <p>${spot.location}</p>
        <p>${spot.highlight}</p>
        <div class="spot-meta">${tags}</div>
        <button class="detail-button" type="button" data-spot="${spot.name}">查看详情</button>
      </div>
    </article>
  `;
}

function openSpot(name) {
  const spot = spots.find((item) => item.name === name);
  if (!spot) return;

  document.querySelector("#dialogImage").src = spot.image;
  document.querySelector("#dialogImage").alt = `${spot.name}自然风景`;
  document.querySelector("#dialogSeason").textContent = `${spot.season} · ${spot.period}`;
  document.querySelector("#dialogTitle").textContent = spot.name;
  document.querySelector("#dialogLocation").textContent = spot.location;
  document.querySelector("#dialogDetails").innerHTML = `
    <dt>自然看点</dt><dd>${spot.highlight}</dd>
    <dt>冷门原因</dt><dd>${spot.quietReason}</dd>
    <dt>开发度说明</dt><dd>${spot.development}</dd>
    <dt>适合人群</dt><dd>${spot.people}</dd>
    <dt>交通方式</dt><dd>${spot.transport}</dd>
    <dt>安全注意</dt><dd>${spot.safety}</dd>
  `;

  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  }
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    activeSeason = tab.dataset.season;
    tabs.forEach((item) => item.classList.toggle("is-active", item === tab));
    renderSpots();
  });
});

searchInput.addEventListener("input", renderSpots);
closeDialogButton.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    dialog.close();
  }
});

renderSpots();

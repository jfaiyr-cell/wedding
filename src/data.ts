export interface TableInfo {
  id: number;
  slug: string;  // URL路径标识
  theme: string;
  name: string;
  creator: string;
  story: string;
  welcome: string;
  imageSeed: string;
  imageUrl?: string;
}

export const tables: TableInfo[] = [
  {
    id: 1,
    slug: "紫羅蘭",
    theme: "公館美學",
    name: "《紫羅蘭》",
    creator: "周瘦鵑",
    story: "周瘦鵑先生為「鴛鴦蝴蝶派」大家，他一生鍾愛紫羅蘭，以此花寓意永恆與高潔。該刊物格調幽雅，是民國公館派文學與家庭美學的象徵。",
    welcome: "公館花開，永誌真愛。願與至親共敘天倫，見證良緣。",
    imageSeed: "violet",
    imageUrl: "紫罗兰.jpg"
  },
  {
    id: 2,
    slug: "萬象",
    theme: "滬上風華",
    name: "《萬象》",
    creator: "柯靈 / 張愛玲",
    story: "創刊於四十年代上海，是海派文學的巔峰。名字取自「萬象更新」，柯靈先生在此匯聚了張愛玲等才子佳人，描繪了最地道、精緻的滬上生活。",
    welcome: "萬象更新，海上舊夢。願席間觥籌交錯，共賞海派繁華。",
    imageSeed: "shanghai",
    imageUrl: "万象.jpg"
  },
  {
    id: 3,
    slug: "京華煙雲",
    theme: "家族傳承",
    name: "《京華煙雲》",
    creator: "林語堂",
    story: "幽默大師林語堂之巔峰巨著。林先生晚年定居台灣，深受敬仰。作品描寫民國大家族的傳承與風骨，展現了中華傳統家庭的智慧與堅韌。",
    welcome: "京華風骨，煙雲傳情。跨越山海而來，至親血脈相依。",
    imageSeed: "family",
    imageUrl: "京华烟云.jpg"
  },
  {
    id: 4,
    slug: "玲瓏",
    theme: "摩登名媛",
    name: "《玲瓏》",
    creator: "林澤蒼",
    story: "三十年代上海名媛最愛的時尚刊物。雜誌推崇女性獨立與時髦生活，鼓勵女孩們心思玲瓏、活出自我，是民國名媛友誼的視覺縮影。",
    welcome: "心思玲瓏，名媛雅趣。願姐妹情誼如畫，永遠閃耀摩登。",
    imageSeed: "fashion",
    imageUrl: "玲珑.jpg"
  },
  {
    id: 5,
    slug: "學衡",
    theme: "中西合璧",
    name: "《學衡》",
    creator: "吳宓 / 梅光迪",
    story: "民國學術界的硬核刊物，主張「昌明國粹，融化新知」。吳宓先生等大家以此守護學術風骨，代表了中西合璧、嚴謹求真的最高治學理想。",
    welcome: "格物致知，理則追求。致敬學術高峰，共話理科浪漫。",
    imageSeed: "library",
    imageUrl: "学衡.jpg"
  },
  {
    id: 6,
    slug: "新月",
    theme: "新月詩派",
    name: "《新月》",
    creator: "徐志摩 / 聞一多",
    story: "由清華才子們發起的唯美派流派。追求詩歌的建築美與理想主義，代表了清華文人清澈、純粹且高潔的精神世界。",
    welcome: "志趣高遠，理想長存。如新月般清澈，照亮同窗歲月。",
    imageSeed: "moon",
    imageUrl: "新月.jpg"
  },
  {
    id: 7,
    slug: "宇宙風",
    theme: "閒適靈性",
    name: "《宇宙風》",
    creator: "林語堂",
    story: "林語堂先生創辦，倡導「幽默、閒適、靈性」。這本雜誌代表了一種看透世事後的豁達與自由，非常契合內心世界豐富、志趣相投的摯友。",
    welcome: "靈魂自由，廣袤無垠。於宇宙清風中，偶遇平生知己。",
    imageSeed: "wind",
    imageUrl: "宇宙风.jpg"
  },
  {
    id: 8,
    slug: "友聲",
    theme: "同窗情誼",
    name: "《友聲》",
    creator: "清華等校友刊物",
    story: "取自《詩經》「嚶其鳴矣，求其友聲」。民國時期各大名校校友會皆以此命名，專門刊登同窗近況，是橫跨半個世紀的純真情誼見證。",
    welcome: "嚶其鳴矣，求其友聲。感謝同窗相伴，一生肝膽相照。",
    imageSeed: "friends",
    imageUrl: "友声.jpg"
  }
];

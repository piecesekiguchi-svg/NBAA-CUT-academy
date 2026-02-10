import { 
  BookOpen, 
  Camera, 
  Calendar, 
  Video, 
  Moon, 
  Ticket, 
  Award, 
  CreditCard, 
  ShieldCheck, 
  ShoppingBag 
} from 'lucide-react';

export const PAYMENT_URL = "https://app.memberpay.jp/dashboard/page/design";

export const FEATURES = [
  {
    id: 1,
    title: "NBA Basic Program",
    subtitle: "ベーシックを正しい順番で学ぶカリキュラム",
    description: [
      "基礎の理解",
      "動きの理解",
      "似合わせの理解",
      "この流れで技術が着実に積み上がるようレッスン内容と順番を丁寧に設計しています。",
      "迷わず学べる、正しく積み上がる、そのためのベーシック教材です。"
    ],
    icon: <BookOpen className="w-8 h-8 text-nba-gold" />
  },
  {
    id: 2,
    title: "NBA Cut Check Up day",
    subtitle: "毎日添削を実施してます",
    description: [
      "提出してもらったカット写真や動画をもとに、角度・ブロッキング・量感・アウトライン・似合わせ等をチェック。",
      "普段は気づきにくい技術のズレを言語化してフィードバックします。",
      "一人では見えない部分がクリアになり技術が一番伸びるコンテンツです。"
    ],
    icon: <Camera className="w-8 h-8 text-nba-gold" />
  },
  {
    id: 3,
    title: "NBA Monthly Drill",
    subtitle: "この月はこれだけやれば上手くなる月間カリキュラム",
    description: [
      "今月のテーマ、練習課題、意識ポイント、おすすめ動画一覧を提供。",
      "学ぶ順番に迷う時間をゼロにして、今やるべきことだけを明確にします。"
    ],
    icon: <Calendar className="w-8 h-8 text-nba-gold" />
  },
  {
    id: 4,
    title: "Ask Matsuda Live",
    subtitle: "リアルタイム質問ライブ",
    description: [
      "サロンワークの悩み、似合わせの考え方、技術の細かいポイント、カウンセリングの迷い、トラブル対処。",
      "その場で質問してその場で答えます。",
      "明日のサロンワークが変わるライブです。"
    ],
    icon: <Video className="w-8 h-8 text-nba-gold" />
  },
  {
    id: 5,
    title: "NBA 練習会 Night",
    subtitle: "オンライン営業後練習会",
    description: [
      "Zoomをつないで各自が自由に練習。",
      "ウィッグを切ってもOK、パーツ練習だけでもOK、質問だけの参加もOK。",
      "僕が順番に回ってコメントする夜練スタイル。",
      "サロンでも学校でもない第三の練習場所です。"
    ],
    icon: <Moon className="w-8 h-8 text-nba-gold" />
  },
  {
    id: 6,
    title: "NBA Priority Pass",
    subtitle: "リアルセミナーとイベントの優先案内",
    description: [
      "一般公開より早い先行案内。",
      "会員限定の特別枠。",
      "優先申込リンク。",
      "人気セミナーを確実に取りたい人にとって最大のメリットになります。"
    ],
    icon: <Ticket className="w-8 h-8 text-nba-gold" />
  },
  {
    id: 7,
    title: "NBA Master Challenge",
    subtitle: "月一回の技術審査テスト",
    description: [
      "全16スタイルを基準に沿って正確に切れるかをチェック。",
      "審査はあえて厳しめ。角度の甘さ、ブロッキングのズレ、量感のムラ、ラインの乱れ、シルエットの崩れを細部まで見ます。",
      "だからこそクリアした瞬間の達成感は段違い。"
    ],
    icon: <Award className="w-8 h-8 text-nba-gold" />
  },
  {
    id: 8,
    title: "成長が見える仕組み",
    subtitle: "デジタル会員証を交付",
    description: [
      "NBA online advance専用のデジタル会員証を発行します。",
      "テスト合格でスター付与。",
      "Master Challengeに合格するごとに会員証にスターが追加されます。",
      "努力と成長が目に見える形で残ります。"
    ],
    icon: <CreditCard className="w-8 h-8 text-nba-gold" />
  },
  {
    id: 9,
    title: "全スタイル合格特典",
    subtitle: "NBA認定バッジをプレゼント",
    description: [
      "16スタイル全てをクリアした方にはSNSプロフィールに使用できるNBA認定バッジをプレゼント。",
      "技術をやり切った証として堂々と掲げてください。"
    ],
    icon: <ShieldCheck className="w-8 h-8 text-nba-gold" />
  },
  {
    id: 10,
    title: "NBA Preferred Store",
    subtitle: "商材をお得に仕入れられる会員限定制度",
    description: [
      "シザー、シザーケア用品、スタイリング剤、アイロン、練習用ウィッグなど。",
      "現場で使うアイテムを通常より安く仕入れることができます。",
      "プロ美容師の負担を減らし、技術向上に集中できる環境を整えます。"
    ],
    icon: <ShoppingBag className="w-8 h-8 text-nba-gold" />
  }
];

export const MESSAGE_TEXT = [
  "郊外やからチャンスがないと思ってた",
  "情報が遅い",
  "人が集まらない",
  "刺激が少ない",
  "そう思ってた時期",
  "僕にもあった",
  "でも今は",
  "奈良でサロンワークをしながら",
  "全国でセミナーをさせてもらってる",
  "特別なことは何もしてない",
  "派手なこともしてない",
  "ただ",
  "目の前のお客様と",
  "目の前の技術から",
  "逃げなかった",
  "郊外は不利なんじゃない",
  "甘えられる環境なだけ",
  "郊外でも",
  "積み上げてきた技術は",
  "ちゃんと外に届く",
  "静かな場所で",
  "誰にも見られてないと思ってる時間こそ",
  "いちばん見られてる",
  "郊外か 都会かじゃない",
  "本気か そうじゃないか"
];
# KotoTap

小学生の子ども向け、英単語・英文タップ式ルックアップアプリ。

- 画面に英文を貼り付ける → 読書モードで表示
- どの単語もタップ可 → 下からパネルが開き、**日本語訳 ＋ やさしい英語の説明** が出る
- 「文」タブに切り替えると、その文まるごと日英両方で解説
- 🦉 Hoppi / 🐉 Drago の 2 キャラクター、それぞれ別のボイスで英語・日本語を読み上げ
- 調べた単語は自動でマイ単語帳に保存（localStorage、`lib/storage.ts`）

設計の全体像は [`DESIGN.md`](./DESIGN.md) を見てください。

## 技術スタック

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS
- Google Gemini (`gemini-pro-latest`)
- ブラウザ Web Speech API（英日両対応）
- localStorage で履歴と単語帳を保存

## セットアップ

### 1. 依存インストール

```bash
cd KotoTap
npm install
```

### 2. Gemini API キーを設定

Google AI Studio で API キーを取得し、`.env.local` を作成：

```bash
cp .env.example .env.local
# 中の GEMINI_API_KEY= を自分のキーに置き換え
```

### 3. ローカル起動

```bash
npm run dev
# http://localhost:3000
```

### 4. 型チェック（任意）

```bash
npm run typecheck
```

## ディレクトリ構成

```
KotoTap/
├── app/
│   ├── layout.tsx              # ルートレイアウト + Google Fonts
│   ├── page.tsx                # ホーム（英文入力）
│   ├── read/page.tsx           # 読書モード
│   ├── globals.css
│   └── api/explain/route.ts    # Gemini 呼び出し
├── components/
│   ├── CharacterToggle.tsx     # 🦉/🐉 切り替え
│   ├── ExplainPanel.tsx        # 単語/文の説明オーバーレイ
│   ├── Header.tsx              # ヘッダー
│   ├── LangToggle.tsx          # UI 言語 JA/EN 切替
│   ├── LevelPicker.tsx         # 英語レベル選択
│   ├── Mascot.tsx              # キャラクター表示
│   ├── SoundToggle.tsx         # 音声 ON/OFF
│   └── TappableText.tsx        # 単語タップ可能テキスト
├── lib/
│   ├── characters.ts           # Hoppi / Drago 定義 + localStorage
│   ├── gemini.ts               # Gemini ラッパー（JSON mode + リペア）
│   ├── i18n.ts                 # UI 翻訳 JA/EN
│   ├── levels.ts               # 英語レベル定義
│   ├── prompts.ts              # Gemini プロンプト生成
│   ├── sounds.ts               # ミュート + タップ効果音
│   ├── speech.ts               # Web Speech API ラッパー
│   └── storage.ts              # localStorage（履歴 + 単語帳）
├── public/
├── DESIGN.md
├── README.md
├── package.json
├── tsconfig.json
├── next.config.mjs
├── postcss.config.mjs
├── tailwind.config.ts
├── .env.example
└── .gitignore
```

## API

### `POST /api/explain`

単語または文を説明するエンドポイント。

**Body**
```json
{
  "query": "discover",
  "type": "word",
  "level": "confident",
  "sentence": "They discovered a hidden cave.",
  "passage": "optional wider context"
}
```

- `type`: `"word"` or `"sentence"`
- `level`: `"young"` (7-8歳) / `"confident"` (9-10歳) / `"advanced"` (11歳+)
- `sentence`: 単語モード用、単語が入っていた文
- `passage`: 任意、より広い文脈

**Response**

単語モード:
```json
{
  "ok": true,
  "type": "word",
  "result": {
    "term": "discover",
    "part_of_speech": "verb",
    "furigana_katakana": "ディスカバー",
    "translation_ja": "見つける",
    "definition_en_simple": "to find something for the first time",
    "example_en": "I discovered a new song yesterday.",
    "example_ja": "きのう 新しい曲を見つけたよ。",
    "also_known_as_ja": "発見する, 気づく"
  }
}
```

文モード:
```json
{
  "ok": true,
  "type": "sentence",
  "result": {
    "original": "They discovered a hidden cave.",
    "translation_ja_natural": "かれらは かくれた どうくつを見つけた。",
    "translation_ja_literal": "彼らは 隠された 洞窟を 発見した。",
    "simpler_en": "They found a cave that was hidden.",
    "explanation_ja": "だれかが、前はだれも知らなかった場所を見つけた、という文だよ。",
    "key_words": [
      { "term": "discovered", "translation_ja": "見つけた", "definition_en_simple": "found something new" },
      { "term": "hidden", "translation_ja": "かくれた", "definition_en_simple": "not easy to see" },
      { "term": "cave", "translation_ja": "どうくつ", "definition_en_simple": "a big hole inside a rock" }
    ]
  }
}
```

## デプロイ（Vercel）

1. GitHub にプッシュ
2. Vercel で Import Project
3. 環境変数 `GEMINI_API_KEY` を設定
4. Deploy

## ロードマップ

- [x] Phase 1: 設計書 + プロジェクト雛形
- [ ] Phase 2: ローカルで動作確認、プロンプトチューニング
- [ ] Phase 3: スタイリング仕上げ、音声・アニメ
- [ ] Phase 4: マイ単語帳画面、Vercel デプロイ
- [ ] Phase 5: 実際に子供に使ってもらいフィードバック

拡張候補は `DESIGN.md` §8 を参照。

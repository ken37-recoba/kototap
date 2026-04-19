# KotoTap — 設計書

小学生の子供が英単語や英文の意味を**日本語と英語の両方**で理解できる、タップ式の学習アプリ。

## 1. コンセプト

- **対象**: 現在 10 / 9 / 7 歳の子供。マレーシアのインターナショナルスクールに通っており、日常英語はおおむね理解できる。
- **解決する課題**: 読書や宿題で知らない単語・文に出会ったとき、手軽に「日本語訳＋やさしい英語の説明」を得たい。
- **設計思想**: 既存の「勉強アプリ」（ai_test_prep/next_app）の UX を踏襲しつつ、機能を**単語・文ルックアップ一点**に絞ったシンプル版。

## 2. 主要な画面

### 2.1 ホーム画面（`/`）

- 大きな入力欄に英文を直接入力 or ペースト
- 「Read（読む）」ボタンで読書モードへ
- 過去に読んだ文が履歴として表示される（最大 10 件、localStorage 保存）
- ヘッダー右上：🦉/🐉 キャラクター切替、🔊 音声 ON/OFF、🇯🇵/🇬🇧 UI 言語切替

### 2.2 読書モード（`/read`）

- 入力された英文が大きめフォントで表示
- すべての単語がタップ可能（`TappableText`）
- 下部に固定の「説明パネル」トリガー、単語タップでシートが下から出る
- 戻るボタンでホームへ

### 2.3 説明パネル（オーバーレイ）

タップした単語／文を以下の形式で表示。

**単語タブ**
- 単語（大きく、発音ボタン付き）
- カタカナふりがな（ON/OFF 可）
- 🇯🇵 日本語訳（短く一言）
- 🇬🇧 English (kid-friendly)：子供でも読める短い英語の説明
- Example：英語例文 ＋ 日本語訳

**文タブ**
- 元の文（発音ボタン付き）
- 🇯🇵 日本語訳（意訳＋直訳）
- 🇬🇧 Simpler English：もっと簡単な英語で言い換え
- キーワード 2〜4 語（単語タブに飛べる）

### 2.4 マイ単語帳（`/vocab`、後回し可）

- 調べた単語が自動保存される（localStorage）
- シャッフル・フラッシュカード式に復習できる
- 記憶度（☆1〜3）を簡易スワイプで記録

## 3. データフロー

```
ユーザー入力
  → app/page.tsx で localStorage に保存
  → /read?id=<hash> で読書モードへ
TappableText で単語タップ
  → CustomEvent "app:explain" で ExplainPanel へ
  → POST /api/explain
      body: { query, type: "word"|"sentence", sentence, passage, level }
  → route.ts が lib/prompts.ts でプロンプトを組み立て
  → lib/gemini.ts で Gemini API 呼び出し（JSON mode）
  → JSON 結果を返す
  → ExplainPanel が表示、localStorage の単語帳に自動追記
```

## 4. Gemini プロンプト設計

### 4.1 単語モード
入力: `word`、`sentence`（文脈）、`level`（"beginner"|"intermediate"|"advanced"）

出力 JSON:
```json
{
  "term": "string",
  "furigana_katakana": "string",       // 例: "ディスカバー"
  "translation_ja": "string",           // 短い日本語訳
  "definition_en_simple": "string",     // 8〜15 語の kid-friendly 英語
  "example_en": "string",
  "example_ja": "string"
}
```

### 4.2 文モード
入力: `sentence`、`passage`（任意）、`level`

出力 JSON:
```json
{
  "original": "string",
  "translation_ja_natural": "string",   // 自然な日本語訳
  "translation_ja_literal": "string",   // 直訳寄り
  "simpler_en": "string",               // より簡単な英語に言い換え
  "key_words": [
    { "term": "string", "translation_ja": "string", "definition_en_simple": "string" }
  ]
}
```

### 4.3 レベル指定

UI のキャラクター切替とは別に、1 回だけ設定する「英語レベル」。選択肢：
- **Young Reader**: 8 歳前後、やさしい単語中心
- **Confident Reader**: 10 歳前後、日常会話＋少しの学術用語
- **Advanced**: 12 歳以上、長い文や抽象語も

プロンプトに「写真の子供が読み書きに慣れた Young Reader 相当なので、英語の説明は〜語以内で〜」と指定して難易度を制御。

## 5. ファイル構成

```
KotoTap/
├── README.md
├── DESIGN.md
├── package.json
├── tsconfig.json
├── next.config.mjs
├── postcss.config.mjs
├── tailwind.config.ts
├── next-env.d.ts
├── .env.example
├── .gitignore
├── app/
│   ├── layout.tsx                # ルートレイアウト
│   ├── page.tsx                  # ホーム（入力画面）
│   ├── globals.css
│   ├── read/
│   │   └── page.tsx              # 読書モード
│   └── api/
│       └── explain/
│           └── route.ts          # Gemini 呼び出し
├── components/
│   ├── CharacterToggle.tsx       # 🦉/🐉 切り替え
│   ├── ExplainPanel.tsx          # 単語/文の説明オーバーレイ
│   ├── Header.tsx                # ヘッダー
│   ├── LangToggle.tsx            # UI 言語切替（JA/EN）
│   ├── LevelPicker.tsx           # 英語レベル選択
│   ├── Mascot.tsx                # 簡易キャラクター表示
│   ├── SoundToggle.tsx           # 音声 ON/OFF
│   └── TappableText.tsx          # 単語タップ可能テキスト
├── lib/
│   ├── characters.ts             # キャラクター定義＋localStorage
│   ├── gemini.ts                 # Gemini API ラッパー
│   ├── i18n.ts                   # UI 翻訳（ja/en）
│   ├── levels.ts                 # 英語レベル定義
│   ├── prompts.ts                # プロンプト生成
│   ├── sounds.ts                 # ミュート管理、タップ効果音
│   ├── speech.ts                 # Web Speech API ラッパー（英日両対応）
│   ├── storage.ts                # localStorage ヘルパー（passage 履歴、単語帳）
│   └── vocab.ts                  # 単語帳データ型
└── public/
```

## 6. 技術スタック

| 項目 | 選定 |
|------|------|
| フレームワーク | Next.js 15 App Router |
| 言語 | TypeScript |
| スタイリング | Tailwind CSS |
| AI | Google Gemini (`gemini-pro-latest`) |
| 音声 | ブラウザ Web Speech API（英日両対応、キャラごとに声分け） |
| 永続化 | localStorage（履歴・単語帳） |
| デプロイ | Vercel |

既存アプリと同じスタックにすることで、`lib/gemini.ts` `lib/speech.ts` `lib/sounds.ts` `lib/characters.ts` `components/TappableText.tsx` `components/Mascot.tsx` などを大幅にコピー流用できる。

## 7. 既存アプリからの流用と変更点

### 流用（ほぼそのまま）
- `lib/gemini.ts`（JSON パース・リペア含む）
- `lib/speech.ts`（ただし日本語音声サポートを追加）
- `lib/sounds.ts`（ミュート管理）
- `lib/characters.ts`（Hoppi / Drago）
- `lib/i18n.ts`（使う key だけ残す）
- `components/TappableText.tsx`
- `components/CharacterToggle.tsx`
- `components/Mascot.tsx`（簡易版でも可）

### 新規作成
- `lib/levels.ts`
- `lib/vocab.ts`、`lib/storage.ts`
- `lib/prompts.ts`（テスト生成ではなくルックアップ用）
- `app/page.tsx`（ホーム：入力）
- `app/read/page.tsx`
- `app/api/explain/route.ts`（単語・文両対応、JA/EN 両方の出力）
- `components/Header.tsx`、`LevelPicker.tsx`

### 主な変更
- `ExplainPanel.tsx`：出力 JSON 構造が違うので UI を再設計（タブは同じ）
- `speech.ts`：`speak(text, { lang: "ja-JP" })` 呼び出しで日本語読み上げもサポート
- `i18n.ts`：ホーム画面用の文言を追加

## 8. 今後の拡張（後回し）

- マイ単語帳（`/vocab`）：フラッシュカード復習
- OCR 入力：教科書写真から英文抽出
- 音声入力：聞こえた英語を録音→文字化→調べる
- レベル別フィルター：既に知っている単語は吹き出しに出ない
- 親ダッシュボード：子供が調べた単語をまとめて見る

## 9. スケジュール感

| フェーズ | 内容 | 目安 |
|---|---|---|
| Phase 1 | 設計書＋雛形（今回） | 今セッション |
| Phase 2 | Gemini API 疎通、最小動作 MVP | 半日 |
| Phase 3 | スタイリング・音声・アニメ整備 | 1〜2 日 |
| Phase 4 | 単語帳機能、Vercel デプロイ | 1 日 |
| Phase 5 | 実際に子供に使ってもらいフィードバック | 継続 |

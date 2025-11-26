# Mapterhorn 3D地形ビューワー

WebGLを用いた3D地図ビューワー。Mapterhornの地形タイルを使用して、等高線と陰影起伏図を表示します。

![3D Terrain Viewer](https://img.shields.io/badge/MapLibre-GL%20JS-blue)
![Mapterhorn](https://img.shields.io/badge/Tiles-Mapterhorn-green)
![Vite](https://img.shields.io/badge/Build-Vite-646CFF)

## プロジェクト構造

```
mapterhorn-contour/
├── src/
│   ├── index.html          # メインHTML
│   ├── styles/
│   │   └── main.css        # スタイルシート
│   └── scripts/
│       └── main.js         # アプリケーションロジック
├── dist/                   # ビルド出力（minified）
├── package.json            # 依存関係とスクリプト
├── vite.config.js          # Vite設定
└── README.md
```

## 特徴

### 🗻 3D地形レンダリング
- WebGLベースの高性能な3D地形表示
- リアルタイムで調整可能な地形の誇張度（0.5x - 3x）
- スムーズなカメラアニメーション

### 📊 等高線表示
- ズームレベルに応じた動的な等高線間隔
  - ズーム12: 100m / 500m
  - ズーム14: 20m / 100m
- 主曲線と計曲線の視覚的な区別
- 標高ラベルの自動配置

### 🌄 陰影起伏図
- Igorメソッドによるリアルな地形陰影
- 地形の立体感を強調
- カスタマイズ可能な陰影設定

### 🎮 インタラクティブ操作
- ナビゲーションコントロール（ズーム、回転、傾斜）
- レイヤーの表示/非表示切り替え
- ピッチ・方位のリセット機能
- フルスクリーンモード

### 🎨 モダンなUI
- ダークテーマ
- グラスモーフィズム効果
- スムーズなアニメーション
- レスポンシブデザイン

## セットアップ

### 必要なもの
- Node.js (v18以上)
- モダンなWebブラウザ（Chrome、Firefox、Safari、Edge）

### インストール

1. リポジトリをクローン
```bash
git clone <repository-url>
cd mapterhorn-contour
```

2. 依存関係をインストール
```bash
npm install
```

### 開発

開発サーバーを起動（ホットリロード対応）:
```bash
npm run dev
```

ブラウザで自動的に `http://localhost:3000` が開きます。

### 本番ビルド

minify/uglifyされた本番用ファイルを生成:
```bash
npm run build
```

ビルド結果は `dist/` ディレクトリに出力されます。

### ビルドのプレビュー

本番ビルドをローカルでプレビュー:
```bash
npm run preview
```

## ビルドシステム

### Vite

このプロジェクトは[Vite](https://vitejs.dev/)をビルドツールとして使用しています。

**主な機能:**
- 高速な開発サーバー（ESM ベース）
- ホットモジュールリプレースメント（HMR）
- 本番ビルドでの自動minification/uglification
  - HTML: 空白削除、コメント削除
  - CSS: cssnano による圧縮
  - JavaScript: esbuild による圧縮と難読化

### ファイル構成

- **src/index.html**: メインHTMLファイル
- **src/styles/main.css**: すべてのスタイル定義
- **src/scripts/main.js**: アプリケーションロジック（ES Module）

外部ライブラリ（MapLibre GL JS、maplibre-contour）はCDNから読み込まれます。

## 使用方法

### 基本操作
- **パン**: マウスドラッグ
- **回転**: Ctrl + マウスドラッグ（または右クリックドラッグ）
- **傾斜**: Ctrl + マウスドラッグ
- **ズーム**: マウスホイール

### コントロールパネル

#### 地形の誇張度
スライダーで地形の高さを調整（0.5x - 3x）

#### レイヤー表示
- **等高線**: 等高線の表示/非表示
- **陰影起伏図**: 陰影の表示/非表示
- **標高ラベル**: 標高数値の表示/非表示

#### カメラ操作
- **ピッチリセット**: カメラの傾斜を60°に戻す
- **方位リセット**: 北向きに戻す
- **フルスクリーン**: 全画面表示

## 技術スタック

### ランタイム
- **MapLibre GL JS v5.6.0**: WebGLベースの地図レンダリングライブラリ
- **maplibre-contour v0.0.5**: DEM処理と等高線生成
- **Mapterhorn Tiles**: 高品質な地形タイルサービス
- **Google Fonts (Inter)**: モダンなタイポグラフィ

### 開発・ビルド
- **Vite v5.0**: 高速ビルドツール
- **esbuild**: JavaScript minification/uglification
- **cssnano**: CSS minification

## データソース

### Mapterhorn
- タイルURL: `https://tiles.mapterhorn.com/{z}/{x}/{y}.webp`
- エンコーディング: Terrarium
- 最大ズームレベル: 12
- 公式サイト: [mapterhorn.com](https://mapterhorn.com)

### デフォルト表示位置
- 中心座標: 東京駅 (139.7671, 35.6812)
- 初期ズーム: 14
- 初期ピッチ: 60°

## ライセンス

このプロジェクトはMIT Licenseの下で公開されています。

## クレジット

- 地形データ: [Mapterhorn](https://mapterhorn.com)
- 地図ライブラリ: [MapLibre GL JS](https://maplibre.org)
- 等高線処理: [maplibre-contour](https://github.com/onthegomap/maplibre-contour)

## 参考リンク

- [Mapterhorn Examples](https://mapterhorn.com/examples/)
- [MapLibre GL JS Documentation](https://maplibre.org/maplibre-gl-js/docs/)
- [Terrarium Encoding](https://github.com/tilezen/joerd/blob/master/docs/formats.md#terrarium)

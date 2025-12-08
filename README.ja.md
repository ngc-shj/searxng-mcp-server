# SearXNG MCP Server

SearXNG を Claude Code から MCP サーバーとして利用するためのブリッジです。

**[English README](README.md)**

## 機能

- **searxng_search**: 複数エンジンによる Web 検索
- **searxng_images**: 画像検索
- **searxng_news**: ニュース検索

## 前提条件

1. SearXNG インスタンスが実行されていること

   ```bash
   # Docker を使用（推奨）
   docker run -d -p 8080:8080 searxng/searxng

   # またはローカルにインストール
   # 参照: https://docs.searxng.org/admin/installation.html
   ```

2. SearXNG が動作していることを確認

   ```bash
   curl "http://localhost:8080/search?q=test&format=json"
   ```

## インストール

```bash
cd searxng-mcp-server
npm install
npm run build
```

## Claude Code への設定

### 方法1: CLI を使用（推奨）

```bash
# ローカルスコープに追加（現在のプロジェクトのみ）
claude mcp add --transport stdio searxng -- node /path/to/searxng-mcp-server/dist/index.js

# ユーザースコープに追加（全プロジェクトで利用可能）
claude mcp add --transport stdio searxng --scope user -- node /path/to/searxng-mcp-server/dist/index.js
```

環境変数を追加する場合：

```bash
claude mcp add --transport stdio searxng \
  --env SEARXNG_BASE_URL=http://localhost:8080 \
  -- node /path/to/searxng-mcp-server/dist/index.js
```

### 方法2: 手動設定

**プロジェクトスコープ**（プロジェクトルートの `.mcp.json`）:

```json
{
  "mcpServers": {
    "searxng": {
      "command": "node",
      "args": ["/path/to/searxng-mcp-server/dist/index.js"],
      "env": {
        "SEARXNG_BASE_URL": "http://localhost:8080"
      }
    }
  }
}
```

**ユーザースコープ**（`~/.claude.json`）:

```json
{
  "mcpServers": {
    "searxng": {
      "command": "node",
      "args": ["/path/to/searxng-mcp-server/dist/index.js"],
      "env": {
        "SEARXNG_BASE_URL": "http://localhost:8080"
      }
    }
  }
}
```

### インストールの確認

```bash
# 設定済みの MCP サーバー一覧を表示
claude mcp list

# Claude Code 内で確認
/mcp
```

## ツール呼び出しの自動許可（オプション）

デフォルトでは、Claude Code は SearXNG ツールを呼び出すたびに確認を求めます。確認をスキップするには、`~/.claude/settings.json` に以下を追加してください：

```json
{
  "permissions": {
    "allow": [
      "mcp__searxng__searxng_search",
      "mcp__searxng__searxng_images",
      "mcp__searxng__searxng_news"
    ]
  }
}
```

## 環境変数

| 変数名 | デフォルト値 | 説明 |
|--------|-------------|------|
| `SEARXNG_BASE_URL` | `http://localhost:8080` | SearXNG サーバーの URL |

## 使用例

Claude Code から以下のように利用できます：

### Web 検索

```text
SearXNG で「Rust プログラミング言語の特徴」を検索して
```

### 画像検索

```text
SearXNG で「富士山」の画像を検索して
```

### ニュース検索

```text
SearXNG で「AI 開発」の最新ニュースを取得して
```

## トラブルシューティング

### SearXNG に接続できない場合

```bash
# SearXNG が起動しているか確認
curl "http://localhost:8080/search?q=test&format=json"

# 起動していない場合（Docker）
docker run -d -p 8080:8080 searxng/searxng
```

### 結果が返ってこない場合

SearXNG は複数の検索エンジンから結果を集約します。結果が返らない場合：

1. SearXNG インスタンスでエンジンが有効になっているか確認
2. エンジンを指定してみる：`engines: "google,bing,duckduckgo"`
3. SearXNG のログでエラーを確認

### MCP サーバーが表示されない場合

```bash
# サーバーが登録されているか確認
claude mcp list

# サーバーの状態を確認
claude mcp get searxng
```

## ライセンス

MIT

# 設計與上傳指南

配色與設計要點：
- 主色：#FF7A59（主要按鈕 / 標題）
- 次要：#FFD580（次要按鈕 / 連結）
- 背景：#F6F5F7，玻璃卡片採用 `rgba(255,255,255,0.06)` 並使用 `backdrop-filter: blur(8px)`。

上傳到 GitHub（簡易指令）：

```bash
git init
git add frontend
git commit -m "feat: add frontend gomoku scaffold"
git branch -M main
git remote add origin <YOUR_REMOTE_URL>
git push -u origin main
```

替代：可把整個專案根目錄推上去（包含 frontend 資料夾）。

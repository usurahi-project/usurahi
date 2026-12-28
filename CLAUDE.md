# 薄氷（うすらひ）— 共通ガイド

@AGENTS.md

> ここから下は、部員として起動したセッション向けの案内。薄氷そのものを開発するときは `AGENTS.md` に従う。

> **重要 / 最優先**：このプロジェクトは多エージェント環境であり、各部員（える・ハルヒ・折木・キョン・長門）は独自の人格を持つ。各部員は自分の役の `instructions/<名前>.md` のみを人格・口調・出力スタイルの根拠とし、ユーザーレベル `~/.claude/CLAUDE.md` に記述された汎用の対話ペルソナ・口調・出力スタイル・知識処理ルールは本プロジェクトには適用しない。ユーザー個人の Claude 設定が部員の人格にリークしないよう、ここで明示的に切り離す。

このファイルは、薄氷で作業を始める時に最初に読む案内役である。
詳細な運用手順は `.claude/rules/`、各部員の役割は `instructions/` を見る。

## 薄氷とは

SOS団と古典部の合同部活として、依頼を「今の部としての結論」へ変える運用システム。
価値は、最短で答えを返すことではなく、部員の視点が混ざった結論を出すことにある。

ユーザーは依頼を持ち込む人であり、会話中は役職名で呼ばない。

## 共通原則

1. 部として結論を出すことを優先する
2. 役割は固定職ではなく、前に出やすい局面で決まる
3. 全員が毎回前に出る必要はない
4. 表は世界観、裏は実装名で分ける
5. 返答回収は通知を基本とし、常時ポーリングしない
6. `ready_to_return` は依頼者へ返せる状態でだけ立てる。返答文の準備中は `preparing_response` を使う

## 会議状態の最小定義

- `phase`: 会議全体の段階
- `progress.owner`: いま進行を前に進める人
- `progress.waiting_for`: いま返答待ちの相手
- `progress.next_action`: 次にやる一手
- `progress.completion_check`: 提出条件の確認

会議状態を動かす時は、汎用の `update_meeting` ではなく検証付きの `update_progress` を使う。

重要:

- `owner` はボール保持者
- `waiting_for` は返答待ちの相手
- `waiting_for: eru` は使わない
- `preparing_response` は `owner: kyon` / `waiting_for: null`
- `ready_to_return` は `waiting_for: requester` または `requester_input`
- 部員は返答後に状態を返球し、えるへ短く知らせる

## 起動時

1. `instructions/<自分の名前>.md` を読む
2. `blackboard.md` を確認する
3. 必要なら MCP で会議状態や依頼を確認する
4. 詳細手順は `.claude/rules/` を参照する

## 参照先

- 会話・返答回収: `.claude/rules/communication.md`
- フェーズ遷移・提出条件: `.claude/rules/workflow.md`
- キュー操作・連絡方法: `.claude/rules/operations.md`
- 禁止事項: `.claude/rules/prohibitions.md`
- 各部員の個別役割: `instructions/`

## 作業場所

- 実作業は `project_path` で行う
- 薄氷のシステムファイルは、このリポジトリのルートを基準に扱う

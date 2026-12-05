// Generated from modern/docs/INTEGRATED_HISTORY.md. Do not edit.
import {useEffect,useState} from 'react'
import '../history.css'
const sections=[
  {
    "id": "S01",
    "evidence": [
      "https://github.com/hslcrb/frontend-lecture_hslcrb/blob/677cdb626788951289ad09fe1955fba42672cccf/README.md",
      "https://github.com/hslcrb/frontend-lecture_hslcrb/blob/677cdb626788951289ad09fe1955fba42672cccf/modern/docs/DEVELOPMENT_HISTORY.md"
    ],
    "translations": {
      "ko": {
        "title": "출발점: 학습 흐름을 보존하는 현대화",
        "paragraphs": [
          "기존 교사의 공개 Frontend Lab 자료는 HTML, CSS, JavaScript 강의와 퀴즈를 제공했다. 당시 개발기는 원래 수업의 화면과 동작을 유지하면서 계정 등록과 교사 운영 기능을 더하는 목표를 기록한다. 직접 확인한 현재 README도 독립 운영과 원저작권 이전을 구분한다. 따라서 이 기록은 기존 교육자료의 재작성이나 단독 창작을 주장하지 않는다. 초기 사용자의 목표와 설계안은 과거 문서의 진술이며 이번에 실제 수업을 관찰한 결과는 아니다."
        ]
      },
      "en": {
        "title": "Origin: modernization that preserves the learning flow",
        "paragraphs": [
          "The teacher's public Frontend Lab materials provided HTML, CSS and JavaScript lessons and quizzes. The historical development log records the aim of retaining the original learning screens and behavior while adding account registration and teacher operations. The current README independently distinguishes operational independence from transfer of copyright. This account therefore claims neither a rewrite nor sole authorship of the existing educational materials. The initial goals and design proposals are statements in historical documents, not observations of a live class in this review."
        ]
      },
      "ja": {
        "title": "出発点：学習の流れを保つ近代化",
        "paragraphs": [
          "教師が公開した Frontend Lab の教材は HTML、CSS、JavaScript の講義とクイズを提供していた。当時の開発記録には、元の学習画面と動作を維持しながらアカウント登録と教師向け運用機能を加えるという目標がある。現在の README も、独立運用と著作権の移転を区別している。したがって既存教材の全面的な書き直しや単独制作は主張しない。初期の目標と設計案は当時の文書の記述であり、今回実際の授業を観察した結果ではない。"
        ]
      }
    }
  },
  {
    "id": "S02",
    "evidence": [
      "https://github.com/hslcrb/frontend-lecture_hslcrb/blob/677cdb626788951289ad09fe1955fba42672cccf/modern/docs/DEVELOPMENT_HISTORY.md",
      "https://github.com/hslcrb/frontend-lecture_hslcrb/blob/677cdb626788951289ad09fe1955fba42672cccf/modern/docs/REACT_D1_REBUILD.md",
      "https://github.com/hslcrb/frontend-lecture_hslcrb/blob/677cdb626788951289ad09fe1955fba42672cccf/modern/frontend/package.json",
      "https://github.com/hslcrb/frontend-lecture_hslcrb/blob/677cdb626788951289ad09fe1955fba42672cccf/modern/frontend/worker/native-content.ts"
    ],
    "translations": {
      "ko": {
        "title": "파일 중심에서 데이터 중심으로",
        "paragraphs": [
          "과거 기록에는 React와 별도 CMS 및 Supabase를 검토한 뒤 무료 운영을 위해 단일 Workers와 D1 중심으로 구조를 단순화한 과정이 남아 있다. 현재 package.json은 React와 Vite를 사용하며 native-content.ts는 게시된 강의와 퀴즈 목록을 D1에서 읽는다. 이전 이관 문서는 HTML 원본 44개, 문제 세트 19개와 243문항을 기록하지만 이번 실행에서 D1을 조회하지 않았으므로 현재 운영 데이터 수치로 주장하지 않는다. 파일 기반 편집 대신 강의와 문항 단위 관리가 선택된 이유는 콘텐츠 갱신 흐름과 권한을 분리하기 위한 것으로 문서에서 설명한다."
        ]
      },
      "en": {
        "title": "From files to managed data",
        "paragraphs": [
          "Historical records describe evaluating React with a separate CMS and Supabase, then simplifying to a single Workers and D1 architecture for free-tier operation. The current package.json uses React and Vite, while native-content.ts reads published lessons and quiz listings from D1. The earlier migration report records 44 original HTML documents, 19 quiz sets and 243 questions; this review did not query D1 and does not present these as current live counts. The documents explain the move from file editing to lesson- and question-level management in terms of content updates and separation of permissions."
        ]
      },
      "ja": {
        "title": "ファイル中心からデータ管理中心へ",
        "paragraphs": [
          "過去の記録には React と独立 CMS、Supabase を検討し、無料運用のため単一の Workers と D1 を中心とする構成に簡素化した経緯がある。現在の package.json は React と Vite を使用し、native-content.ts は D1 から公開講義とクイズ一覧を取得する。以前の移行文書は HTML 原本 44 件、問題セット 19 件、243 問を記録しているが、今回は D1 を照会していないため現在の稼働データ件数とは主張しない。ファイル編集から講義・設問単位の管理への移行は、更新の流れと権限を分離するためと文書で説明されている。"
        ]
      }
    }
  },
  {
    "id": "S03",
    "evidence": [
      "https://github.com/hslcrb/frontend-lecture_hslcrb/blob/677cdb626788951289ad09fe1955fba42672cccf/modern/frontend/src/OriginalHome.tsx",
      "https://github.com/hslcrb/frontend-lecture_hslcrb/blob/677cdb626788951289ad09fe1955fba42672cccf/modern/frontend/src/LessonPage.tsx",
      "https://github.com/hslcrb/frontend-lecture_hslcrb/blob/677cdb626788951289ad09fe1955fba42672cccf/modern/docs/VISUAL_PARITY_2026-11-09.md",
      "https://github.com/hslcrb/frontend-lecture_hslcrb/commit/94e15a151b10c570fd368d101f7f8c2a9a0c3bfd"
    ],
    "translations": {
      "ko": {
        "title": "원래 디자인으로 돌아가는 판단",
        "paragraphs": [
          "2026-11-09 시각 복원 문서는 React 전환 때 변경된 디자인이 원래 요구와 달랐다고 기록한다. 현재 OriginalHome은 D1 홈과 목록을 읽고 원래 CSS를 불러오며, LessonPage는 원본 경로에 맞는 CSS를 지연 로드하고 실행 태그와 이벤트 속성을 제거한 콘텐츠를 렌더링한다. 원래 화면 구조를 보존하면서 독립 정적 강의의 실행 방식은 유지하지 않는 절충이다. 해당 병합 이력이 commit 목록에 확인되지만 모든 부모의 diff와 화면의 픽셀 일치까지 확인하지는 않았다."
        ]
      },
      "en": {
        "title": "The decision to restore the original design",
        "paragraphs": [
          "The visual restoration report dated 2026-11-09 records that the design changed during the React migration departed from the original requirement. Current OriginalHome reads the D1 homepage and catalogue and loads original CSS; LessonPage lazily loads source-specific CSS and renders content after removing execution tags and event attributes. This is a compromise that preserves the original screen structure without retaining independent static lesson execution. The associated merge appears in the commit listing, but this review has not inspected every parent diff or verified pixel-level parity."
        ]
      },
      "ja": {
        "title": "元のデザインに戻す判断",
        "paragraphs": [
          "2026-11-09 の視覚復元文書は React 移行時のデザイン変更が当初の要件と異なったと記録する。現在の OriginalHome は D1 のホームと一覧を読み込み、元の CSS を適用する。LessonPage は原本パスに対応する CSS を遅延ロードし、実行タグとイベント属性を除去した内容を描画する。元の画面構造を維持しつつ独立した静的講義の実行方式は残さない折衷である。関連するマージはコミット一覧で確認したが、すべての親との差分やピクセル単位の一致は未確認である。"
        ]
      }
    }
  },
  {
    "id": "S04",
    "evidence": [
      "https://github.com/hslcrb/frontend-lecture_hslcrb/blob/677cdb626788951289ad09fe1955fba42672cccf/modern/frontend/src/PracticeQuiz.tsx",
      "https://github.com/hslcrb/frontend-lecture_hslcrb/blob/677cdb626788951289ad09fe1955fba42672cccf/modern/frontend/worker/learning-api.ts",
      "https://github.com/hslcrb/frontend-lecture_hslcrb/blob/677cdb626788951289ad09fe1955fba42672cccf/modern/frontend/src/App.tsx"
    ],
    "translations": {
      "ko": {
        "title": "학습자의 선택과 서버의 피드백",
        "paragraphs": [
          "PracticeQuiz는 선택형과 단답형 응답, 진행률, 문항별 확인, 이전과 다음 탐색, 결과 및 다시 풀기를 구현한다. learning-api.ts는 게시 문항을 정답을 제외하는 함수로 변환하고 확인 및 제출에서 게시 버전 일치를 검사한다. 제출 시 서버 채점과 응시 기록 저장을 호출한다. App은 계정 상태와 이름 등록을 확인한 뒤 학습 화면을 선택한다. 이는 학습 과정에서 즉각적인 피드백과 복습을 지원하는 구조로 해석할 수 있지만 학습 효과가 향상됐다는 측정 증거는 없다."
        ]
      },
      "en": {
        "title": "Learner choices and server feedback",
        "paragraphs": [
          "PracticeQuiz implements multiple-choice and short answers, progress, per-question checking, previous and next navigation, results and retry. learning-api.ts transforms published questions through an answer-redaction function and checks the published version when checking or submitting. Submission calls server grading and attempt persistence. App chooses the learning view after checking account state and name registration. This structure can support immediate feedback and review, but there is no measured evidence here of improved learning outcomes."
        ]
      },
      "ja": {
        "title": "学習者の選択とサーバーからのフィードバック",
        "paragraphs": [
          "PracticeQuiz は選択式・短答式の回答、進捗、設問ごとの確認、前後の移動、結果、再挑戦を実装する。learning-api.ts は公開設問を正答を除く関数で変換し、確認・提出時に公開版の一致を検査する。提出ではサーバー採点と受験記録の保存を呼び出す。App はアカウント状態と氏名登録を確認して学習画面を選択する。即時フィードバックと復習を支援する構造と解釈できるが、学習効果が向上したという測定根拠はない。"
        ]
      }
    }
  },
  {
    "id": "S05",
    "evidence": [
      "https://github.com/hslcrb/frontend-lecture_hslcrb/blob/677cdb626788951289ad09fe1955fba42672cccf/modern/frontend/src/PracticeQuiz.tsx",
      "https://github.com/hslcrb/frontend-lecture_hslcrb/blob/677cdb626788951289ad09fe1955fba42672cccf/modern/frontend/src/LessonPage.tsx",
      "https://github.com/hslcrb/frontend-lecture_hslcrb/blob/677cdb626788951289ad09fe1955fba42672cccf/modern/frontend/src/tokens.css",
      "https://github.com/hslcrb/frontend-lecture_hslcrb/blob/677cdb626788951289ad09fe1955fba42672cccf/modern/frontend/worker/index.ts"
    ],
    "translations": {
      "ko": {
        "title": "접근성, 권한, 확인해야 할 경계",
        "paragraphs": [
          "코드에는 로딩 상태의 aria-live, 퀴즈 진행률의 progressbar 역할과 수치, 피드백의 status 역할, 단답 입력의 접근 가능한 이름과 Enter 처리, 기본 버튼이 있다. 토큰은 글꼴, 명암 색상, 초점 색과 레이아웃 크기를 정의한다. Worker는 인증과 학습자 등록을 확인하고 기존 정적 강의 직접 제공을 제한한다. 그러나 실제 키보드 순서, 화면낭독기 발화, 확대, 모바일 줄바꿈, 실제 인증 세션과 모든 D1 학습 흐름은 확인하지 않았다. 소스의 접근성 단서만으로 접근성 준수를 선언하지 않는다."
        ]
      },
      "en": {
        "title": "Accessibility, permissions and verification boundaries",
        "paragraphs": [
          "The source includes aria-live for loading, a quiz progressbar role and values, a status role for feedback, an accessible name and Enter handling for short answers, and native buttons. Tokens define fonts, contrast-related colors, focus colors and layout sizes. The Worker checks identity and learner registration and restricts direct delivery of old static lessons. Actual keyboard order, screen reader announcements, zoom, mobile wrapping, authenticated sessions and all D1 learning flows have not been verified. Source-level accessibility cues do not establish accessibility compliance."
        ]
      },
      "ja": {
        "title": "アクセシビリティ、権限、検証の境界",
        "paragraphs": [
          "ソースには読み込み状態の aria-live、クイズ進捗の progressbar ロールと数値、フィードバックの status ロール、短答入力のアクセシブルな名前と Enter 処理、標準ボタンがある。トークンはフォント、明暗に関係する色、フォーカス色とレイアウト寸法を定義する。Worker は認証と学習者登録を確認し、旧静的講義の直接配信を制限する。ただし実際のキーボード順序、スクリーンリーダーの読み上げ、拡大、モバイルの折り返し、認証セッションと全 D1 学習フローは未検証である。ソース上の配慮だけで適合を宣言しない。"
        ]
      }
    }
  },
  {
    "id": "S06",
    "evidence": [
      "https://github.com/hslcrb/frontend-lecture_hslcrb/blob/677cdb626788951289ad09fe1955fba42672cccf/README.md",
      "https://github.com/hslcrb/frontend-lecture_hslcrb/blob/677cdb626788951289ad09fe1955fba42672cccf/modern/docs/REACT_D1_REBUILD.md",
      "https://github.com/hslcrb/frontend-lecture_hslcrb/blob/677cdb626788951289ad09fe1955fba42672cccf/modern/docs/VISUAL_PARITY_2026-11-09.md"
    ],
    "translations": {
      "ko": {
        "title": "자료 권리와 역사 검증의 한계",
        "paragraphs": [
          "README는 초기 자료 출처를 JJinMangGo/frontend-lecture로 명시한다. 현재 원본 Git 조회에서 main 외의 브랜치와 태그는 발견되지 않았다. 문서가 말하는 보존 브랜치의 현존 여부는 확인되지 않았으며 삭제된 참조의 조상 이력도 추가 조사해야 한다. 공개 저장소라는 사실은 교육자료, 이미지, 글꼴의 재배포 권한을 보장하지 않는다. 이 개발기는 공개 코드의 구조와 과거 기록을 요약하고 원문 링크만 제공하며 원본 강의 본문과 퀴즈 정답, 학생 데이터는 복제하지 않는다. 2026-12-04 기준 이력 전수 검토와 실제 운영 검증은 미완료이다."
        ]
      },
      "en": {
        "title": "Material rights and the limits of historical verification",
        "paragraphs": [
          "The README attributes the initial materials to JJinMangGo/frontend-lecture. The original Git ref query found no branches other than main and no tags. The continued existence of the archive branch mentioned in the documents is not established, and ancestry from deleted references needs further investigation. A public repository does not establish permission to redistribute teaching materials, images or fonts. This journal summarizes public code structure and historical records and links to sources; it does not reproduce lesson text, quiz answers or learner data. As of 2026-12-04, exhaustive history review and live-service verification remain incomplete."
        ]
      },
      "ja": {
        "title": "教材の権利と履歴検証の限界",
        "paragraphs": [
          "README は初期教材の出典を JJinMangGo/frontend-lecture と明記する。元の Git 参照の照会では main 以外のブランチもタグも見つからなかった。文書に記載された保管ブランチの現存は確認できず、削除された参照の祖先履歴も追加調査が必要である。公開リポジトリであることは教材、画像、フォントの再配布権限を保証しない。本記録は公開コードの構造と過去の記録を要約し、原本へのリンクを示すだけで、講義本文、クイズの正答、学習者データを複製しない。2026-12-04 時点で履歴の全数検証と稼働環境の検証は未完了である。"
        ]
      }
    }
  }
] as const
const ui={ko:{title:'Frontend Lab 개발기',language:'언어',home:'강의 홈',sources:'원본 근거'},en:{title:'Frontend Lab development history',language:'Language',home:'Learning home',sources:'Source evidence'},ja:{title:'Frontend Lab 開発記録',language:'言語',home:'学習ホーム',sources:'原本の根拠'}} as const
type Locale=keyof typeof ui
export default function IntegratedHistory(){
  const [lang,setLang]=useState<Locale>('ko')
  const labels=ui[lang]
  useEffect(()=>{const previous=document.title;document.title=labels.title;return()=>{document.title=previous}},[labels.title])
  return <main className="integrated-history" lang={lang}>
    <header className="history-header"><a href="/">{labels.home}</a><label>{labels.language} <select value={lang} onChange={e=>{const value=e.target.value;if(value==='ko'||value==='en'||value==='ja')setLang(value)}}><option value="ko" lang="ko">한국어</option><option value="en" lang="en">English</option><option value="ja" lang="ja">日本語</option></select></label></header>
    <h1>{labels.title}</h1>
    <nav aria-label={labels.title}><ol>{sections.map(s=><li key={s.id}><a href={'#'+s.id}>{s.translations[lang].title}</a></li>)}</ol></nav>
    {sections.map(s=><section key={s.id} id={s.id} className="history-section"><h2>{s.translations[lang].title}</h2>{s.translations[lang].paragraphs.map((p,i)=><p key={i}>{p}</p>)}<h3>{labels.sources}</h3><ul>{s.evidence.map((url,i)=><li key={url}><a href={url} rel="noreferrer">{s.id+' · '+(i+1)+' · '+url.split('/').slice(6).join('/')}</a></li>)}</ul></section>)}
  </main>
}

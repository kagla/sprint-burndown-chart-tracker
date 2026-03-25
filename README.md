# Sprint Burndown Chart Tracker

## 이게 뭔가요?

개발팀이 2주짜리 작업 계획(스프린트)을 세우고, 매일 작업이 얼마나 남았는지를 그래프로 보여주는 웹앱입니다.

**예시 시나리오:**
1. "Sprint 1" 을 만들고, 2주 동안 해야 할 작업 총량을 40포인트로 잡습니다
2. "로그인 기능 구현(8pt)", "상품 목록 페이지(5pt)" 같은 작업을 등록합니다
3. 작업을 완료할 때마다 상태를 Done으로 바꿉니다
4. 그러면 "남은 작업량" 그래프(번다운 차트)가 자동으로 그려집니다
   - 파란 점선: 매일 균등하게 줄어드는 이상적인 속도
   - 빨간 선: 실제 진행 속도
   - 빨간 선이 파란 선 아래에 있으면 잘 되고 있는 것, 위에 있으면 일정이 밀리고 있다는 뜻입니다

## 기술 스택

- **Backend**: Laravel 13.x, Inertia.js
- **Frontend**: React 19, Tailwind CSS, Chart.js
- **Database**: SQLite
- **Authentication**: Laravel Breeze

## 설치

### 요구사항

- PHP 8.2+
- Composer
- Node.js 18+
- npm

### 설치 순서

```bash
# 1. 저장소 클론
git clone <repository-url>
cd sprint-burndown-chart-tracker

# 2. PHP 의존성 설치
composer install

# 3. 환경 설정
cp .env.example .env
php artisan key:generate

# 4. 데이터베이스 생성 및 마이그레이션
touch database/database.sqlite
php artisan migrate

# 5. Node.js 의존성 설치 및 빌드
npm install --legacy-peer-deps
npm run build

# 6. 서버 실행
php artisan serve
```

http://localhost:8000 으로 접속합니다.

### 개발 모드 (HMR)

프론트엔드 개발 시 별도 터미널에서 Vite dev 서버를 실행합니다:

```bash
npm run dev
```

## 사용법

### 1. 회원가입 / 로그인

- http://localhost:8000/register 에서 계정을 생성합니다.
- 로그인 후 상단 네비게이션의 **Sprints** 메뉴로 이동합니다.

### 2. 스프린트 관리

- **스프린트 생성**: "New Sprint" 버튼 클릭 → 이름, 시작일, 종료일, 총 스토리 포인트 입력
- **스프린트 조회**: 목록에서 스프린트 이름 클릭 → 상세 페이지 이동
- **스프린트 수정**: 상세 페이지 또는 목록의 "Edit" 버튼 클릭
- **스프린트 삭제**: 목록의 "Delete" 버튼 클릭 (관련 작업과 스냅샷도 함께 삭제)

### 3. 작업(Task) 관리

스프린트 상세 페이지에서 작업을 관리합니다:

- **작업 추가**: "Add Task" 버튼 → 제목, 담당자, 스토리 포인트 입력
- **상태 변경**: 상태 뱃지(To Do / In Progress / Done) 클릭으로 순환 변경
- **작업 삭제**: "Delete" 버튼 클릭

### 4. 번다운 차트

스프린트 상세 페이지에 자동으로 표시됩니다:

- **파란 점선 (Ideal Burndown)**: 총 포인트에서 0까지 선형으로 감소하는 이상적인 라인
- **빨간 실선 (Actual Burndown)**: 작업 상태 변경 시 자동으로 기록되는 실제 진행 라인

작업 상태를 변경할 때마다 해당 날짜의 잔여 스토리 포인트가 자동으로 스냅샷에 기록되어 차트에 반영됩니다.

## 데이터 모델

| 모델 | 설명 |
|------|------|
| **Sprint** | 스프린트 (이름, 시작일, 종료일, 총 스토리 포인트) |
| **Task** | 작업 (제목, 담당자, 스토리 포인트, 상태: todo/in_progress/done) |
| **DailySnapshot** | 일별 스냅샷 (날짜, 잔여 스토리 포인트) - 번다운 차트 데이터 |

## 라이선스

MIT License

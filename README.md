# 🔹 코딩 작업 순서 정리

## 1. 시작 화면 구성

좌측: 원본 배열(originAnimals) 출력 → 그냥 리스트 형태로 보여주면 됨.

우측: 문제 카드 9개 (3x3 Grid)

map 돌면서 OriginList의 9개 문제를 카드로 배치.

각 카드 클릭 시 → 해당 문제(problem 객체)를 선택 상태로 저장.

## 2. 카드 클릭 → 모달 열기

클릭한 문제의 객체(selectedProblem)를 모달 컴포넌트로 전달.

모달 컴포넌트 역할

기본적인 레이아웃 (닫기 버튼 포함)

내부에서 Result 컴포넌트 실행

## 3. Result 컴포넌트 (핵심)

props로 받은 selectedProblem에서 정보 추출

title, code, solution

new Function("animals", selectedProblem.code) 실행

originAnimals을 복사해서 전달

실행 후 바뀐 배열(currentAnimals)과 반환값(resultValue)을 화면에 출력

화면에 보여줄 내용:

배열 결과: 실행된 후의 배열 출력

리턴 값: true/false, 숫자, 문자열 등 결과 출력

문제 코드: selectedProblem.code 그대로 보여줌 (모달에 표시)

솔루션: 설명(selectedProblem.solution)

# 📂 컴포넌트/페이지 구조

## 1. List.jsx

역할: 원본 배열(animals) 단순 출력

특징: 데이터 가공 없음, 그냥 받아온 배열을 리스트로 뿌려줌

## 2. Example.jsx

역할 : 문제(카드)가 들어갈 레이아웃

특징 : CardGrid 컴포넌트를 실행 시키기 위한 공간

## 3. CardGrid.jsx

역할: 9개의 문제 카드를 3x3 Grid로 배치

특징:

problems.map 돌려서 각 카드 생성

카드 클릭 시 →

title만 간단히 보여주고 클릭 가능하게

카드 클릭 시 → setSelectedProblem(problem) 호출해서 선택된 문제 저장 (onClick)

## 4. Modal.jsx

역할: 카드 클릭 시 뜨는 모달 레이아웃

특징:

닫기 버튼 포함

Result 컴포넌트 렌더링

## 5. Result.jsx

역할: 선택된 문제 실행 결과 + 설명 보여주는 핵심 컴포넌트

특징:

new Function("animals", code) 실행

결과 배열 + 반환값 출력

코드와 솔루션도 같이 표시

## 6. App.jsx

역할: 전체 페이지 구조 잡는 메인 컴포넌트

특징:

좌측: <List />

우측: <CardGrid />

selectedProblem 상태 관리

모달 열고 닫기 제어

## 7. OriginObject

역할 : 9개의 문제에대한 정보를 객체 형태로 저장하고 개별 파일 작성

## 8. OriginList

역할 : 원본 배열 개별 파일

# 👍 프롭 \*\*드릴링(Prop Drilling)

## 1. 개념

- **드릴링(drilling)**은 말 그대로 "뚫고 들어간다"는 의미.

- 리액트에서는 부모 컴포넌트에서 자식 → 손자 → 증손자 컴포넌트까지 프롭스를 계속 전달하는 과정.

## 2. 문제점

- 코드가 복잡해질수록 중간에 프롭스를 계속 이어줘야 함

- 어떤 컴포넌트가 진짜 쓰는 값인지 한눈에 파악하기 어려움

- 중간 컴포넌트가 쓸데없이 props를 알고 있어야 해서 유지보수가 어려워짐

## 3. 해결책

Context API

공용 저장소를 만들어서 필요한 컴포넌트가 직접 꺼내다 씀 → 중간 전달 불필요.

상태 관리 라이브러리 (Redux, Zustand, Jotai 등)!!!

전역 상태 관리 도구를 써서 props 전달 없이 접근.

상태 끌어올리기(Lifting State Up)

아주 단순한 경우에는 부모 컴포넌트에서만 관리하고, 자식에게 꼭 필요한 최소한의 props만 넘김

# 🧩 Fragment (<>...</>)는 뭐냐?

- <div>처럼 불필요한 DOM 요소 안 만들고
- 그냥 JSX를 묶어주는 가상의 부모 역할
- 렌더링 결과에 아무 영향 없음

```jsx
return (
  <>
    <h1>Hello</h1>
    <p>World</p>
  </>
);
```

# 👍 children이란?

## 1. 개념

```
React에서는 부모 컴포넌트가 자식 컴포넌트 안에 넣는 JSX나 요소를 자동으로 children prop으로 전달해줍니다.
```

예를 들어:

```jsx
<Modal problem={selectedProblem} onClose={closeModal}>
  <Result selectedProblem={selectedProblem} />
</Modal>


여기서 <Result ... />가 바로 children이에요.
```

## 2. Modal에서 사용

```jsx
<div className="modal-container">
  {children}
</div>

이렇게 쓰면 Modal 안에 부모가 넣어준 JSX가 그대로 표시됩니다.

그래서 Modal 컴포넌트는 UI 틀만 담당하고, 내용은 유연하게 바꿀 수 있는 거예요.
```

## 3. 장점

```
Modal을 재사용 가능하게 만듭니다.

다른 화면에서 같은 Modal을 쓰면서 내용만 바꿀 수 있음.
```

# 전개 연산자(spread operator)

## 개념
... 뒤에오는 배열의 모든 요소를 펼쳐서 새로운 배열로 복사


```jsx
const originAnimals = ["dog", "cat", "rabbit"];
const copiedAnimals = [...originAnimals];

copiedAnimals.push("tiger");

console.log(originAnimals); // ['dog', 'cat', 'rabbit']
console.log(copiedAnimals); // ['dog', 'cat', 'rabbit', 'tiger']
```

# 특정 문자열 제거
```
2️⃣ .replace(/^return\s+/, "")

JS 문자열 메서드 .replace()는 문자열을 찾아서 다른 문자열로 바꿀 때 사용

여기 정규식(/^return\s+/)을 쓰고 있음

^ → 문자열 시작

return → 단어 return

\s+ → 공백 1개 이상

즉 문자열 시작 부분의 return과 그 뒤 공백을 제거하겠다는 뜻
```
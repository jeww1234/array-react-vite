🧩 Fragment (<>...</>)는 뭐냐?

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

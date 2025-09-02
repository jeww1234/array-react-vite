export const problemData = [
  {
    id: 1,
    title: "어레이에 마지막 아이템 “Zebra” 제거하기",
    solution: "pop 배열 함수는 배열의 마지막 요소를 제거하고 제거한 요소를 리턴한다",
    code: `return animals.pop()`,
    category: "pop"
  },
  {
    id: 2,
    title: "주어진 어레이에 “Dog” 추가하기",
    solution: "push 배열 함수는 배열의 마지막 요소로 매개변수로 받은 요소를 추가하고 배열의 총 길이를 리턴한다.",
    code: "return animals.push('Dog')",
    category: "push"
  },
  {
    id: 3,
    title: "주어진 어레이에 “Mosquito”,“Mouse”,“Mule” 추가하기",
    solution: "push의 매개변수로 1개 이상의 값을 줄 수 있고 단일 값 뿐만 아니라 배열 객체도 가능",
    code: "return animals.push('Mosquito','Mouse','Mule')",
    category: "push"
  },
  {
    id: 4,
    title: "해당 어레이에는 'Human'이 있는가?",
    solution: "includes 함수는 배열에 특정값이 있는지 확인하여 있으면 true 없으면 false를 리턴한다.",
    code: "return animals.includes('Human')",
    category: "includes"
  },
  {
    id: 5,
    title: "해당 어레이에는 “Cat” 이 있는가?",
    solution: "includes 함수는 대소문자를 구분하고 두 번째 매개변수로 시작 인덱스를 설정할 수 있다.",
    code: "return animals.includes('Cat')",
    category: "includes"
  },
  {
    id: 6,
    title: "'Red deer'을 'Deer'로 바꾸시오",
    solution: "indexOf 함수는 매개변수로 준 요소가 있다면 그 요소의 첫번째 인덱스를 없으면 -1을 리턴하는 함수이다.",
    code: "return animals[animals.indexOf('Red deer')]='Deer'",
    category: "indexOf"
  },
  {
    id: 7,
    title: "'Spider'부터 3개의 아이템을 기존 어레이에서 제거하시오",
    solution: "indexOf 함수는 배열에 같은 값이 여러 개 있어도 첫 번째 요소의 인덱스만 반환한다. splice 함수는 첫 번째 매개변수로 준 인덱스부터 두 번째 매개변수에 지정한 개수만큼 요소를 제거한다.",
    code: "return animals.splice(animals.indexOf('Spider'), 3)",
    category: "indexOf, splice"
  },
  {
    id: 8,
    title: "'Tiger'부터 그 이후의 값을 제거하시오 (Tiger 포함임)",
    solution: "splice 함수는 원본 배열을 직접 수정(파괴)하며, 제거한 요소를 새로운 배열로 반환한다.",
    code: "return animals.splice(animals.indexOf('Tiger'))",
    category: "indexOf, splice"
  },
  {
    id: 9,
    title:
      "'B'로 시작되는 아이템인 'Baboon'부터 'Bison'까지 가져와 새로운 어레이에 저장하시오",
    solution: "filter 함수는 배열의 각 요소를 순회하면서 조건을 검사하고, 조건이 true인 요소만을 모아 새로운 배열로 반환한다.",
    code: `return animals.filter(item => item[0] === "B");`,
    category: "filter? ㅎㅎ"
  },
];

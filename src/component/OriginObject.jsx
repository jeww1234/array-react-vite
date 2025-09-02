export const problemData = [
  {
    id: 1,
    title: "어레이에 마지막 아이템 “Zebra” 제거하기",
    solution: "참고로 여기는 코드가 아니라 설명이야",
    code: `return animals.pop()`,
  },
  {
    id: 2,
    title: "주어진 어레이에 “Dog” 추가하기",
    solution: "참고로 여기는 코드가 아니라 설명이야",
    code: "return animals.push('Dog')",
  },
  {
    id: 3,
    title: "주어진 어레이에 “Mosquito”,“Mouse”,“Mule” 추가하기",
    solution: "참고로 여기는 코드가 아니라 설명이야",
    code: "return animals.push('Mosquito','Mouse','Mule')",
  },
  {
    id: 4,
    title: "해당 어레이에는 'Human'이 있는가?",
    solution: "참고로 여기는 코드가 아니라 설명이야",
    code: "return animals.includes('Human')",
  },
  {
    id: 5,
    title: "해당 어레이에는 “Cat” 이 있는가?",
    solution: "참고로 여기는 코드가 아니라 설명이야",
    code: "return animals.includes('Cat')",
  },
  {
    id: 6,
    title: "'Red deer'을 'Deer'로 바꾸시오",
    solution: "참고로 여기는 코드가 아니라 설명이야",
    code: "return animals[animals.indexOf('Red deer')]='Deer'",
  },
  {
    id: 7,
    title: "'Spider'부터 3개의 아이템을 기존 어레이에서 제거하시오",
    solution: "참고로 여기는 코드가 아니라 설명이야",
    code: "return animals.splice(animals.indexOf('Spider'), 3)",
  },
  {
    id: 8,
    title: "'Tiger'부터 그 이후의 값을 제거하시오 (Tiger 포함임)",
    solution: "참고로 여기는 코드가 아니라 설명이야",
    code: "return animals.splice(animals.indexOf('Tiger'))",
  },
  {
    id: 9,
    title:
      "'B'로 시작되는 아이템인 'Baboon'부터 'Bison'까지 가져와 새로운 어레이에 저장하시오",
    solution: "참고로 여기는 코드가 아니라 설명이야",
    code: `return animals.filter(item => item[0] === "B");`,
  },
];

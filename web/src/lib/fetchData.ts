const initial = [
  [crypto.randomUUID(), 'John', 15],
  [crypto.randomUUID(), 'Sarah', 22],
  [crypto.randomUUID(), 'Mike', 40],
  [crypto.randomUUID(), 'Jane', 10],
  [crypto.randomUUID(), 'Emily', 35],
  [crypto.randomUUID(), 'Tom', 18],
  [crypto.randomUUID(), 'Ella', 20],
  [crypto.randomUUID(), 'Andy', 32],
  [crypto.randomUUID(), 'Lucy', 8],
  [crypto.randomUUID(), 'Max', 5],
]

export const fetchData = async (): Promise<unknown> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(initial)
    }, 1000)
  })
}

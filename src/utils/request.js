let users = [
  { id: 1, userName: 'admin', userRole: 1, createTime: Date.now() - 1000000, userPassword: '123456' },
  { id: 2, userName: 'user1', userRole: 0, createTime: Date.now() - 500000, userPassword: '123456' }
]

let questions = [
  { id: 1, content: '示例题目 1', optionA: '选项 A1', optionB: '选项 B1', optionC: '选项 C1', optionD: '选项 D1', answer: 'A' },
  { id: 2, content: '示例题目 2', optionA: '选项 A2', optionB: '选项 B2', optionC: '选项 C2', optionD: '选项 D2', answer: 'B' },
  { id: 3, content: '示例题目 3', optionA: '选项 A3', optionB: '选项 B3', optionC: '选项 C3', optionD: '选项 D3', answer: 'C' },
  { id: 4, content: '示例题目 4', optionA: '选项 A4', optionB: '选项 B4', optionC: '选项 C4', optionD: '选项 D4', answer: 'D' },
  { id: 5, content: '示例题目 5', optionA: '选项 A5', optionB: '选项 B5', optionC: '选项 C5', optionD: '选项 D5', answer: 'A' },
  { id: 6, content: '示例题目 6', optionA: '选项 A6', optionB: '选项 B6', optionC: '选项 C6', optionD: '选项 D6', answer: 'B' },
  { id: 7, content: '示例题目 7', optionA: '选项 A7', optionB: '选项 B7', optionC: '选项 C7', optionD: '选项 D7', answer: 'C' },
  { id: 8, content: '示例题目 8', optionA: '选项 A8', optionB: '选项 B8', optionC: '选项 C8', optionD: '选项 D8', answer: 'D' },
  { id: 9, content: '示例题目 9', optionA: '选项 A9', optionB: '选项 B9', optionC: '选项 C9', optionD: '选项 D9', answer: 'A' },
  { id: 10, content: '示例题目 10', optionA: '选项 A10', optionB: '选项 B10', optionC: '选项 C10', optionD: '选项 D10', answer: 'B' },
  { id: 11, content: '示例题目 11', optionA: '选项 A11', optionB: '选项 B11', optionC: '选项 C11', optionD: '选项 D11', answer: 'C' },
  { id: 12, content: '示例题目 12', optionA: '选项 A12', optionB: '选项 B12', optionC: '选项 C12', optionD: '选项 D12', answer: 'D' },
  { id: 13, content: '示例题目 13', optionA: '选项 A13', optionB: '选项 B13', optionC: '选项 C13', optionD: '选项 D13', answer: 'A' },
  { id: 14, content: '示例题目 14', optionA: '选项 A14', optionB: '选项 B14', optionC: '选项 C14', optionD: '选项 D14', answer: 'B' },
  { id: 15, content: '示例题目 15', optionA: '选项 A15', optionB: '选项 B15', optionC: '选项 C15', optionD: '选项 D15', answer: 'C' },
  { id: 16, content: '示例题目 16', optionA: '选项 A16', optionB: '选项 B16', optionC: '选项 C16', optionD: '选项 D16', answer: 'D' },
  { id: 17, content: '示例题目 17', optionA: '选项 A17', optionB: '选项 B17', optionC: '选项 C17', optionD: '选项 D17', answer: 'A' },
  { id: 18, content: '示例题目 18', optionA: '选项 A18', optionB: '选项 B18', optionC: '选项 C18', optionD: '选项 D18', answer: 'B' },
  { id: 19, content: '示例题目 19', optionA: '选项 A19', optionB: '选项 B19', optionC: '选项 C19', optionD: '选项 D19', answer: 'C' },
  { id: 20, content: '示例题目 20', optionA: '选项 A20', optionB: '选项 B20', optionC: '选项 C20', optionD: '选项 D20', answer: 'D' },
  { id: 21, content: '示例题目 21', optionA: '选项 A21', optionB: '选项 B21', optionC: '选项 C21', optionD: '选项 D21', answer: 'A' },
  { id: 22, content: '示例题目 22', optionA: '选项 A22', optionB: '选项 B22', optionC: '选项 C22', optionD: '选项 D22', answer: 'B' },
  { id: 23, content: '示例题目 23', optionA: '选项 A23', optionB: '选项 B23', optionC: '选项 C23', optionD: '选项 D23', answer: 'C' },
  { id: 24, content: '示例题目 24', optionA: '选项 A24', optionB: '选项 B24', optionC: '选项 C24', optionD: '选项 D24', answer: 'D' },
  { id: 25, content: '示例题目 25', optionA: '选项 A25', optionB: '选项 B25', optionC: '选项 C25', optionD: '选项 D25', answer: 'A' },
  { id: 26, content: '示例题目 26', optionA: '选项 A26', optionB: '选项 B26', optionC: '选项 C26', optionD: '选项 D26', answer: 'B' },
  { id: 27, content: '示例题目 27', optionA: '选项 A27', optionB: '选项 B27', optionC: '选项 C27', optionD: '选项 D27', answer: 'C' },
  { id: 28, content: '示例题目 28', optionA: '选项 A28', optionB: '选项 B28', optionC: '选项 C28', optionD: '选项 D28', answer: 'D' },
  { id: 29, content: '示例题目 29', optionA: '选项 A29', optionB: '选项 B29', optionC: '选项 C29', optionD: '选项 D29', answer: 'A' },
  { id: 30, content: '示例题目 30', optionA: '选项 A30', optionB: '选项 B30', optionC: '选项 C30', optionD: '选项 D30', answer: 'B' }
]

export function getUserList({ pageNum = 1, pageSize = 10, keyword = '' } = {}) {
  return new Promise(resolve => {
    setTimeout(() => {
      let list = users.filter(u => u.userName.includes(keyword))
      const total = list.length
      list = list.slice((pageNum - 1) * pageSize, pageNum * pageSize)
      resolve({ code: 1, data: { list, total } })
    }, 200)
  })
}

export function addUser(form) {
  return new Promise(resolve => {
    setTimeout(() => {
      const id = users.length ? Math.max(...users.map(u => u.id)) + 1 : 1
      const u = { id, ...form, createTime: Date.now(), userPassword: form.userPassword || '123456' }
      users.push(u)
      resolve({ code: 1 })
    }, 200)
  })
}

export function deleteUser(id) {
  return new Promise(resolve => {
    setTimeout(() => {
      users = users.filter(u => u.id !== id)
      resolve({ code: 1 })
    }, 200)
  })
}

export function resetPassword(id) {
  return new Promise(resolve => {
    setTimeout(() => {
      users = users.map(u => (u.id === id ? { ...u, userPassword: '123456' } : u))
      resolve({ code: 1 })
    }, 200)
  })
}

export function getQuestionList({ pageNum = 1, pageSize = 10, keyword = '' } = {}) {
  return new Promise(resolve => {
    setTimeout(() => {
      let list = questions.filter(q => q.content.includes(keyword))
      const total = list.length
      list = list.slice((pageNum - 1) * pageSize, pageNum * pageSize)
      resolve({ code: 1, data: { list, total } })
    }, 200)
  })
}

export function saveQuestion(form) {
  return new Promise(resolve => {
    setTimeout(() => {
      if (form.id) {
        questions = questions.map(q => (q.id === form.id ? { ...form } : q))
      } else {
        const id = questions.length ? Math.max(...questions.map(q => q.id)) + 1 : 1
        questions.push({ id, ...form })
      }
      resolve({ code: 1 })
    }, 200)
  })
}

export function deleteQuestion(id) {
  return new Promise(resolve => {
    setTimeout(() => {
      questions = questions.filter(q => q.id !== id)
      resolve({ code: 1 })
    }, 200)
  })
}

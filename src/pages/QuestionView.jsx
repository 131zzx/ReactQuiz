import React, { useEffect, useState } from 'react'
import { Table, Button, Input, Modal, Form, Select, Pagination, message } from 'antd'
import { getQuestionList, saveQuestion, deleteQuestion } from '../utils/request'

export default function QuestionView() {
  const [data, setData] = useState([])
  const [total, setTotal] = useState(0)
  const [pageNum, setPageNum] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [keyword, setKeyword] = useState('')
  const [visible, setVisible] = useState(false)
  const [form] = Form.useForm()

  const loadData = () => {
    getQuestionList({ pageNum, pageSize, keyword }).then(res => {
      if (res.code === 1) {
        setData(res.data.list)
        setTotal(res.data.total)
      }
    })
  }

  useEffect(() => { loadData() }, [pageNum, pageSize])

  const handleSearch = () => { setPageNum(1); loadData() }
  const handleAdd = () => { form.resetFields(); setVisible(true) }
  const handleEdit = record => { form.setFieldsValue(record); setVisible(true) }
  const save = () => { form.validateFields().then(values => { saveQuestion(values).then(res => { if (res.code === 1) { message.success('保存成功'); setVisible(false); loadData() } }) }) }
  const handleDelete = id => { Modal.confirm({ title: '确认删除?', onOk: () => deleteQuestion(id).then(() => { message.success('删除成功'); loadData() }) }) }

  const columns = [
    { title: 'ID', dataIndex: 'id', width: 50 },
    { title: '题目内容', dataIndex: 'content' },
    { title: '选项A', dataIndex: 'optionA' },
    { title: '选项B', dataIndex: 'optionB' },
    { title: '选项C', dataIndex: 'optionC' },
    { title: '选项D', dataIndex: 'optionD' },
    { title: '答案', dataIndex: 'answer', width: 60 },
    { title: '操作', width: 150, render: (_, record) => (
      <>
        <Button size="small" type="primary" onClick={() => handleEdit(record)} style={{ marginRight: 8 }}>编辑</Button>
        <Button size="small" danger onClick={() => handleDelete(record.id)}>删除</Button>
      </>
    ) }
  ]

  return (
    <div>
      <div style={{ marginBottom: 12, display: 'flex', gap: 8, alignItems: 'center' }}>
        <span style={{ marginRight: 8 }}>题目</span>
        <Input placeholder="题目关键词" value={keyword} onChange={e => setKeyword(e.target.value)} style={{ width: 220 }} />
        <Button type="primary" onClick={handleSearch}>查询题目</Button>
        <Button type="primary" onClick={handleAdd} style={{ background: '#52c41a', borderColor: '#52c41a' }}>添加题目</Button>
      </div>
      <Table columns={columns} dataSource={data} rowKey="id" pagination={false} />
      <div style={{ marginTop: 12, display: 'flex', justifyContent: 'flex-end' }}>
        <Pagination current={pageNum} pageSize={pageSize} total={total} showSizeChanger onChange={(p, s) => { setPageNum(p); setPageSize(s) }} />
      </div>

      <Modal title="题目" open={visible} onOk={save} onCancel={() => setVisible(false)} width={800}>
        <Form form={form} layout="vertical">
          <Form.Item name="id" style={{ display: 'none' }}>
            <Input />
          </Form.Item>
          <Form.Item name="content" label="题目内容" rules={[{ required: true }]}>
            <Input.TextArea rows={4} />
          </Form.Item>
          <Form.Item name="optionA" label="选项A">
            <Input />
          </Form.Item>
          <Form.Item name="optionB" label="选项B">
            <Input />
          </Form.Item>
          <Form.Item name="optionC" label="选项C">
            <Input />
          </Form.Item>
          <Form.Item name="optionD" label="选项D">
            <Input />
          </Form.Item>
          <Form.Item name="answer" label="答案">
            <Select>
              <Select.Option value="A">A</Select.Option>
              <Select.Option value="B">B</Select.Option>
              <Select.Option value="C">C</Select.Option>
              <Select.Option value="D">D</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

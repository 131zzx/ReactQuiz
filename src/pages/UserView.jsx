import React, { useEffect, useState } from 'react'
import { Table, Tag, Button, Input, Modal, Form, Select, Pagination, message } from 'antd'
import { getUserList, addUser, deleteUser, resetPassword } from '../utils/request'

export default function UserView() {
  const [data, setData] = useState([])
  const [total, setTotal] = useState(0)
  const [pageNum, setPageNum] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [keyword, setKeyword] = useState('')
  const [visible, setVisible] = useState(false)
  const [form] = Form.useForm()

  const loadData = () => {
    getUserList({ pageNum, pageSize, keyword }).then(res => {
      if (res.code === 1) {
        setData(res.data.list)
        setTotal(res.data.total)
      }
    })
  }

  useEffect(() => { loadData() }, [pageNum, pageSize])

  const handleSearch = () => { setPageNum(1); loadData() }
  const handleAdd = () => { form.resetFields(); setVisible(true) }
  const saveUser = () => {
    form.validateFields().then(values => {
      addUser(values).then(res => {
        if (res.code === 1) {
          message.success('添加成功')
          setVisible(false)
          loadData()
        }
      })
    })
  }

  const handleDelete = id => { Modal.confirm({ title: '确认删除?', onOk: () => deleteUser(id).then(() => { message.success('删除成功'); loadData() }) }) }
  const handleReset = id => { Modal.confirm({ title: '确认重置密码为123456?', onOk: () => resetPassword(id).then(() => { message.success('重置成功') }) }) }

  const columns = [
    { title: '日期', dataIndex: 'createTime', width: 180, render: v => v ? new Date(v).toLocaleString() : '' },
    { title: '用户名', dataIndex: 'userName', width: 180 },
    { title: '密码', dataIndex: 'userPassword', width: 180, render: v => v ? v : '—' },
    { title: '操作', dataIndex: 'actions', render: (_, record) => (
      <>
        <Button size="small" onClick={() => handleReset(record.id)} style={{ marginRight: 8 }}>重置密码</Button>
        <Button size="small" danger onClick={() => handleDelete(record.id)}>删除</Button>
      </>
    ) }
  ]

  return (
    <div>
      <div style={{ marginBottom: 12, display: 'flex', gap: 8, alignItems: 'center' }}>
        <span style={{ marginRight: 8 }}>用户名</span>
        <Input placeholder="请输入用户名" value={keyword} onChange={e => setKeyword(e.target.value)} style={{ width: 200 }} />
        <Button type="primary" onClick={handleSearch}>查询用户</Button>
        <Button type="primary" onClick={handleAdd} style={{ background: '#52c41a', borderColor: '#52c41a' }}>添加用户</Button>
      </div>
      <Table columns={columns} dataSource={data} rowKey="id" pagination={false} />
      <div style={{ marginTop: 12, display: 'flex', justifyContent: 'flex-end' }}>
        <Pagination current={pageNum} pageSize={pageSize} total={total} showSizeChanger onChange={(p, s) => { setPageNum(p); setPageSize(s) }} />
      </div>

      <Modal title="添加用户" open={visible} onOk={saveUser} onCancel={() => setVisible(false)}>
        <Form form={form} initialValues={{ userRole: 0 }} layout="vertical">
          <Form.Item name="userName" label="用户名" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="userPassword" label="密码">
            <Input />
          </Form.Item>
          <Form.Item name="userRole" label="角色">
            <Select>
              <Select.Option value={0}>普通用户</Select.Option>
              <Select.Option value={1}>管理员</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

import React from 'react'
import { Card, Form, Input, Button, message } from 'antd'
import { useNavigate } from 'react-router-dom'

export default function Login({ onLogin }) {
  const navigate = useNavigate()

  const onFinish = values => {
    const { username, password } = values
    // mock check
    if (username === 'admin' && password === '123456') {
      message.success('登录成功')
      localStorage.setItem('isLogin', 'true')
      if (onLogin) onLogin()
      navigate('/', { replace: true })
    } else {
      message.error('用户名或密码错误')
    }
  }

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#2d3a4b' }}>
      <Card title="Quiz后台管理系统登录" style={{ width: 420 }}>
        <Form name="login" onFinish={onFinish} layout="vertical">
          <Form.Item name="username" label="用户名" rules={[{ required: true, message: '请输入用户名' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="password" label="密码" rules={[{ required: true, message: '请输入密码' }]}>
            <Input.Password />
          </Form.Item>
          <Form.Item>
            <Button block type="primary" htmlType="submit">登录</Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  )
}

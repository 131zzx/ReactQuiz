import React from 'react'
import { Layout, Menu } from 'antd'
import { UserOutlined, UnorderedListOutlined } from '@ant-design/icons'
import { Outlet, Link } from 'react-router-dom'
const { Header, Sider, Content } = Layout

export default function AdminLayout() {

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ backgroundColor: 'rgb(238,241,246)', padding: '0 20px' }}>
        <div style={{ fontSize: 28, lineHeight: '64px' }}>Quiz后台管理</div>
      </Header>
      <Layout>
        <Sider width={200} style={{ backgroundColor: 'rgb(238,241,246)' }}>
          <Menu mode="inline" defaultOpenKeys={['1']} defaultSelectedKeys={[window.location.pathname.replace('/', '') || 'user']} style={{ height: '100%' }}>
            <Menu.SubMenu key="1" title="系统信息管理">
              <Menu.Item key="user" icon={<UserOutlined />}>
                <Link to="/user">用户管理</Link>
              </Menu.Item>
              <Menu.Item key="question" icon={<UnorderedListOutlined />}>
                <Link to="/question">题目管理</Link>
              </Menu.Item>
            </Menu.SubMenu>
          </Menu>
        </Sider>
        <Layout style={{ padding: 16 }}>
          <Content style={{ background: '#fff', padding: 16, minHeight: 280 }}>
            <Outlet />
          </Content>
        </Layout>
      </Layout>
    </Layout>
  )
}

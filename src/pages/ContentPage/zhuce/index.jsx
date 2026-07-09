import React from 'react';
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { Button, Checkbox, Flex, Form, Input } from 'antd';
import { useNavigate } from 'react-router-dom';

const Denglu = () => {
  const navigate = useNavigate();
  const onFinish = values => {
    console.log('表单数据：', values);
  };
  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '0 0' }}>
      <Form
        name="login"
        initialValues={{ remember: true }}
        style={{ maxWidth: 360, width: '100%' }}
        onFinish={onFinish}
      >
        <Form.Item
          name="username"
          rules={[{ required: true, message: '手机号' }]}
        >
          <Input prefix={<UserOutlined />} placeholder="输入手机号" />
        </Form.Item>


        <Form.Item
          name="password"
          rules={[{ required: true, message: '验证码' }]}
        >
          <Input type="password" placeholder="输入验证码" style={{width:'64%'}}/>
          <Button type="primary">获取验证码</Button>
        </Form.Item>

        <Form.Item>
          <Button block type="primary" htmlType="submit">
            注册
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};
export default Denglu;
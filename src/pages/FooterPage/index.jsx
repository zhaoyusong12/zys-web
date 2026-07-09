import React, { Component } from 'react'
import {
  WechatOutlined,
  TaobaoCircleOutlined,
  AlipayCircleOutlined,
  QqOutlined,
} from '@ant-design/icons';

export default class About
 extends Component {
  render() {
    return (
      <div>
        <h3>其他登录方式：<WechatOutlined/>&nbsp;<TaobaoCircleOutlined />&nbsp;<AlipayCircleOutlined />&nbsp;<QqOutlined /></h3>
      </div>
    )
  }
}

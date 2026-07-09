import React, { useState } from 'react';
import { Menu } from 'antd';
import { Routes, Route, Navigate, NavLink} from 'react-router-dom';
import Denglu from './denglu';
import Zhuce from './zhuce'

 const MenuComponent = () => {
  return (
    <div>
      <ul style={{ display: 'flex', justifyContent: 'center', gap: '30px', listStyle: 'none', padding: 0 }}>
        <li>
          <NavLink to="/denglu" style={{ fontSize: 18 }}>登录</NavLink>
        </li>
        <li>
          <NavLink to="/zhuce" style={{ fontSize: 18 }}>注册</NavLink>
        </li>
      </ul>

       <Routes>
        <Route path="/denglu" element={<Denglu />} />
        <Route path="/zhuce" element={<Zhuce />} />
        <Route path="*" element={<Navigate to="/denglu" replace />} />
      </Routes>
    </div>
  );
};
export default MenuComponent;
import React from 'react';
import { Flex, Layout } from 'antd';
import HeaderPage  from './pages/HeaderPage/index'
import FooterPage from './pages/FooterPage/index'
import ContentPage from './pages/ContentPage/index'
const { Header, Footer, Content } = Layout;
const App = () => (
  <Flex gap="medium" wrap>
    <Layout className='layoutStyle'>
      <Header className='headerStyle'><HeaderPage/></Header>
      <Content className='contentStyle'><ContentPage/></Content>
      <Footer className='footerStyle'><FooterPage/></Footer>
    </Layout>
  </Flex>
);
export default App;
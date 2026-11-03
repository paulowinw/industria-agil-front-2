import React, { Fragment } from 'react';
import { Route, Routes } from 'react-router-dom';
import { routes } from '@/Routes/Routes';
import Layout from '@/Layout/Layout';
import Home from '../Pages/DashBoard/Home';
import Cadastrar from '../Pages/Pecas/Cadastrar';
import Alterar from '../Pages/Pecas/Alterar';
import Excluir from '../Pages/Pecas/Excluir';

const appRoutes = [
  { path: `/dashboard/home`, Component: <Home /> },
  { path: `/pecas/cadastrar`, Component: <Cadastrar /> },
  { path: `/pecas/alterar`, Component: <Alterar /> },
  { path: `/pecas/excluir`, Component: <Excluir /> },
];

const LayoutRoutes = () => {
  return (
    <Fragment>
      <Routes>
        {[...routes, ...appRoutes].map(({ path, Component }, i) => (
          <Route element={<Layout />} key={i}>
            <Route path={path} element={Component} />
          </Route>
        ))}
      </Routes>
    </Fragment >
  );
};

export default LayoutRoutes;

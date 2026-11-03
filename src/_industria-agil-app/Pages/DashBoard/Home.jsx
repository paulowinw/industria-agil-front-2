import Breadcrumbs from '@/CommonElements/Breadcrumbs';
import React, { Fragment } from 'react';

const Home = () => {
    return (
      <Fragment>
        <div className=" page-header dash-breadcrumb">
          <Breadcrumbs parent="Dashboard" title="Home" />
        </div>
        <p>Home</p>
      </Fragment>
    );
};
export default Home;

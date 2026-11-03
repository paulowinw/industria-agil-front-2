import Breadcrumbs from '@/CommonElements/Breadcrumbs';
import React, { Fragment } from 'react';

const Alterar = () => {
    return (
      <Fragment>
        <div className=" page-header dash-breadcrumb">
          <Breadcrumbs parent="Peças" title="Alterar" />
        </div>
        <p>Alterar peça</p>
      </Fragment>
    );
};
export default Alterar;

import Breadcrumbs from '@/CommonElements/Breadcrumbs';
import React, { Fragment } from 'react';

const Cadastrar = () => {
    return (
      <Fragment>
        <div className=" page-header dash-breadcrumb">
          <Breadcrumbs parent="Peças" title="Cadastrar" />
        </div>
        <p>Cadastrar peça</p>
      </Fragment>
    );
};
export default Cadastrar;

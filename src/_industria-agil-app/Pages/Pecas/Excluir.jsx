import Breadcrumbs from '@/CommonElements/Breadcrumbs';
import React, { Fragment } from 'react';

const Excluir = () => {
    return (
      <Fragment>
        <div className=" page-header dash-breadcrumb">
          <Breadcrumbs parent="Peças" title="Excluir" />
        </div>
        <p>Excluir peça</p>
      </Fragment>
    );
};
export default Excluir;

import { Box, Home } from "react-feather";

export const MENUITEMS = [
  {
    menutitle: "DashBoard",
    Items: [
      {
        title: "Dashboard",
        icon: Home,
        type: "sub",
        active: false,
        children: [{ path: `/dashboard/default`, title: "Home", type: "link" }],
      },
    ],
  },
  {
    menutitle: "Peças",
    Items: [
      {
        title: "Peças",
        icon: Box,
        type: "sub",
        active: false,
        children: [
          { path: `/pecas/cadastrar`, title: "Cadastrar", type: "link" },
          { path: `/pecas/alterar`, title: "Alterar", type: "link" },
          { path: `/pecas/excluir`, title: "Excluir", type: "link" },
        ],
      },
    ],
  },
];

import ComingBgImg from "../Component/Pages/ComingSoon/ComingBgImg";
import ComingSimple from "../Component/Pages/ComingSoon/ComingSimple";

import ErrorPage1 from "../Component/Pages/ErrorPages/error-page1";
import ErrorPage2 from "../Component/Pages/ErrorPages/error-page2";
import ErrorPage3 from "../Component/Pages/ErrorPages/error-page3";
import ErrorPage4 from "../Component/Pages/ErrorPages/error-page4";

import LoginOne from "../Component/Pages/Auth/LoginOne";
import LoginTwo from "../Component/Pages/Auth/LoginTwo";
import LoginValidation from "../Component/Pages/Auth/LoginValidation";
import LoginSweetalert from "../Component/Pages/Auth/LoginSweetalert";
import LoginTooltip from "../Component/Pages/Auth/LoginTooltip";
import RegisterSimple from "../Component/Pages/Auth/RegisterSimple";
import RegisterBgImg from "../Component/Pages/Auth/RegisterBgImg";
import RegisterVideo from "../Component/Pages/Auth/RegisterVideo";
import UnlockUser from "../Component/Pages/Auth/UnlockUser";
import ForgetPwd from "../Component/Pages/Auth/ForgetPwd";
import CreatePwd from "../Component/Pages/Auth/CreatePwd";
import Maintenance from "../Component/Pages/Auth/Maintenance";
import ComingsoonVideo from "../Component/Pages/ComingSoon/ComingBgVideo";
import LoginSample from "../Component/Pages/Auth/Login";
import SignIn from "../Auth";

export const authRoutes = [
  { path: `/login`, Component: <SignIn /> },
  { path: `/pages/authentication/login-simple`, Component: <LoginSample /> },
  { path: `/pages/authentication/login-img`, Component: <LoginOne /> },
  { path: `/pages/authentication/login-bg-img`, Component: <LoginTwo /> },
  { path: `/pages/authentication/login-validation`, Component: <LoginValidation /> },
  { path: `/pages/authentication/login-tooltip`, Component: <LoginTooltip /> },
  { path: `/pages/authentication/login-sweetalert`, Component: <LoginSweetalert /> },
  { path: `/pages/authentication/register-simpleimg`, Component: <RegisterSimple /> },
  { path: `/pages/authentication/register-bg-img`, Component: <RegisterBgImg /> },
  { path: `/pages/authentication/register-video`, Component: <RegisterVideo /> },
  { path: `/pages/authentication/unlock-user`, Component: <UnlockUser /> },
  { path: `/pages/authentication/forget-pwd`, Component: <ForgetPwd /> },
  { path: `/pages/authentication/create-pwd`, Component: <CreatePwd /> },
  { path: `/pages/authentication/maintenance`, Component: <Maintenance /> },

  //Coming soon
  { path: `/pages/coming/comingsimple`, Component: <ComingSimple /> },
  { path: `/pages/coming/comingbgimage`, Component: <ComingBgImg /> },
  { path: `/pages/coming/comingbgvideo`, Component: <ComingsoonVideo /> },

  //Error Page
  { path: `/pages/error/error-page1`, Component: <ErrorPage1 /> },
  { path: `/pages/error/error-page2`, Component: <ErrorPage2 /> },
  { path: `/pages/error/error-page3`, Component: <ErrorPage3 /> },
  { path: `/pages/error/error-page4`, Component: <ErrorPage4 /> },
];

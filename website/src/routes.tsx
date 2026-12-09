import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Landing } from "./components/Landing";
import { Home } from "./components/Home";
import { Services } from "./components/Services";
import { ServiceDetails } from "./components/ServiceDetails";
import { Order } from "./components/Order";
import { Profile } from "./components/Profile";
import { Portfolio } from "./components/Portfolio";
import { Contact } from "./components/Contact";
import { Login } from "./components/Login";
import { SignUp } from "./components/SignUp";
import { ForgotPassword } from "./components/ForgotPassword";
import { PrivacyPolicy } from "./components/PrivacyPolicy";
import { Terms } from "./components/Terms";
import { Support } from "./components/Support";
import { Blog } from "./components/Blog";
import { BlogPost } from "./components/BlogPost";

export const router = ((routes: any, opts: any = {}) => createBrowserRouter(routes, { basename: import.meta.env.BASE_URL, ...opts }))([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Landing },
      { path: "app", Component: Home },
      { path: "services", Component: Services },
      { path: "services/:id", Component: ServiceDetails },
      { path: "order", Component: Order },
      { path: "profile", Component: Profile },
      { path: "portfolio", Component: Portfolio },
      { path: "contact", Component: Contact },
      { path: "login", Component: Login },
      { path: "signup", Component: SignUp },
      { path: "forgot-password", Component: ForgotPassword },
      { path: "privacy-policy", Component: PrivacyPolicy },
      { path: "terms", Component: Terms },
      { path: "support", Component: Support },
      { path: "blog", Component: Blog },
      { path: "blog/:id", Component: BlogPost },
    ],
  },
]);
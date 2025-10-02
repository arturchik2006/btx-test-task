import { createRouter, createWebHistory } from "vue-router";

/* User */
import SignIn from "@/components/user/signIn.vue";

/* Dashboard */
import Main from "@/components/dashboard/main.vue";
import UserProfile from "@/components/dashboard/userProfile.vue";
import Posts from "@/components/dashboard/pages/posts.vue";
import Admins from "@/components/dashboard/pages/admins.vue";
import Users from "@/components/dashboard/pages/users.vue";
import UserPost from "@/components/user/userPost.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      redirect: { name: "SignIn" },
    },
    {
      path: "/signIn",
      component: SignIn,
      name: "SignIn",
    },

    {
      path: "/dashboard",
      component: Main,
      name: "dashboardMain",
      children: [
        {
          path: "posts",
          component: Posts,
          name: "usersPosts",
        },
        {
          path: "posts/:id",
          component: UserPost,
          name: "userPost",
        },
        {
          path: "admins",
          component: Admins,
          name: "admins",
        },
        {
          path: "users",
          component: Users,
          name: "users",
        },
        {
          path: "profile/:id",
          component: UserProfile,
          name: "userProfile",
        },
      ],
    },
  ],
});

export default router;

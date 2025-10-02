<script setup lang="ts">
import Logo from "@/components/user/logo/logo.vue";
import "primeicons/primeicons.css";
import { Button } from "primevue";
import { storeToRefs } from "pinia";
import { useAuthStore } from "@/store/store";

import router from "@/router";
import { useToast } from "vue-toast-notification";

const { user, fulluser } = storeToRefs(useAuthStore());
const toast = useToast();

const logout = () => {
  router.push("/signIn");
  toast.info("Вы вышли !");
  user.value = null;
  fulluser.value = null;
};
</script>

<template>
  <div class="wrapper">
    <nav class="navigation">
      <div class="navigation_header">
        <div class="Main_logo">
          <router-link :to="{ name: 'dashboardMain' }"><Logo /></router-link>
        </div>
        <div class="nav_links">
          <ul class="list">
            <li class="list_item">
              <router-link
                class="item_url"
                :to="{ name: 'usersPosts' }"
                exact-active-class="active"
              >
                <i class="pi pi-clipboard"> </i>Публикации</router-link
              >
            </li>
            <li class="list_item">
              <router-link
                class="item_url"
                :to="{ name: 'admins' }"
                exact-active-class="active"
              >
                <i class="pi pi-crown"> </i>Администраторы</router-link
              >
            </li>
            <li class="list_item">
              <router-link
                class="item_url"
                :to="{ name: 'users' }"
                exact-active-class="active"
              >
                <i class="pi pi-user"> </i>Пользователи</router-link
              >
            </li>
          </ul>
        </div>
      </div>

      <div class="profile">
        <div class="profile_main">
          <router-link :to="`/dashboard/profile/${user?.id}`"
            ><div class="logo">
              <img class="person_logo" :src="user?.image" alt="" /></div
          ></router-link>
          <div class="person_info">
            <p class="person_username">{{ user?.username }}</p>
            <span class="person_lastName">{{ user?.lastName }}</span>
          </div>
        </div>
        <div class="profile_exit">
          <Button class="exit_btn" @click="logout"
            ><i class="pi pi-sign-out"></i>Выход</Button
          >
        </div>
      </div>
    </nav>
  </div>
</template>

<style scoped lang="scss">
.navigation {
  padding: 32px;
  height: 100vh;
  display: flex;
  max-width: 288px;
  flex-direction: column;
  background-color: white;
  justify-content: space-between;
}

.Main_logo {
  text-align: center;
  margin-bottom: 40px;
}

.nav_links {
  color: #000000;
  font-size: 14px;
  line-height: 20px;
}
.list {
  margin: 0;
  padding: 0;
  gap: 16px;
  display: flex;
  list-style: none;
  flex-direction: column;
}
.item_url {
  color: #000000;
  gap: 8px;
  display: flex;
  cursor: pointer;
  align-items: center;
  border-radius: 14px;
  text-decoration: none;
  padding: 10px 96px 10px 16px;
}

.item_url.active {
  color: #006fee;
  background-color: #cce3fd;
}

.profile {
  gap: 18px;
  padding: 12px;
  display: flex;
  border-radius: 8px;
  flex-direction: column;
  background-color: #e6f1fe;
}

.profile_main {
  color: #11181c;
  gap: 8px;
  display: flex;
  font-size: 14px;
  line-height: 20px;
  align-items: center;
}

.person_lastName {
  color: #006fee;
}
.person_logo {
  width: 40px;
  height: 40px;
}

.exit_btn {
  gap: 8px;
  display: flex;
  color: #006fee;
  font-size: 14px;
  line-height: 20px;
  padding: 10px 64px;
  align-items: center;
  justify-content: center;
  border: none !important;
  background-color: #cce3fd;

  &:hover {
    background-color: #006fee !important;
  }
}
</style>

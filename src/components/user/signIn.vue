<script setup lang="ts">
import Logo from "./logo/logo.vue";
import Button from "primevue/button";
import InputText from "primevue/inputtext";
import FloatLabel from "primevue/floatlabel";

import axios from "axios";
import router from "@/router";

import { storeToRefs } from "pinia";
import { useAuthStore } from "@/store/store";
import { useToast } from "vue-toast-notification";

import { onMounted, onUnmounted, ref, reactive } from "vue";

const { user } = storeToRefs(useAuthStore());

const toast = useToast();

const state = reactive({
  email: "",
  password: "",
});

const error = ref("");

const onSubmit = (event) => {
  event.preventDefault();
  signIn();
};

const signIn = async () => {
  try {
    const result = await axios.post("https://dummyjson.com/auth/login", {
      username: state.email,
      password: state.password,
    });
    user.value = result.data;
    toast.success("Вы успешно вошли !");
    router.push({ name: "dashboardMain" });
  } catch (err) {
    toast.error("Ошибка !");
    error.value = err.message;
  }
};

const isMobile = ref(window.innerWidth <= 535);

const handleResize = () => {
  isMobile.value = window.innerWidth <= 535;
};

onMounted(() => {
  window.addEventListener("resize", handleResize);
});

onUnmounted(() => {
  window.removeEventListener("resize", handleResize);
});
</script>

<template>
  <div v-if="!isMobile" class="wrapper">
    <form @submit="onSubmit">
      <div class="form">
        <div class="logo">
          <Logo />
        </div>
        <div class="title">
          <h1 class="title_admin">Панель администратора</h1>
          <span class="title_enter">Войдите в систему для продолжения</span>
        </div>
        <div class="info_inputs">
          <FloatLabel>
            <InputText
              class="email_input info_input"
              id="over_labelx"
              v-model="state.email"
            />
            <label class="input_label" for="over_label">Имя пользователя</label>
          </FloatLabel>
          <FloatLabel>
            <InputText
              type="password"
              class="password_input info_input"
              v-model="state.password"
              minlength="6"
            />
            <label class="input_label" for="over_label">Пароль</label>
          </FloatLabel>
        </div>
        <div class="action">
          <Button
            type="submit"
            class="action_btn"
            label="Войти"
            severity="info"
          />
        </div>
      </div>
    </form>
  </div>
  <div v-else class="wrapper wrapper_mobile">
    <div class="logo_mobile">
      <Logo />
    </div>
    <form @submit="onSubmit">
      <div class="form_mobile form">
        <div class="title title_mobile">
          <h1 class="title_mobile_admin">Панель администратора</h1>
          <span class="title_mobile_enter"
            >Войдите в систему для продолжения</span
          >
        </div>
        <div class="info_inputs">
          <FloatLabel>
            <InputText
              type="email"
              class="email_input info_input info_input_mobile"
              id="over_label"
              v-model="state.email"
            />
            <label class="input_label" for="over_label">Имя пользователя</label>
          </FloatLabel>
          <FloatLabel>
            <InputText
              type="password"
              class="password_input info_input info_input_mobile"
              id="over_labelz"
              v-model="state.password"
              minlength="6"
            />
            <label class="input_label" for="over_label">Пароль</label>
          </FloatLabel>
        </div>
        <div class="action">
          <Button
            type="submit"
            class="action_btn action_btn_mobile"
            label="Войти"
            severity="info"
          />
        </div>
      </div>
    </form>
  </div>
</template>

<style scoped lang="scss">
.wrapper {
  display: flex;
  align-items: center;
  height: 100vh;
  justify-content: center;
  background-color: #e6f1fe;
}

.form {
  padding: 60px;
  gap: 40px;
  display: flex;
  border-radius: 8px;

  flex-direction: column;
  background-color: white;
}

.logo {
  text-align: center;
  cursor: pointer;
}

.title {
  gap: 20px;
  display: flex;
  align-items: center;
  flex-direction: column;

  &_admin {
    color: #11181c;
    font-size: 36px;
    font-weight: 600;
    line-height: 40px;
  }

  &_enter {
    color: #3f3f46;
    font-size: 18px;
    line-height: 28px;
  }
}

.info_inputs {
  gap: 28px;
  display: flex;
  font-size: 16px;
  line-height: 24px;
  flex-direction: column;
  color: #71717a;
}

.info_input {
  width: 100%;

  font-size: 16px;
  line-height: 24px;
  color: #71717a;
  border: solid 2px #e4e4e7;

  &:focus {
    border: solid 2px #e4e4e7 !important;
  }
}

.input_label {
  font-size: 14px;
  color: #71717a !important;
}

.action_btn {
  width: 100%;
  font-size: 16px;
  line-height: 24px;
  background-color: #006fee;

  &:hover {
    background-color: #0068df !important;
  }
}

/* mobile version */
.wrapper_mobile {
  width: 100%;
  min-width: 375px;
  gap: 20px;
  display: flex;
  justify-content: start;
  flex-direction: column;
}

.logo_mobile {
  border-radius: 5px;
  width: 100%;
  overflow: hidden;
  text-align: center;
  padding: 20px 110px;
  background-color: white;
}

.form_mobile {
  gap: 40px;
  display: flex;
  min-width: 375px;
  border-radius: 8px;
  flex-direction: column;
  background-color: white;
  padding: 24px 20px 183px 20px;
}

.title_mobile {
  &_adminMobile {
    font-size: 14px;
    line-height: 20px;
  }
  &_adminenter {
    font-size: 14px;
    line-height: 20px;
  }
}

.info_input_mobile {
  font-size: 14px;
  line-height: 20px;
}

.action_btn_mobile {
  font-size: 14px;
  line-height: 20px;
}
</style>

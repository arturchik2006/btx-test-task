<script setup lang="ts">
import axios from "axios";
import { ref } from "vue";
import { Button } from "primevue";
import Dropdown from "primevue/dropdown";
import InputText from "primevue/inputtext";
import FloatLabel from "primevue/floatlabel";

import { useToast } from "vue-toast-notification";

const emit = defineEmits(["closeEditWindow"]);
const closeEditWindow = () => {
  emit("closeEditWindow");
};

const loading = ref(false);

const props = defineProps({
  user: Object,
});

const toast = useToast();

const onSubmit = async () => {
  try {
    if (!props.user.firstName || !props.user.email || !props.user.birthDate) {
      toast.warning("Извините, введите все данные!");
      return;
    }
    const result = await axios.put(
      `https://dummyjson.com/users/${props.user.id}`,
      {
        headers: { "Content-Type": "application/json" },
      }
    );
    props.user.firstName = result.data.firstName;
    props.user.email = result.data.email;
    props.user.role = result.data.role;
    props.user.birthDate = result.data.birthDate;
    toast.success("Пользователь успешно обновлен !");
    closeEditWindow();
  } catch (error) {
    console.log(error.message);
  }
};

const roles = [
  { label: "admin", value: "admin" },
  { label: "user", value: "user" },
];
</script>

<template>
  <div v-if="loading" class="loading">
    <div class="lds-ring">
      <div></div>
      <div></div>
      <div></div>
      <div></div>
    </div>
  </div>
  <div v-else class="modal_overlay">
    <div class="modal">
      <div class="exit">
        <i @click="closeEditWindow" class="pi pi-times exit_btn"></i>
      </div>
      <div class="header">
        <h1 class="title">Редактирование профиля</h1>
        <img class="user_image" :src="user.image" alt="" />
      </div>
      <div class="main">
        <div class="main_inputs">
          <div class="main_inputOne">
            <FloatLabel variant="on">
              <InputText
                minlength="6"
                v-model="user.firstName"
                type="text"
                class="info_input"
              />
              <label class="input_label" for="over_label">ФИО</label>
            </FloatLabel>
            <FloatLabel variant="on">
              <InputText
                minlength="6"
                v-model="user.email"
                type="Email"
                class="info_input"
              />
              <label class="input_label" for="over_label">Email</label>
            </FloatLabel>
          </div>
          <div class="main_inputSec">
            <FloatLabel variant="on">
              <InputText
                minlength="6"
                v-model="user.birthDate"
                type="text"
                class="info_input"
              />
              <label class="input_label" for="over_label">Дата рождения</label>
            </FloatLabel>
            <Dropdown
              :options="roles"
              optionLabel="label"
              optionValue="value"
              placeholder="Выберите роль"
              class="role_dropdown info_input"
              inputId="role"
              v-model="user.role"
            />
          </div>
        </div>
        <div class="main_action">
          <Button
            @click="onSubmit"
            type="submit"
            class="action_btn action_btn_mobile"
            label="Сохранить"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.modal_overlay {
  top: 0;
  left: 0;
  z-index: 999;
  width: 100vw;
  height: 100vh;
  display: flex;
  position: fixed;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.4);
  box-shadow: 0px 1px 3px #0000001a;
}

.modal {
  gap: 40px;
  display: flex;
  max-width: 565px;
  max-height: 730px;

  border-radius: 8px;
  position: relative;
  flex-direction: column;
  background-color: white;
}

.header {
  gap: 40px;
  display: flex;
  align-items: center;
  flex-direction: column;
  padding: 60px 49px 0px 49px;
}

.title {
  font-size: 36px;
  line-height: 40px;
}

.user_image {
  width: 120px;
  height: auto;
}

.exit {
  cursor: pointer;
  top: 24px;
  right: 24px;
  position: absolute;
}

.pi-times {
  color: #71717a;
  font-size: 1.3rem;
}

.main {
  gap: 40px;
  display: flex;
  flex-direction: column;
  padding: 0px 60px 60px;
}

.main_inputs {
  gap: 40px;
  display: flex;
  flex-direction: column;
}

.main_inputOne,
.main_inputSec {
  gap: 28px;
  display: flex;
  flex-direction: column;
}

.info_input {
  width: 100%;
}

.action_btn {
  border: none !important;
  padding: 12px 24px;
  width: 100%;
  font-size: 16px;
  line-height: 24px;
  background-color: #006fee;

  &:hover {
    background-color: #0068df !important;
  }
}

/* loading */
.lds-ring,
.lds-ring div {
  box-sizing: border-box;
}
.lds-ring {
  color: #46dff0;
  display: inline-block;
  position: relative;
  width: 80px;
  height: 80px;
}
.lds-ring div {
  box-sizing: border-box;
  display: block;
  position: absolute;
  width: 64px;
  height: 64px;
  margin: 8px;
  border: 8px solid currentColor;
  border-radius: 50%;
  animation: lds-ring 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite;
  border-color: currentColor transparent transparent transparent;
}
.lds-ring div:nth-child(1) {
  animation-delay: -0.45s;
}
.lds-ring div:nth-child(2) {
  animation-delay: -0.3s;
}
.lds-ring div:nth-child(3) {
  animation-delay: -0.15s;
}
@keyframes lds-ring {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>

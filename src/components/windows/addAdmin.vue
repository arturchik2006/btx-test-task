<script setup lang="ts">
import axios from "axios";
import { reactive } from "vue";
import { Button } from "primevue";
import { storeToRefs } from "pinia";
import InputText from "primevue/inputtext";
import FloatLabel from "primevue/floatlabel";
import { useAuthStore } from "@/store/store";
import User_photo from "./assets/user_photo.vue";
import { useToast } from "vue-toast-notification";

const emit = defineEmits(["closeAddAdminWindow"]);

const closeAddAdminWindow = () => {
  emit("closeAddAdminWindow");
};

const { fulluser } = storeToRefs(useAuthStore());
const toast = useToast();

const newAdmin = reactive({
  firstName: "",
  email: "",
  birthDate: null,
});

const onSubmit = async () => {
  if (!newAdmin.firstName || !newAdmin.email || !newAdmin.birthDate) {
    toast.warning("Извините, введите все данные!");
    return;
  }

  try {
    const result = await axios.post("https://dummyjson.com/users/add", {
      headers: { "Content-Type": "application/json" },
    });

    fulluser.value = result.data;
    newAdmin.firstName = fulluser.value.firstName;
    newAdmin.email = fulluser.value.email;
    newAdmin.birthDate = fulluser.value.birthDate;
    closeAddAdminWindow();
    toast.success("Админ успешно добавлен !");
  } catch (error) {
    console.log(error.message);
  }
};
</script>

<template>
  <div class="modal_overlay">
    <div class="modal">
      <div class="exit">
        <i @click="closeAddAdminWindow" class="pi pi-times exit_btn"></i>
      </div>
      <div class="header">
        <h1 class="title">Добавление администратора</h1>
        <User_photo />
      </div>
      <div class="main">
        <div class="main_inputs">
          <FloatLabel>
            <InputText
              v-model="newAdmin.firstName"
              type="text"
              class="info_input"
            />
            <label class="input_label" for="over_label">ФИО</label>
          </FloatLabel>
          <FloatLabel>
            <InputText
              v-model="newAdmin.email"
              type="email"
              class="email_input info_input"
              minlength="6"
            />
            <label class="input_label" for="over_label">Email</label>
          </FloatLabel>
          <FloatLabel>
            <InputText
              v-model="newAdmin.birthDate"
              type="text"
              class="password_input info_input"
              minlength="6"
            />
            <label class="input_label" for="birthday">Дата рождения</label>
          </FloatLabel>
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
  max-height: 732px;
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
  padding: 60px 131px 0px 131px;
}

.title {
  text-align: center;
  font-size: 36px;
  line-height: 40px;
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
  padding: 0px 60px 60px 60px;
}

.main_inputs {
  gap: 40px;
  display: flex;
  flex-direction: column;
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
</style>
